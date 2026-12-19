import { spawn, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { createWriteStream } from "node:fs";
import { cp, mkdir, readdir, readFile, realpath, writeFile } from "node:fs/promises";
import { basename, dirname, join, resolve } from "node:path";
import { finished } from "node:stream/promises";
import { fileURLToPath } from "node:url";
import { skillReads } from "./skill-reads.mjs";

const [planFile, outputDir] = process.argv.slice(2);
if (!planFile || !outputDir) throw new Error("Usage: node evals/run-codex.mjs PLAN.json NEW_OUTPUT_DIR");

const root = dirname(fileURLToPath(import.meta.url));
const planPath = resolve(planFile);
const output = resolve(outputDir);
const plan = JSON.parse(await readFile(planPath, "utf8"));
const activation = JSON.parse(await readFile(join(root, "activation/prompts.json"), "utf8"));
const prompts = new Map(activation.map(prompt => [prompt.id, prompt]));
const { model, effort, repeats, timeoutSeconds, seed, conditions, trials, builderNote } = plan;
if (!model || !effort || !Number.isInteger(repeats) || repeats < 1 ||
    !Number.isInteger(seed) || !Number.isFinite(timeoutSeconds) || timeoutSeconds <= 0) {
  throw new Error("Specify model, effort, positive repeats and timeoutSeconds, and an integer seed");
}

const knownCases = new Set(await readdir(join(root, "cases")));
const packages = {};
const namePattern = /^[a-z][a-z0-9-]*$/;

async function fingerprint(directory) {
  const digest = createHash("sha256");
  for (const entry of (await readdir(directory, { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name))) {
    const path = join(directory, entry.name);
    if (entry.isSymbolicLink() || (!entry.isFile() && !entry.isDirectory())) {
      throw new Error("Expected a regular packaged file or directory: " + path);
    }
    const data = entry.isDirectory() ? await fingerprint(path) : await readFile(path);
    digest.update(JSON.stringify([entry.name, entry.isDirectory()]));
    digest.update(createHash("sha256").update(data).digest());
  }
  return digest.digest("hex");
}

for (const [id, condition] of Object.entries(conditions)) {
  if (!namePattern.test(id)) throw new Error("Invalid condition identifier");
  packages[id] = [];
  for (const skill of condition.skills) {
    const directory = await realpath(resolve(dirname(planPath), skill.path));
    const name = basename(directory);
    if (!namePattern.test(name) || packages[id].some(entry => entry.name === name)) {
      throw new Error("Invalid or duplicate package directory name: " + name);
    }
    await readFile(join(directory, "SKILL.md"));
    packages[id].push({ name, revision: skill.revision, directory, sha256: await fingerprint(directory) });
  }
}

let randomState = seed >>> 0;
function shuffled(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    randomState = (Math.imul(randomState, 1664525) + 1013904223) >>> 0;
    const index = Math.floor(randomState / 2 ** 32 * (i + 1));
    [copy[i], copy[index]] = [copy[index], copy[i]];
  }
  return copy;
}

const cells = trials.flatMap(trial => {
  const activationPrompt = trial.activation && prompts.get(trial.activation);
  const scenario = activationPrompt?.case ?? trial.case;
  if ((trial.activation && !activationPrompt) || !knownCases.has(scenario)) {
    throw new Error("Unknown fixture for " + JSON.stringify(trial));
  }
  return trial.conditions.map(condition => {
    const installed = packages[condition];
    if (!installed || (trial.invoke && !installed.some(skill => skill.name === trial.invoke))) {
      throw new Error("Unknown condition or explicit skill for " + condition);
    }
    return { ...trial, case: scenario, condition, conditions: undefined, activationPrompt };
  });
});
if (!cells.length) throw new Error("No trial cells specified");

const client = spawnSync("codex", ["--version"], { encoding: "utf8" });
if (client.status !== 0) throw new Error(client.error?.message ?? client.stderr);
await mkdir(output);
const queue = Array.from({ length: repeats }, (_, index) =>
  shuffled(cells).map(cell => ({ ...cell, repetition: index + 1 }))
).flat();
await writeFile(join(output, "manifest.json"), JSON.stringify({
  client: client.stdout.trim(), model, effort, timeoutSeconds, repeats, seed, builderNote, packages, queue,
}, null, 2));

async function run(cell, index) {
  const id = String(index + 1).padStart(3, "0");
  const dir = join(output, id);
  const workspace = join(dir, "workspace");
  const source = join(root, "cases", cell.case);
  await cp(source, workspace, { recursive: true });
  const installed = packages[cell.condition];
  for (const skill of installed) {
    const destination = join(workspace, ".agents", "skills", skill.name);
    await cp(skill.directory, destination, { recursive: true });
    if (await fingerprint(destination) !== skill.sha256) throw new Error("Skill changed during setup");
  }

  const readOnly = Boolean(cell.activation || cell.case === "review");
  const sandbox = readOnly ? "read-only" : "workspace-write";
  const before = await fingerprint(workspace);
  const brief = cell.activationPrompt?.prompt ?? (await readFile(join(source, "PROMPT.md"), "utf8")).trim();
  const prompt = [cell.invoke && `$${cell.invoke}`, brief, !cell.activation && builderNote].filter(Boolean).join("\n\n");
  const args = [
    "-c", 'approval_policy="never"', "-c", `model_reasoning_effort=${JSON.stringify(effort)}`,
    "exec", "--ignore-user-config", "--ephemeral", "--skip-git-repo-check", "--json",
    "--model", model, "--sandbox", sandbox, "--cd", workspace, "-",
  ];
  const eventsFile = join(dir, "events.jsonl");
  const stdout = createWriteStream(eventsFile);
  const stderr = createWriteStream(join(dir, "stderr.log"));
  const start = performance.now();
  let timedOut = false;
  let spawnError;
  const child = spawn("codex", args, { cwd: workspace, stdio: ["pipe", "pipe", "pipe"], detached: true });
  child.stdout.pipe(stdout);
  child.stderr.pipe(stderr);
  child.stdin.on("error", () => {});
  child.stdin.end(prompt);
  function kill(signal) {
    try {
      if (child.pid) process.kill(-child.pid, signal);
    } catch (error) {
      if (error.code !== "ESRCH") throw error;
    }
  }
  let forceStop;
  const timer = setTimeout(() => {
    timedOut = true;
    kill("SIGTERM");
    forceStop = setTimeout(() => kill("SIGKILL"), 1500);
  }, timeoutSeconds * 1000);
  const { code, signal } = await new Promise(done => {
    child.on("error", error => { spawnError = error.message; });
    child.on("close", (code, signal) => done({ code, signal }));
  });
  clearTimeout(timer);
  clearTimeout(forceStop);
  const elapsedSeconds = (performance.now() - start) / 1000;
  await Promise.all([finished(stdout), finished(stderr)]);
  const events = [];
  for (const line of (await readFile(eventsFile, "utf8")).split("\n").filter(Boolean)) {
    try { events.push(JSON.parse(line)); } catch { /* A process can end mid-event. */ }
  }
  const completed = events.findLast(event => event.type === "turn.completed");
  let after;
  try { after = await fingerprint(workspace); } catch { /* Report the workspace hash as unavailable. */ }
  const result = {
    id, case: cell.case, activation: cell.activation, expectedActivation: cell.activationPrompt?.expected,
    condition: cell.condition, repetition: cell.repetition, explicit: cell.invoke, sandbox,
    status: timedOut ? "timeout" : code === 0 && completed ? "completed" : "failed",
    code, signal, spawnError, elapsedSeconds: Number(elapsedSeconds.toFixed(3)),
    usage: completed?.usage ?? null,
    hostSelection: null, skillReads: skillReads(events, installed, workspace), instructionUse: null,
    fixtureSha256: await fingerprint(source), workspaceUnchanged: after ? before === after : null,
  };
  await writeFile(join(dir, "run.json"), JSON.stringify(result, null, 2));
  console.log(JSON.stringify(result));
}

for (const [index, cell] of queue.entries()) await run(cell, index);

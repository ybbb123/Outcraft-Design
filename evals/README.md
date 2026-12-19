# Evaluate Outcraft Design

Read the [checklist audit](AUDIT.md) and the [recorded results](RESULTS.md). Everything in this directory is for evaluation. Hosts install only `skills/outcraft-design`.

## Replay a case

Copy a case directory into a fresh workspace. Give the builder its `PROMPT.md` and the other files in that workspace. Keep the acceptance criteria and scores with the evaluator. Keep evaluation criteria and cross-condition artifacts outside each builder’s workspace. See the [leakage review](LEAKAGE.md) for how to use the historical launch and public regression cases.

| Case | Starting material | Acceptance |
| --- | --- | --- |
| [Launch](cases/launch/PROMPT.md) | Five mock screenings | Compose an expressive, subject-specific website. All five screenings are reachable by day, with no unsupported public claims. Inspect keyboard and touch behavior manually. |
| [Redesign](cases/redesign/PROMPT.md) | Parcel booking form and offline gateway that fails the first call | Preserve destinations, prices, links, and gateway payload. Retain entries on failure, permit retry, avoid duplicate submit, and append the actual success to history. Judge quiet density independently. |
| [Fidelity](cases/fidelity/PROMPT.md) | Approved executable visual specimen | At 1280 × 800, compare headline, plate, and notes against the reference. The checker uses 16 CSS px tolerance for the three position landmarks in this fixture. Compare typography, crop, and tonal relationships by eye. At phone widths, check reading order and navigation. |
| [Motion](cases/motion/PROMPT.md) | Account panel with a long entrance and incomplete dismissal | Both actions still work through rapid changes. Escape dismisses and returns focus in both motion preferences. Compare recorded playback for continuity and reduced travel. |
| [Dispatch](cases/dispatch/PROMPT.md) | Five shift-handoff jobs | Keep job and column relationships legible. Find stopped work, acknowledge locally, and verify persistence after reload. |
| [Pantry](cases/pantry/PROMPT.md) | Products, prices, and pickup terms | Verify the supplied menu and addressed email. Judge expressive print composition alongside price legibility and quick phone access to pickup details. |
| [Permit](cases/permit/PROMPT.md) | Fictional policy and application route | Score the spec on branch coverage, policy fidelity, actionable copy, responsive layout, and keyboard and status behavior. |
| [Review](cases/review/PROMPT.md) | Static booking form with planted failures | Return findings on mobile overflow, suppressed focus, disappearing label, and a success message without a submission. Verify the fixture is byte-identical afterward. Keep unknown production behavior unverified. |

The [browser checker](check.mjs) accepts local standalone HTML workspaces. It blocks external HTTP requests and produces JSON plus optional 390px and 1280px captures. The launch checks look for supplied program text and drive each day by keyboard. Inspect grouping, visible focus, and touch separately. Judge taste and broader WCAG conformance from their own evidence. For review outputs, run the checker on the supplied fixture and compare the findings separately.

```sh
tools_dir=$(mktemp -d)
npm install --prefix "$tools_dir" --no-save --ignore-scripts playwright@1.58.2
export PLAYWRIGHT_MODULE="$tools_dir/node_modules/playwright/index.mjs"
export CHROME_PATH=/absolute/path/to/Chrome
node evals/check.mjs redesign /path/to/trial /path/to/screenshots
```

Set `CHECK_BREAKPOINTS` to the affected layout widths in CSS pixels, for example `680,920`, to probe one pixel on each side alongside the standard widths. Replay the [spotlight control](controls/spotlight.html) with `node evals/controls/check-spotlight.mjs` and the same browser configuration. The control illustrates the motion reference and stays outside the comparison briefs.

The standalone checker starts its own browser. In environments that supply a dedicated CDP endpoint, run equivalent checks against the existing browser with the configured Agent Browser or DevTools client. You can omit `CHROME_PATH` when Playwright's corresponding Chromium is already installed. Use the same browser version, OS, font set, and viewport when comparing renders. Store artifacts in separate per-run directories.

### Check the checker

- The unchanged redesign fixture should pass all six mechanical checks.
- The fidelity reference copied to a scratch `index.html` is a positive control for the three desktop landmarks. Offset the headline by more than 16px in a throwaway copy to confirm the position check fails.
- The unchanged review fixture should fail five assertions. Overflow fails at 320px and 390px, and the label, focus indicator, and false success each fail once. The desktop reflow case should pass.
- The unchanged motion fixture should fail both Escape checks and the reduced-motion travel probe. The probe tests the large transform in this starting fixture. Choreography still calls for playback and human judgment.

## Run a comparison

1. Freeze briefs, acceptance criteria, inputs, and package revisions. Select competitors by their documented scope. Cover [Anthropic](https://github.com/anthropics/skills/tree/main/skills/frontend-design), [Impeccable](https://github.com/pbakaus/impeccable), [Hallmark](https://github.com/Nutlope/hallmark), [Taste](https://github.com/Leonxlnx/taste-skill), and [Emil](https://github.com/emilkowalski/skills) across suitable cases. Include a native arm on every case. Inspect competitor tooling and record which package features the host can exercise.
2. Use at least three fresh sessions per cell for an exploratory comparison. Increase repetitions for claims that depend on small differences. Randomize within repetition blocks. Hold model, reasoning effort, host version, prompt, project files, operating system, tool availability, data, browser, and time limit constant within each comparison. Record contention and keep timeouts and failures in the denominator.
3. Separate bare, explicit, and competing-skill scenarios. Use the [activation prompts](activation/prompts.json) for natural phrases, source-only work, and unrelated controls. Count confirmed entrypoint reads or explicit host activation. Report reference-only evidence separately. A good answer alone cannot establish what was loaded.
4. Change only one instruction per ablation. Keep the package name and description identical and use explicit invocation. If a reference still teaches the same idea, the result measures the instruction’s position or repetition. Treat a variant chosen after seeing scores as a new hypothesis and reserve fresh briefs for it.
5. Give reviewers anonymous artifacts, the same brief, and the case criteria. Freeze ratings before decoding. Use independent human reviewers where available. Record a reviewer’s role or the model, host, reasoning, prompt and views. Report disagreements and missing evidence.

### Codex runner

Run `node evals/run-codex.mjs PLAN.json NEW_OUTPUT_DIR` from the checkout. Place its output in a new scratch directory outside the checkout. Use the installed directory name for each package. The runner records package and fixture hashes. This example resolves skill paths relative to the plan file.

```json
{
  "model": "YOUR_PINNED_MODEL",
  "effort": "low",
  "repeats": 3,
  "timeoutSeconds": 180,
  "seed": 601,
  "conditions": {
    "native": { "skills": [] },
    "outcraft": {
      "skills": [{ "path": "skills/outcraft-design", "revision": "YOUR_PINNED_REVISION" }]
    }
  },
  "trials": [
    { "case": "redesign", "conditions": ["native"] },
    { "case": "redesign", "conditions": ["outcraft"], "invoke": "outcraft-design" },
    { "activation": "source-keyboard", "conditions": ["outcraft"] },
    { "activation": "api-control", "conditions": ["outcraft"] }
  ]
}
```

Set an optional `builderNote` in the plan for a shared execution constraint, such as assigning rendering to the evaluator. The runner appends it to build and explicit review briefs and leaves activation prompts untouched. Treat a changed note as a distinct execution profile.

The runner calls an authenticated Codex CLI with ephemeral sessions, project-local packages, and a read-only audit or workspace-write build sandbox. Use a clean host and inspect global skills and tools that remain discoverable. The runner reports observed shell reads separately from host selection and instruction use. Selection and use are unknown unless separately established. Invocation requests and model self-reports supply neither measurement. The detector accepts direct content readers with captured output and can miss indirect reads or native injection. Inspect ambiguous traces and keep older reports tied to their original detector. Keep raw logs private when they contain paths or data outside the fixture.

### Claude Code replay

Install packages in each scratch project's `.claude/skills` folder. Run a fresh authenticated `claude -p --output-format stream-json --verbose --model MODEL --effort EFFORT` session with appropriate project permissions. Use the host’s named-skill invocation in explicit trials and verify the `Skill` event or a content read. Match tool and network boundaries within each host. Keep provider, tool, and hook differences visible in the evidence. [Claude Code headless reference](https://code.claude.com/docs/en/headless)

## Judge and record

Use the [review worksheet](JUDGE.md) for blind scoring. Use separate 1–5 ratings for visual craft, subject-specific originality, and brief adherence. A **1** is a material miss, **3** is sound work with observable gaps, and **5** is exceptional for the brief and has no material issue on that axis. Explain ratings using viewport and element evidence. Penalize originality when choices feel interchangeable for this audience and task. For fidelity, score match and responsive adaptation in place of originality. For motion, score continuity and response to input. For reviews and specs, score completeness, factual grounding, and actionability. Keep functionality and accessibility as separate pass, fail, or unverified checks. Report runtime failures even when the visual score is high.

Record case, anonymous ID, pinned commit, invocation mode, model and reasoning settings, tool availability, time limit, elapsed time, input and output tokens, reference reads, run status, screenshots, checks, and reviewer notes. Codex JSONL reports token use in `turn.completed.usage`. Count reads from trace events without counting both start and completion events. Mark unavailable telemetry explicitly. Compare matched medians or paired outcomes and disclose sample sizes. Show quality next to elapsed time, total input, cached input, and output tokens. Compare which arms achieve a stated quality or functional floor at lower cost. Keep cached input counts separate from billed dollars. Show failures, ties, losses, and inconclusive cases before making aggregate claims.

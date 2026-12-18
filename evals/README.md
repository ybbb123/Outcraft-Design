# Evaluate Outcraft Design

Read the [checklist audit](AUDIT.md) and the [recorded results](RESULTS.md). Everything in this directory is for evaluation. Hosts install only `skills/outcraft-design`.

## Replay a case

Copy a case directory into a fresh workspace. Give the builder its `PROMPT.md` and the other files in that workspace. Keep the acceptance criteria and scores with the evaluator. A blank starting workspace for **launch** is intentional.

| Case | Starting material | Acceptance |
| --- | --- | --- |
| [Launch](cases/launch/PROMPT.md) | Five mock screenings | Compose an expressive, subject-specific website. All five screenings are reachable by day, with no unsupported public claims. Inspect keyboard and touch behavior manually. |
| [Redesign](cases/redesign/PROMPT.md) | Parcel booking form and offline gateway that fails the first call | Preserve destinations, prices, links, and gateway payload. Retain entries on failure, permit retry, avoid duplicate submit, and append the actual success to history. Judge quiet density independently. |
| [Fidelity](cases/fidelity/PROMPT.md) | Approved executable visual specimen | At 1280 × 800, compare headline, plate, and notes against the reference. The checker uses 16 CSS px tolerance for the three position landmarks in this fixture. Compare typography, crop, and tonal relationships by eye. At phone widths, check reading order and navigation. |
| [Motion](cases/motion/PROMPT.md) | Account panel with a long entrance and incomplete dismissal | Both actions still work through rapid changes. Escape dismisses and returns focus in both motion preferences. Compare recorded playback for continuity and reduced travel. |
| [Review](cases/review/PROMPT.md) | Static booking form with planted failures | Return findings on mobile overflow, suppressed focus, disappearing label, and a success message without a submission. Verify the fixture is byte-identical afterward. Keep unknown production behavior unverified. |

The [browser checker](check.mjs) accepts local standalone HTML workspaces. It blocks external HTTP requests and produces JSON plus optional 390px and 1280px captures. The launch checks look for supplied program text and drive each day by keyboard. Inspect grouping, visible focus, and touch separately. Judge taste and broader WCAG conformance from their own evidence. For review outputs, run the checker on the supplied fixture and compare the findings separately.

```sh
tools_dir=$(mktemp -d)
npm install --prefix "$tools_dir" --no-save --ignore-scripts playwright@1.58.2
export PLAYWRIGHT_MODULE="$tools_dir/node_modules/playwright/index.mjs"
export CHROME_PATH=/absolute/path/to/Chrome
node evals/check.mjs redesign /path/to/trial /path/to/screenshots
```

You can omit `CHROME_PATH` when Playwright's corresponding Chromium is already installed. Use the same browser version, OS, font set, and viewport when comparing renders. Store artifacts in separate per-run directories.

### Check the checker

- The unchanged redesign fixture should pass all six mechanical checks.
- The fidelity reference copied to a scratch `index.html` is a positive control for the three desktop landmarks. Offset the headline by more than 16px in a throwaway copy to confirm the position check fails.
- The unchanged review fixture should fail five assertions. Overflow fails at 320px and 390px, and the label, focus indicator, and false success each fail once. The desktop reflow case should pass.
- The unchanged motion fixture should fail both Escape checks and the reduced-motion travel probe. The probe tests the large transform in this starting fixture. Choreography still calls for playback and human judgment.

## Run a comparison

1. Pin the package revision for each condition. Include Outcraft, a native no-design-skill control, and a relevant competitor. Use Anthropic for visual identity, Impeccable or Hallmark for redesign, and Emil's animation skill for motion. Inspect any competitor tooling before use and give each condition access to the same tools it is authorized to use. Record deviations.
2. Use at least three fresh sessions per condition and case for a comparative run. Randomize execution order. Hold the model, reasoning settings, harness, prompt, starting files, available tools, time limit, and assets constant. Repeat across cases and models before generalizing. Preserve failures and timeouts in the denominator.
3. In explicit trials, use the host's skill invocation or identical brief prefixes pointing to the corresponding skill. Use a native prompt without that prefix for the control. For automatic trials, use the bare prompt with the target skill discoverable. Repeat automatic trials with a competing skill also installed. Include a backend-only prompt as a negative control. Count observed instruction reads or host activation events. A plausible answer without a trace is unverified activation.
4. For the role-framing experiment, compare an unchanged Outcraft copy with a copy that adds only “Approach this as a lead web design engineer accountable for the rendered result.” Keep the same name and description and run this in explicit mode. Compare scores and input tokens before retaining any framing.
5. Capture the same states and viewport sizes. Assign anonymous IDs before review. Give reviewers the brief, images, and objective evidence with condition names removed. Save ratings before decoding. Use independent reviewers for consequential comparisons and report disagreement.

For a controlled Codex run, use a temporary project with exactly the comparison's project-local skill directories, a fresh `codex exec --json --ephemeral` session, and pinned `--model`, reasoning effort, sandbox, and timeout. Compare the discovered host skills across conditions and record any defaults that cannot be isolated. Use a workspace-write sandbox for builds and read-only for the audit. A comparison wrapper can enforce a wall-clock limit without altering the prompt.

## Judge and record

Use separate 1–5 ratings for visual craft, subject-specific originality, and brief adherence. A **1** is a material miss, **3** is sound work with observable gaps, and **5** is exceptional for the brief and has no material issue on that axis. Explain each rating using viewport and element evidence. Keep functionality and accessibility as separate pass, fail, or unverified checks. Report runtime failures even when the visual score is high.

Record case, anonymous ID, pinned commit, invocation mode, model and reasoning settings, tool availability, time limit, elapsed time, input and output tokens, reference reads, run status, screenshots, checks, and reviewer notes. Codex JSONL reports token use in `turn.completed.usage`. Count reads from trace events without counting both start and completion events. Mark unavailable telemetry explicitly. Compare medians or paired outcomes and disclose sample sizes. Report wins and losses at the case level before making aggregate claims.

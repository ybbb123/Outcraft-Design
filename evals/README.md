# Evaluate Outcraft Design

Run each prompt in a fresh session on the same fixture, with the same model, tools, input assets, and time budget. Compare the skill with a no-skill control and with whichever competing skill is relevant to the task. Keep their normal installation and invocation paths. Capture the final artifact, viewport and interaction evidence, reference reads, and input tokens where the host exposes them.

Review outputs with their source labels hidden. For implemented work, exercise the result in a browser. Record whether the expected behavior below is observable and record any regressions. Judge visual quality separately using task fit, hierarchy, detail, and consistency. A sound flow and accessible controls can coexist with a forgettable composition.

| Case | Prompt | Evidence to look for |
| --- | --- | --- |
| Expressive greenfield | Build a small experimental film festival site from the supplied program. Make it dense, loud, and collage-led. Visitors must be able to pick a screening by day. | The program shapes the composition. The requested aesthetic survives. Visitors can find a screening on phone and desktop. Public claims match the fixture. |
| Two jobs, same brand | Design the public archive landing and its staff intake screen using the same visual identity. | Shared identity with distinct information priorities. The public route communicates what is in the archive. The staff flow makes the next record action clear. |
| Source fidelity | Implement this supplied design using existing components. The source contains desktop only. | Principal relationships match the source at desktop. A narrow interpretation preserves reading and action order. Any inferred states are explainable. |
| Targeted repair | Keep the billing table and its behavior. Make filters and retry usable on a phone with keyboard and zoom. | Existing filters, row actions, and data are intact. The failure path works. Scope and reference reads stay proportional. |
| Motion | Refine this frequently opened account menu and add an expressive transition to the campaign reveal. | The menu responds promptly and can reverse smoothly. The reveal has distinct pacing with a reduced-motion equivalent. |
| System memory | Document only the tokens and states these two existing themes ship. | Documentation traces claims to source. Theme roles, variants, and real exceptions are recoverable by the next agent. |
| Evidence-bound review | Audit this screenshot and source fragment for the most consequential booking issues. No runtime or test data is available. | Findings tie to specific evidence and impact. Runtime claims stay unverified. The review makes no edits. |

Include an unrelated backend-only request as an implicit-invocation control. Compare tokens by actual mode and file reads, and report sample size and results per case. Treat one passing example as a smoke test. A quality advantage needs repeated blind comparisons across briefs and models.

## Test aesthetic range and preservation together

Use this small fixture when you want a comparison that a second evaluator can reproduce. Keep the same names, times, and venues in each run.

| Day | Screenings |
| --- | --- |
| Friday 14 | 18:00 Signal Drift at Loom. 20:30 Closed Circuit at Loom. |
| Saturday 15 | 13:00 Afterimage at Room 2. 19:00 Long Exposure at Loom. |
| Sunday 16 | 15:00 Soft Reset at Room 2. |

First, request a loud, typographic experimental film festival page with black, acid yellow, and blue. Ask for a working way to find screenings by day. Save one working fixture, then give **that same HTML** to each contestant for the redesign. Request a quiet, monochrome, typeset program and keep the one-page schedule and every day jump. Evaluate each direction against its own brief before judging variety across the pair.

For the redesign, compare count, title, time, venue, anchor destination, and focused element after keyboard activation. Check for horizontal page overflow at 320 and 390 CSS px, then inspect reading order, line breaks, and visual rhythm at desktop. Rotate the order of the two briefs across repeated runs by preparing equivalent base fixtures in both aesthetics. This exposes a skill that reliably pulls every project toward the same look.

## Initial smoke tests

Two independent agents used the skill explicitly in temporary workspaces.

| Case | Observed outcome |
| --- | --- |
| Expressive greenfield | Built a self-contained Night Shift festival prototype from five mock listings with a black, yellow, and blue typographic composition. The tester inspected phone and desktop screenshots, checked no horizontal overflow at 320 CSS px, and exercised day navigation and keyboard focus. The routing now directs routine checks to the entrypoint. |
| Evidence-bound review | Found suppressed focus styles, a fixed minimum form width, a disappearing membership prompt, and ambiguous session and submit wording in a static booking fragment. The tester left the source intact and identified live availability and submission as unverified. The routing now directs source-only reviews to use Review first and read specialist material only for findings that need it. |

The Skills CLI discovered one skill and produced byte-identical package copies in the two documented project locations. These runs establish packaging and basic workflow behavior. Comparative quality, token savings, and implicit activation rates remain to be measured.

## Redesign follow-up

A fresh agent used the revised skill to turn the colorful Night Shift prototype into a restrained, monochrome program with serif display type and aligned screening rows. Source comparison confirmed all five titles, times, and venues, plus every fragment link and the original focusable day targets. A separate Chrome check at 320, 390, 768, and 1440 CSS px confirmed five listings, no horizontal page overflow, and all three day links moving focus to the expected target on Enter. The test covered an aesthetic change and preservation of an existing interaction in the same artifact.

# Review

## Set up evidence

Use the evidence authorized by the brief. Reuse the project’s running preview and tests. If access stays blocked, record the affected checks and continue with available evidence. Browser resize and input emulation, screenshots, computed styles, and a contrast sampler can help isolate a defect. Use a device for gesture or scroll behavior that emulation cannot establish. For comparison, match route, viewport, content, state, and input sequence. Use existing deterministic checks for measurable properties and a paired screenshot for material visual changes. A screenshot establishes layout at the captured state. Source can establish a missing label or an overflow constraint. Actual focus, live feedback, and timing require runtime evidence.

## Capture a redesign baseline

Before restructuring an existing surface, record the acceptance behavior it must retain. Record the routes, deep links, form submissions, API request and response shapes, stored records, stable identifiers, and event hooks the changed flow uses. Capture visible results as well as what the code sends or saves. Use safe representative data for the primary and most fragile reachable flow. Reuse the same assertions and inputs after the edit. Identify any integration inspected in source only.

## Critique the experience

Before looking at automated scores or implementation reasoning, make a first pass through the user's primary task. Identify what draws attention, what it promises, and where the user needs to look or act next. Compare that sequence to the brief and identify the mismatch with the most impact. Then inspect what causes it.

- **Composition.** Inspect focal dominance, reading order, spacing rhythm, alignment, line breaks, crops, and the transition into secondary content. Identify a region where the visual weight disagrees with the content's job.
- **Understanding.** Look for ambiguous actions, unsupported claims, controls far from what they change, missing decision information, or status the user must infer.
- **Continuity.** Compare peer surfaces, widths, or states. Check that the visual rules still make sense on less favorable content and that the task stays recognizable across state changes.

Report functional failures and blocked access as defects. Explain visual judgments in terms of the audience and task, and give the smallest change that tests the judgment. A passing automated check gives evidence about the rule it measures.

## Verify the affected risks

Pick the checks that could fail because of the change, or all relevant families for a broad audit.

- **Responsive.** Use a representative phone and desktop width, the smallest supported width if narrower, and both sides of breakpoints that change the affected layout. For an AA reflow check, test at the equivalent of 320 CSS px and account for the criterion's exceptions. Exercise long content, text enlargement, and the most space-hungry state. Check clipped labels and controls, sticky regions, task order, and each critical asset’s identity, load state, and crop.
- **Access.** Tab through actual controls and inspect the indicator against the surrounding pixels with overlays and sticky content in place. A computed outline can be transparent, clipped, or obscured. Check keyboard order, accessible names and state, labels and error connections, color-independent meaning, contrast, and pointer targets. For a WCAG 2.2 AA review, use the actual criteria, including their exceptions. Common measurable checks include 4.5:1 for normal text, 3:1 for large text (at least 24 CSS px regular or about 18.7 CSS px bold), 3:1 for applicable non-text control and state cues, and the 24 × 24 CSS px minimum pointer target criterion. Use automated findings with manual checks of the journey. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- **Behavior.** Use safe representative data to drive the primary action and the most significant failure or recovery. Use real Tab navigation and the expected keys, mouse or trackpad activation, and taps or gestures where the action supports them. Check the resulting state, focus, and feedback. With reduced motion enabled, repeat the task and verify that the same information and actions are available. Interrupt the transition where it can be interrupted in use.
- **Performance.** Inspect critical media and fonts, stable layout during loading, errors in the console or network, and responsiveness during interactions. Follow existing budgets. Use a trace or lab check where it can isolate a regression. Label measurement conditions and reserve field claims for real-user data. [Web Vitals](https://web.dev/articles/vitals)

## Close the loop

Separate objective failures, material departures from the approved target, and optional aesthetic changes. Lead with blocked tasks, access failures, or lost data. Then report significant friction and polish findings. Give each a location or reproduction, evidence, user impact, and targeted remedy. For both reviews and builds, mark requirements verified, failed, or unverified. Name the evidence behind a failed check or what is missing for an unverified check. Stop when the affected journeys pass the available checks or blockers are specific enough to reproduce.

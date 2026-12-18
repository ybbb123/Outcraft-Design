# Review

## Set up evidence

Use the evidence authorized by the brief. For a rendered change to existing work, compare the same route, screen size, content, and state before and after when possible. Use the project's browser and test tooling. A screenshot establishes visual layout at the captured state. Source can establish a missing label or an overflow constraint. Keyboard behavior, contrast over varying media, live state, and runtime performance need their own checks to verify actual behavior.

## Capture a redesign baseline

Before restructuring an existing surface, record the acceptance behavior it must retain. Follow links and deep links, note the form fields and resulting state, and identify hooks used by code or tests. Capture the primary flow and the most fragile reachable state with safe representative data. After the change, repeat those checks against the same data and inputs. Treat unexpected behavior changes as regressions even when the page looks better.

## Critique the experience

Before looking at automated scores or implementation reasoning, make a first pass through the user's primary task. Identify what draws attention, what it promises, and where the user needs to look or act next. Compare that sequence to the brief and identify the mismatch with the most impact. Then inspect what causes it.

- **Composition.** Inspect focal dominance, reading order, spacing rhythm, alignment, line breaks, crops, and the transition into secondary content. Identify a region where the visual weight disagrees with the content's job.
- **Understanding.** Look for ambiguous actions, unsupported claims, controls far from what they change, missing decision information, or status the user must infer.
- **Continuity.** Compare peer surfaces, widths, or states. Check that the visual rules still make sense on less favorable content and that the task stays recognizable across state changes.

Report functional failures and blocked access as defects. Explain visual judgments in terms of the audience and task, and give the smallest change that tests the judgment. A passing automated check gives evidence about the rule it measures.

## Verify the affected risks

Pick the checks that could fail because of the change, or all relevant families for a broad audit.

- **Responsive.** Check phone and desktop plus the width where the layout changes if relevant. Exercise long content, larger text or zoom, and the state that uses the most space. Check document overflow, truncation, sticky regions, image crops, and retained task order.
- **Access.** Check keyboard order, visible and unobscured focus, accessible names and state, labels and error connections, color-independent meaning, contrast, and pointer targets. For a WCAG 2.2 AA review, use the actual criteria, including their exceptions. Common measurable checks include 4.5:1 for normal text, 3:1 for large text, 3:1 for applicable non-text boundaries/state cues, and the 24 CSS px target size criterion. Use automated findings with manual checks of the journey. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- **Behavior.** Use safe representative data to drive the primary action and the most significant failure or recovery. Check resulting state, focus, and feedback. Exercise reduced motion and interruption when motion is in scope.
- **Performance.** Inspect critical media and fonts, stable layout during loading, errors in the console or network, and responsiveness during interactions. Follow existing budgets. Use a trace or lab check where it can isolate a regression. Label measurement conditions and reserve field claims for real-user data. [Web Vitals](https://web.dev/articles/vitals)

## Close the loop

For a review, order findings by impact and give each a location or reproduction, observed evidence, user consequence, and targeted remedy. Distinguish a confirmed defect from a hypothesis or untested state. For implementation, fix issues in scope and rerun the implicated checks. Stop when the requested outcome and affected journeys pass the available checks or remaining blockers are identified with specific evidence.

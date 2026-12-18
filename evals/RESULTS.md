# Evaluation results

## Launch pilot

Two fresh builds per condition used the same [festival brief](cases/launch/PROMPT.md), fictional program, and nominal three-minute budget in the same agent host. Outcraft and [Anthropic Frontend Design](https://github.com/anthropics/skills/tree/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/frontend-design) were explicitly read. The native controls used their own judgment without a design skill. A fresh reviewer per round examined anonymous 390px and 1280px captures before the condition key was revealed.

Scores are visual craft, subject-specific originality, and brief adherence, each out of five. These are individual ratings from two runs per condition on one brief. The host did not expose per-builder token counts or measured wall time. Available preview paths differed because the builders encountered local browser failures. The final browser checker and screenshots used a common Chrome configuration.

| Round | ID | Condition | Craft | Originality | Brief | Main strength and limitation |
| --- | --- | --- | ---: | ---: | ---: | --- |
| [1](results/launch-round-1.jpg) | 17 | Native | 4 | 3 | 4 | Day controls fit on one mobile row. The overprint idea largely ends at the hero. |
| 1 | 39 | Outcraft | 4 | 5 | 5 | Film-registration details recur through the program. At 390px, fragments of the registration target compete with the wordmark. |
| 1 | 64 | Anthropic | 3 | 3 | 4 | The short desktop opening gets to the schedule quickly. Sunday falls onto its own navigation row at 390px. |
| [2](results/launch-round-2.jpg) | 24 | Native | 4 | 4 | 5 | Blue day dividers make the schedule easy to scan. Desktop venue labels sit too far from titles. |
| 2 | 56 | Anthropic | 4 | 3 | 4 | Three desktop columns make weekend comparison easy. Mobile date numerals and vertical gaps compete with the films. |
| 2 | 81 | Outcraft | 4 | 4 | 5 | Print treatment and perforations carry through a compact schedule. Radial lines cross the small desktop date. |

All six outputs passed seven common assertions each, covering reflow at 320, 390, and 1280 CSS px, supplied program text, and keyboard access to a screening for each day. Full touch, screen-reader, and accessibility conformance were outside these checks. The Outcraft builders each read Direction, Visual Craft, Experience, and Review. The Anthropic builders read their single skill file. The native builders read neither.

Outcraft led on originality and brief fit in round 1 and tied the native control on all three axes in round 2. The native mobile controls and Anthropic's weekend comparison show strengths worth retaining. The two Outcraft outputs exposed a shared weakness in foreground text over decorative print graphics. Visual Craft now calls out rechecking graphic overlap at the width that changes the heading wrap. This pilot does not establish a broad ranking.

## Role-framing comparison

One additional fresh pair received identical Outcraft packages except for the lead web design engineer sentence described in the [protocol](README.md#run-a-comparison). The blind reviewer scored [12, with framing, and 75, without framing](results/role-framing.jpg). Both passed the seven launch assertions.

| ID | Framing | Craft | Originality | Brief | Reviewer observation |
| --- | --- | ---: | ---: | ---: | --- |
| 12 | Added | 4 | 4 | 4 | Strong mobile schedule hierarchy. At desktop, the first screening sits around y=770. |
| 75 | Existing | 4 | 5 | 5 | The film-print idea shapes the poster and compact desktop schedule. The mobile graphic delays the day navigation. |

The added sentence did not help in this pair. It remains outside the shipped skill. One pair cannot isolate its general effect.

## Browser controls and specialist trials

- **Redesign.** The same six checks passed before and after a fresh Outcraft build of the Parcel Desk case. The gateway file matched byte-for-byte. Failures retained input, retry submitted the same payload, and successful bookings appeared in history.
- **Fidelity.** A fresh Outcraft implementation passed all seven checks, including three desktop positions against the 1280 × 800 reference and phone reflow. The reference was unchanged. The separate control with a 32px headline offset failed its landmark check.
- **Motion.** A fresh Outcraft repair passed eight mechanical checks and left choreography for manual playback. The original fixture failed both Escape checks and the reduced-motion travel assertion. The repair preserved workspace selection, restored focus, and removed the large sweep.
- **Review.** The deliberately broken case failed the five expected assertions, including both phone reflow probes, and passed desktop reflow. Source-only Codex reviews identified all four distinct defects and left the input unchanged.

## Selection with competing skills installed

Used isolated read-only Codex CLI sessions with both Outcraft and the pinned Anthropic skill installed in the project. A visual redesign prompt read Outcraft's entrypoint and portions of Direction, Visual Craft, and Review. It did not read the competing skill. Two backend controls read neither design skill. Two bare source-audit prompts identified the planted issues without reading either skill, including after the trigger was made more specific. Automatic source-audit activation remains unproven.

An explicit `$outcraft-design` source audit read the entrypoint and Review, read no competing skill, and left the page byte-identical. The observed run took 17.3 seconds, with 35,556 input tokens including 26,280 cached tokens and 459 output tokens. These are Codex turn totals. Comparative builder token cost and run-time savings remain unmeasured.

The Skills CLI discovered one Outcraft skill and copied the full package into Codex and Claude Code project directories. The copies matched the source package.

## Earlier checks

The earlier skill produced an expressive festival site and a source-only booking audit. A separate task turned that colorful site into a restrained, monochrome program. Chrome confirmed the five listings, no horizontal overflow, and keyboard focus on all three day targets at 320, 390, 768, and 1440 CSS px. The committed cases above provide reproducible starting material for subsequent tests.

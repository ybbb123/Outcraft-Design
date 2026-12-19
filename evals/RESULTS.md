# Evaluation results

## Consolidated comparison · December 2026

The comparison tested the candidate package, the local 0.3.0 snapshot, native Codex, and the named competitors on scoped briefs. Builder settings were Codex CLI 0.178.0 on macOS, GPT-6.2 Sol at low reasoning effort, fresh workspaces, and a 125-second process cap. A second motion and activation sample used GPT-5.6 Luna. Browser adjudication used Playwright 1.58.2 with Chrome 159.0.8154.112. The [per-trial record](results/consolidated-pilot.json) includes the model, package and fixture fingerprints, individual usage, timeouts, reads, browser checks, and blind review IDs.

Entrypoints were explicit in quality trials and bare in automatic activation trials. All competitors were pinned. [Anthropic](https://github.com/anthropics/skills/tree/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/frontend-design), [Hallmark](https://github.com/Nutlope/hallmark/tree/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/skills/hallmark), and [Taste](https://github.com/Leonxlnx/taste-skill/tree/bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb/skills/taste-skill) ran the pantry brief. [Impeccable](https://github.com/pbakaus/impeccable/tree/28f5b646621cecfd9b632d0064ca1f1bd9cb5076) ran review and redesign. [Emil Animate](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/animate) ran motion.

Trials within each lane ran in shuffled repetition blocks. Lanes overlapped, so wall time includes local and provider contention. Builders had the same host and case inputs within a cell, no supplied pantry imagery, and could choose available tools. Several pantry runs generated imagery. Tool and asset choices, preview startup failures, cache state, and a shared temporary directory limit causal attribution. The browser checked local output afterward with network requests blocked. Claude-oriented hooks and browser tooling were not equivalently exercised. The filtered record keeps timeouts with and without usable artifacts distinct. This is an exploratory comparison, and a public ranking needs unseen briefs, tighter environmental isolation, and more repeats.

### Quality and cost

Each cell shows completed sessions over attempts, median elapsed time, and median input/output tokens. Elapsed time includes timeouts. Token medians use reported turns. The trial record includes cached input separately. Image generation and external tool costs were unavailable.

| Case | Outcraft | Native | Other conditions |
| --- | --- | --- | --- |
| Review | 3/3, 24.1 s, 59.1k/0.6k | 3/3, 30.8 s, 55.9k/0.6k | Impeccable 3/3, 41.8 s, 81.2k/0.8k |
| Fidelity | 3/3, 36.1 s, 179.6k/1.0k | 3/3, 40.2 s, 92.3k/0.5k | — |
| Motion | 3/3, 57.2 s, 194.0k/1.6k | 3/3, 37.6 s, 92.1k/1.0k | Emil 3/3, 64.7 s, 110.5k/1.5k |
| Redesign | 0/2, 126.5 s, —/— | 1/2, 121.3 s, 266.1k/4.1k | Impeccable 1/2, 119.6 s, 227.6k/4.7k |
| Dispatch | 0/2, 126.0 s, 328.4k/4.8k | 2/2, 84.1 s, 87.5k/3.4k | Outcraft 0.3.0 2/2, 107.7 s, 222.0k/4.2k |
| Pantry | 2/2, 116.2 s, 332.3k/3.8k | 2/2, 81.5 s, 183.8k/3.1k | Anthropic 2/2, 97.4 s, 219.9k/2.8k<br>Hallmark 1/2, 116.4 s, 314.5k/3.7k<br>Taste 1/2, 114.5 s, 283.6k/3.7k |
| Permit | 3/3, 28.6 s, 57.9k/0.9k | 3/3, 30.6 s, 72.2k/0.8k | — |
| Motion, GPT-5.6 Luna | 2/2, 62.3 s, 102.2k/1.9k | 2/2, 39.9 s, 63.0k/1.1k | — |

A separate GPT-6.3 Astra reviewer at low effort scored anonymized artifacts before the mapping was applied. It scored the first two completed repetitions available for fidelity, review, and permit when the packets were prepared. Redesign and dispatch included timed-out artifacts where present. Review was model-only. Use the underlying checks for functional claims and the reviewer observations for visual or editorial judgments.

- **Fidelity.** Outcraft and native each passed the browser checks in three trials. The blind reviewer found matching desktop captures in all four reviewed artifacts. One Outcraft phone layout stranded a word on a second caption line. Native scored 5/5 on mobile in both reviewed artifacts.
- **Review.** The two blind-scored artifacts from each of Outcraft, native, and Impeccable identified all four planted defects. Outcraft and Impeccable both received full marks from that reviewer. Native got useful findings at slightly lower median input with less detailed retry or acceptance guidance. The short run makes this case prone to a ceiling effect.
- **Motion.** All three Sol arms passed across three trials. Native was faster and used fewer tokens than either skill arm. On Luna, one Outcraft run failed the standard-motion focus restoration assertion. Both Luna native runs passed. These checks cover the stated interactions and the reduced-motion travel probe. Choreography quality across generated outputs remains open.
- **Permit.** All four blind-scored specs preserved the supplied policy and application route. Both Outcraft specs received full marks. Native received one full score and one 4/5 for actionability. The stronger native spec covered revising an answer and clearing stale results. Outcraft’s static routes saved a decision step in this case.
- **Dispatch and redesign.** The earlier package and native finished both dispatch sessions. Both candidate dispatch runs timed out, although they produced pages. The reviewer found an oversized masthead in one and wrapped filters and summary labels in the other. Both candidate redesign runs also timed out. One had a working redesigned page and passed browser probes. The reviewer preferred the stronger Impeccable redesign’s compact form alignment and mobile history. The post-pilot preview fallback restored a missing instruction in the core, but the first matched-cap replays still timed out. The evaluator-owned preview follow-up below separates that condition.
- **Pantry and originality.** Both Outcraft builds earned 5/5 for subject-specific composition and 4/5 for execution and task fit. The reviewer gave both native runs full marks, along with the strongest Anthropic and Taste runs. Outcraft’s crops, headline wrap, and action placement reduced its scores. One Hallmark timeout left a broken hero asset. These are individual judgments on one brief. [Outcraft mobile](results/pantry/outcraft-390.jpg), [native mobile](results/pantry/native-390.jpg), [Taste mobile](results/pantry/taste-390.jpg).
- **Organizing-idea ablation.** With the two core sentences present, the two runs earned originality scores of 5 and 5. With those sentences removed, the outputs earned 4 and 5. The stronger variant artifact scored 5 on all three axes and came from a timed-out session. Both variants kept the Direction reference. The evidence is inconclusive about the value of repeating the premise in the core.

### Activation

The revised description showed real automatic reads, with weak reliability. On GPT-6.2 Sol with Outcraft alone, the candidate entrypoint was read in 3/6 positive bare source tasks. Both generic-looking-design prompts triggered, one of two keyboard and narrow-layout prompts triggered, and neither accessibility-only prompt triggered. The 0.3.0 baseline had 1/4 confirmed reads on the two shared prompts. On those same prompts the candidate also had 1/4. The new description therefore expanded observed phrasing coverage without showing an improvement on the matched source-audit pair.

An audit-first description tested later produced one entrypoint read in six source-audit attempts and no reads in three backend controls. The candidate wording is retained. GPT-5.6 Luna showed no confirmed reads in two bare keyboard audit attempts. Explicit source audits with Outcraft alone or with competing packages read the entrypoint or Review in all four trials. This is evidence of package use under explicit invocation even when the CLI trace lacked a separate entrypoint command.

With Impeccable, Anthropic Frontend Design, and Vercel’s React skill available, both dashboard critiques read Outcraft. Neither bare source-keyboard review nor either bare landing concept showed a confirmed design-skill read. Both explicit trials used Outcraft guidance. None of the nine backend or plain-text controls across the solo, coexistence, and audit-first lanes showed an Outcraft read. This tested selection with those packages available. It leaves interaction between concurrently active workflows unverified.

### Verification controls and remaining evidence

The spotlight control passed five Chrome probes covering keyboard Escape at a held early frame, pointer dismissal and in-flight reversal, repeated emulated touch taps, focus fallback, and reduced-motion changes. A dedicated Chrome recheck also confirmed that reduced-motion keyboard activation opened the callout without travel and Escape restored visible focus. The browser controls reproduced existing motion and review defects. The corrected redesign checker accepts changing submit labels and measures duplicate gateway calls. Pantry checks accept equivalent time formatting. The relevant pantry output was rechecked on both sides of its 760px layout breakpoint. Follow-up browser coverage, checked artifacts, and judge scores are listed per trial.

The record contains 107 Codex trial attempts across build, review, and activation. Of these, 92 completed, 11 timed out, and four ended at the provider usage limit. The four provider interruptions belong to the first evaluator-owned rendering attempt. That matched follow-up was rerun after the limit cleared.

With the final package and the same instruction to leave rendering to the evaluator, both arms completed one matched attempt each on dispatch and redesign. Outcraft used 92.4 s and 84.5k input tokens on dispatch, compared with 85.0 s and 78.4k for native. Outcraft used 103.0 s and 116.9k input tokens on redesign, compared with 86.3 s and 82.1k for native. In the dedicated Chrome session, pointer checks confirmed the stopped filter and acknowledgement persistence at 390px in both dispatch pages. Keyboard checks confirmed visible focus, duplicate booking prevention, preserved input after failure, and successful retry in both redesigns. The affected breakpoint edges and 1280px reflow passed. The dedicated touch command stalled during the interrupted-artifact check. The earlier touch-emulation results are recorded separately.

Claude Code 2.1.353 was available locally and reported an unauthenticated session. The historical install check remains the Claude coverage. Cross-host output quality, live coexistence with multiple workflows active, and human review remain open.

## Historical results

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

One additional fresh pair received identical Outcraft packages except for a lead web design engineer sentence that framed accountability for the rendered result. The blind reviewer scored [12, with framing, and 75, without framing](results/role-framing.jpg). Both passed the seven launch assertions.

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

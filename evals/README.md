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

## Initial smoke tests

Two independent agents used the skill explicitly in temporary workspaces.

| Case | Observed outcome |
| --- | --- |
| Expressive greenfield | Built a self-contained Night Shift festival prototype from five mock listings with a black, yellow, and blue typographic composition. The tester inspected phone and desktop screenshots, checked no horizontal overflow at 320 CSS px, and exercised day navigation and keyboard focus. The routing now directs routine checks to the entrypoint. |
| Evidence-bound review | Found suppressed focus styles, a fixed minimum form width, a disappearing membership prompt, and ambiguous session and submit wording in a static booking fragment. The tester left the source intact and identified live availability and submission as unverified. The routing now directs source-only reviews to use Review first and read specialist material only for findings that need it. |

The Skills CLI discovered one skill and produced byte-identical package copies in the two documented project locations. These runs establish packaging and basic workflow behavior. Comparative quality, token savings, and implicit activation rates remain to be measured.

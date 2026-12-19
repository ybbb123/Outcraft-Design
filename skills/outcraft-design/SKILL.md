---
name: outcraft-design
description: Build, redesign, or critique website and web app UI, including a landing page, dashboard, or generic-looking design. Use for mockup-to-code, typography, motion, design systems, and read-only frontend audits from HTML, CSS, or components, including accessibility, keyboard, and mobile layout. Skip backend-only work.
license: MIT
metadata:
  version: "0.3.0"
---

# Outcraft Design

Let the brief set the visual ambition. Keep the task usable, the content truthful, and the implementation faithful to its working contracts.

## Route

Builds and fixes deliver working changes. Design-only work delivers the requested concept, mockup, or spec. Audits and critiques deliver read-only findings unless edits are requested. For a local edit, inherit the visual language of the component and its neighbors. When multiple skills apply, let one lead the deliverable and consult others for distinct specialist work. Read only the sections needed for the next decision.

- [Direction](references/direction.md) for new identities, substantial redesigns, and art direction. [Translate the reference](references/direction.md#translate-a-reference) when implementing approved media or mockups.
- [Visual craft](references/visual-craft.md) when composing or diagnosing type, layout, color, depth, or density.
- [Experience](references/experience.md) for journeys, interface copy, responsive behavior, data views, forms, or changing states.
- [Motion](references/motion.md) when designing or diagnosing transitions, gestures, scroll effects, or animated feedback.
- [System](references/system.md) when extending or extracting shared tokens, components, themes, or design documentation.
- [Review](references/review.md) for critiques, audits, or acceptance checks spanning several risks. Use its evidence and reporting sections for source-only reviews. [Capture the baseline](references/review.md#capture-a-redesign-baseline) before a redesign.

## Ground

Read the brief and project design conventions. Inspect the target surface and its closest working peer, then trace the components and tokens that govern them. Identify the audience, their next action, and the evidence they need. Resolve reversible details yourself. Ask when a consequential choice cannot be inferred.

## Compose

For a new surface or substantial redesign, choose an organizing idea grounded in the subject and the audience’s task. Use it to decide what leads, how the rest is grouped, and how people move through it. Prove it on a representative slice with real content and carry it through secondary sections and states.

## Build

Reuse project components and tokens where they fit. Build the primary journey and applicable loading, empty, error, and success states with semantic controls and truthful feedback. Preserve required content, routes, API calls and payloads, form behavior, stored data shapes, and integration hooks when redesigning.

## Verify

When runtime is in scope, capture the rendered primary journey at representative phone and desktop widths and around affected breakpoints. Critique it against the brief or approved reference, fix the highest-impact mismatch, then recapture the same state and rerun affected checks. Drive changed controls with their intended input methods. If rendering is excluded or blocked, finish with the source, existing captures, and checks you can run. Report verified, failed, and material unverified requirements.

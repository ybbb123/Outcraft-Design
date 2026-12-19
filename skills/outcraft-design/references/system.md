# System

## Find the source of truth

Read the project's design documentation, theme definitions, shared components, and representative screens. Trace a representative component from its rendered state to the shared API, resolved tokens, and local overrides. Code is evidence of current behavior. Explicit design intent guides the requested target. Where these disagree, check which source the project treats as authoritative and trace the discrepancy before changing a shared value.

## Generalize observed decisions

- Map values to roles before mapping them to components. Text, surface, border, action, focus, and status serve different purposes even when two values coincide today. Reuse names and layering conventions from the implementation.
- Use a variant when consumers share structure and behavior but need a meaningful difference such as emphasis or density. Use composition when regions vary independently. Keep a local decision local while it solves a single layout, crop, or campaign.
- Extend a token or shared component only after checking its consumers, states, themes, and fallback values. A system-wide change earns a representative second consumer and both themes when supported. Migrate intentionally and keep existing callers working for focused changes.
- For responsive and accessible states, document the behavior users rely on. A checked, busy, selected, or disabled state needs a semantic meaning and a legible treatment. Pair theme roles by their actual foreground and background during verification.

## Capture the minimum useful memory

When project rules need updating, use the established design source. Capture a durable user correction there when it changes a reusable rule. Scope screen-specific exceptions to the screen and point to the shared rule. Keep a single authority for each decision. Record the product premise, role and usage of tokens, patterns the code already demonstrates, and the scope of deliberate exceptions. Reference actual source files or frames. Name which decisions are implemented and which still need work. Use a compact `DESIGN.md` only if the project needs a new human-readable design source and lacks a convention for it.

When translating a supplied design system, map source roles and components to local names. Resolve missing variants with the closest implemented behavior, test them in context, and record the exceptions that downstream work will encounter. Use the output schema or token format the project or user requires.

Finish when a consumer can use the changed system through its normal entry point and the appropriate source explains decisions that cannot be recovered from the code alone.

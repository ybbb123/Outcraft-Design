# Experience

## Map the journey

Trace the shortest useful path from the user's entry point to a meaningful result. At each decision, show the information that resolves it where it can be acted on. Keep controls near what they change. Give navigation a visible current location and preserve return paths, relevant filter state, or scroll position when users revisit. Store shareable, restorable filters in the URL when the app supports it. Keep transient input local.

## Write for the decision

Lead with what this is and what the person can do. Keep the product's language and approved facts. Put price, scope, dates, and irreversible consequences before and beside the action they qualify. Read action labels aloud without surrounding copy. “Send request” and “Review request” set different expectations. Let the label reflect the actual result. For errors, name what happened and the next useful action while keeping valid work visible. Read the completed UI in context and in supported languages. In a prototype, make simulated behavior clear.

## Recompose for content and input

- Choose layout changes where content starts to collide, wrap poorly, or lose its task relationships. Test with long labels, realistic counts, and short or missing content. Include translated or right-to-left content when supported.
- Keep source order meaningful as regions move visually. Preserve the order of the task in narrow layouts. Bring secondary tools into disclosure when space is constrained. Keep controls and their feedback reachable with touch, keyboard, and zoom. Hover can add detail to an action that is already discoverable.
- For comparison tasks, preserve row and column meaning. For columns of comparable numbers, align by place value using consistent units and precision. Use tabular figures when the font supports them. Preserve mixed precision when it carries meaning. If a table truly needs two dimensions, give it a contained, named scroll region with a discoverable overflow cue and keep row identity available. In a selectable mobile row, keep identity, state, and an explicit named action together. Preserve focus on the filter during updates. If results remove the focused row, move focus to a surviving control or the results heading and expose the new count.
- For a chart, define the question before selecting an encoding. Use common baselines for precise comparisons and make units, periods, and definitions explicit. Distinguish missing data from zero. Provide the conclusion and a text or tabular view of data when readers need values beyond the picture.
- Use the simplest semantic control with the required behavior. For a custom widget, match its keyboard contract and accessible naming. On overlay entry, put focus where the next step is clear and return it to a sensible target on dismissal. Name icon-only actions by their result. Test sticky controls with wrapped labels, text zoom, and the virtual keyboard. Let the sticky region become part of normal flow if it hides inputs or feedback.

## Close the state loop

Identify which states the change can actually reach. For each, decide what the user sees and can do next.

| State | Design consequence |
| --- | --- |
| Loading or pending | Acknowledge the action immediately, keep the layout stable, and make duplicate submission safely repeatable or temporarily unavailable. |
| Empty | Explain whether this is first use, a legitimate zero, or no match for the current filter. Offer the relevant next action. |
| Partial or stale | Keep usable data visible, identify the affected region and its status, and expose a way to refresh or resume when applicable. |
| Error | Describe the problem in task terms, preserve recoverable input, and offer a retry or correction near the failure. |
| Success | Show the resulting state where it matters. Announce important asynchronous changes accessibly, without turning routine updates into a stream of alerts. |
| Destructive or restricted | Clarify the consequence or access requirement at the action. Use undo for reversible changes where supported and confirmation for consequential irreversible changes. |

For forms, put labels and constraints ahead of interaction, link errors to their fields, and support autofill or native input modes where relevant. Exercise the submit and recovery paths with the available safe test data.

Finish when the primary journey and relevant recovery path have usable controls, feedback matches the real state, and everyday content and input variation keeps the journey intact.

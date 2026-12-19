# Outcraft Design

Outcraft Design 0.4.0 is an installable skill for creative web design, reference-matched implementation, and frontend review. It uses a short path for local edits and specialist guidance when the brief calls for deeper art direction, interaction, or verification. Backend-only work can use the host’s usual workflow.

## Install

From the project where you want to use Outcraft Design, install it with the [Skills CLI](https://github.com/vercel-labs/skills).

```sh
npx skills add ybbb123/Outcraft-Design --skill outcraft-design --agent codex --project
```

Use `--agent claude-code` for Claude Code. Use a local directory path in place of `ybbb123/Outcraft-Design` to install from a checkout.

To install without the CLI, copy the entire [`skills/outcraft-design`](skills/outcraft-design) directory into the project skill folder for your agent.

| Agent | Project skill folder | Explicit invocation |
| --- | --- | --- |
| [Codex](https://developers.openai.com/blog/eval-skills) | `.agents/skills/` | `$outcraft-design` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills/` | `/outcraft-design` |
| Other [Agent Skills](https://agentskills.io/specification) hosts | The host's configured skill location | The host's skill picker or invocation syntax |

Start a new agent session if it caches skill discovery. The installed skill has no runtime dependencies. It uses the project and host's available preview, testing, and asset tools.

## Try it

- **Build.** “Build a site for our small documentary film festival. Use the supplied stills and schedule. Help visitors find a screening they can attend.”
- **Polish.** “Improve this billing table on phones. Keep its existing filters, row actions, and visual language.”
- **Review.** “Review our booking flow for clarity, keyboard use, and failure recovery. Prioritize findings and point to the evidence.”
- **Source-only audit.** “From the HTML and CSS alone, audit this form for keyboard use and mobile layout. Leave the files alone.” Prefix the request with the host’s explicit skill invocation when you need to ensure it is selected.
- **Document.** “Capture the tokens and component variants our two themes actually use. Update our design documentation.”

The [entrypoint](skills/outcraft-design/SKILL.md) covers the shared workflow in under 500 words. Seven references load on demand, including a measured workflow for approved screenshots and recordings. Direction works from an organizing idea and tests it against real content. The visual craft guide addresses type, composition, density, and responsive image crops. The redesign workflow checks behavior before and after a change. A local fix can use the entrypoint alone.

The [checklist audit](evals/AUDIT.md) records what changed and why. The [evaluation suite](evals/README.md) ships fixtures and browser checks, and the [results](evals/RESULTS.md) include blind comparisons, screenshots, and activation evidence. [Research and attribution](skills/outcraft-design/NOTICE.md) identify what informed the [MIT-licensed package](skills/outcraft-design/LICENSE).

For examples of prior outputs, see [Outcraft’s mobile pantry page](evals/results/pantry/outcraft-390.jpg), [the native run](evals/results/pantry/native-390.jpg), and [the Taste run](evals/results/pantry/taste-390.jpg). These captures predate 0.4.0.

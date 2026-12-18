# Outcraft Design

Outcraft Design is an Agent Skill for designing, building, and reviewing websites and web apps. It works from the product brief, real content, and the project's visual language. For a new site it helps establish a direction and carry it through production. For an existing interface it can work at the scale of a single interaction or a full redesign.

## Install

From the project where you want to use Outcraft Design, install it with the [Skills CLI](https://github.com/vercel-labs/skills).

```sh
npx skills add ybbb123/Outcraft-Design --skill outcraft-design --agent codex --project
```

Use `--agent claude-code` for Claude Code. The GitHub source requires repository access. For a local copy, use its absolute directory path in place of `ybbb123/Outcraft-Design`.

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
- **Document.** “Capture the tokens and component variants our two themes actually use. Update our design documentation.”

The [entrypoint](skills/outcraft-design/SKILL.md) covers the shared workflow in roughly 500 words. It points to five references for direction, experience, motion, systems, and review. A local fix can use the entrypoint alone. A broad redesign can load several references as its decisions require them.

[Evaluation cases](evals/README.md) cover custom aesthetics, existing-product constraints, and verification. [Research and attribution](skills/outcraft-design/NOTICE.md) identify what informed the skill. The packaged skill is [MIT-licensed](skills/outcraft-design/LICENSE).

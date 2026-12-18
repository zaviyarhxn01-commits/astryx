# Source

Vendored from [21st-dev/magic-mcp](https://github.com/21st-dev/magic-mcp) at
commit `4c9de1cef4d47d37a5a5a02880c93e4a8c3b0847` (`skills/21st-ui-review/`), unchanged.
It is made by 21st.dev and licensed under the [ISC License](LICENSE), copied from
the root of that repository.

`.agents/skills/21st-ui-review/` (Codex, Cursor) and `.claude/skills/21st-ui-review/` (Claude Code)
are two identical real copies, so the skill works on Windows without symlinks.

To update, copy `SKILL.md` and `agents/` from `skills/21st-ui-review/` at a newer commit
over both folders and change the commit above.

The skill runs the 21st CLI through `npx -y @21st-dev/cli` (Node 18+).
`21st init --design-context` and `21st review` work without a 21st.dev account
and write their design context to `.21st/` in the project. Component search,
retrieval and AI generation use the 21st MCP or a signed-in CLI; this fork does
not add the 21st MCP server.

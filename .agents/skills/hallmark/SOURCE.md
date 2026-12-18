# Source

Vendored from [nutlope/hallmark](https://github.com/nutlope/hallmark) at
commit `04977e15f3dfd6ee4b74c887dac3eb52665d6c92` (`skills/hallmark/`), unchanged.
Hallmark 2.0.0 is made by Together AI and licensed under the [MIT License](LICENSE).

`.agents/skills/hallmark/` (Codex, Cursor) and `.claude/skills/hallmark/` (Claude Code)
are two identical real copies, so the skill works on Windows without symlinks.

To update, copy `SKILL.md`, `LICENSE`, `references/`, `scripts/` and `agents/` from
`skills/hallmark/` at a newer commit over both folders and change the commit above.

The browser checks (`sloplint --render`, screenshots) need Node 18+,
`npm i -g puppeteer-core` and Chrome; without them the static checks still run.

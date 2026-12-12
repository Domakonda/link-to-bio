# Mission: Build the /factory software factory

## Why
Aravind wants to build the `/factory` skill from Spec 02 into his own link-to-bio repo, so one typed feature request turns into a spec, a build, four reviews and a risk-gated merge, PR or human hand-off. He needs to understand every part well enough to build it, debug it and adapt it.

## Success looks like
- Trace any feature through the loop and predict its exit: merge, PR or needs-human.
- Write a working skill (`SKILL.md`) and the seven subagent files from scratch.
- Create, use and clean up git worktrees for isolated builds.
- Explain and implement `board.json`, the dashboard and the ship steps.
- Spot where Spec 02's repo facts differ from his repo (Go API, Windows, his own remote) and adapt them.
- Run the loop checks L1 to L10 on his repo.

## Constraints
- Windows 11, PowerShell and Git Bash. No Homebrew or winget; `make` is not installed.
- His repo: Astro web on Bun, Go API, public remote `Domakonda/link-to-bio`.
- Comfortable with git branches and PRs. New to worktrees, Claude Code subagents and skills.

## Out of scope
- Running two jobs at once, hosted CI, notifications, cost tracking (Spec 02 leaves them out too).

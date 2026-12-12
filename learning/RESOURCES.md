# Software Factory Resources

## Knowledge

- [Spec 02: Software factory](./source/spec-02-software-factory.md) (approved copy of [learnwithparam/link-to-bio spec/02-factory.md](https://github.com/learnwithparam/link-to-bio/blob/main/spec/02-factory.md), fetched 2026-12-12)
  The design being learned. Use for: every lesson; it is the source of truth for the loop, files, agents and checks.
- [Claude Code docs: Create custom subagents](https://code.claude.com/docs/en/sub-agents)
  Official reference for agent files: own context window, `name`, `description`, `tools`, `model` (`sonnet`, `opus`, `inherit`...). Use for: the seven agents, resuming a builder.
- [Claude Code docs: Extend Claude with skills](https://code.claude.com/docs/en/skills)
  Official reference for `SKILL.md`, frontmatter, `disable-model-invocation`, `$ARGUMENTS`. Use for: the `/factory` orchestrator.
- [Git docs: git-worktree](https://git-scm.com/docs/git-worktree)
  Primary source for worktrees: several working trees on one repo. Use for: the builder's isolated checkout.
- [Worktrunk](https://worktrunk.dev) ([repo](https://github.com/max-sixty/worktrunk))
  The `wt` worktree tool the spec relies on, including `hash_port`. Use for: worktree commands, ports, clean-up.
- [GitHub docs: About pull requests](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests)
  Use for: the medium-risk PR exit. Already familiar ground.

## Wisdom (Communities)

- The cohort and instructor who wrote Spec 02. Use for: design trade-offs and review of your build.
- [Claude Code GitHub discussions and issues](https://github.com/anthropics/claude-code)
  Use for: subagent and skill behaviour that the docs do not settle.

## Gaps

- Worktrunk on Windows: install route and behaviour without Homebrew are unverified.

# Repository Agent Rules

This repository is self-contained; agents must follow these rules even when machine-level instructions are unavailable.

## Load Rules

Always read [project.md](docs/rules/project.md) and [core-behavior.md](docs/rules/core-behavior.md). Then load only the rules relevant to the task:

| Task | Additional rules |
| --- | --- |
| Bug fix | safety.md, coding-standards.md, testing.md |
| Feature or refactor | development-workflow.md, safety.md, coding-standards.md, testing.md; add ui-ux.md for user-facing work |
| UI / UX | ui-ux.md, development-workflow.md, safety.md, testing.md |
| Documentation | development-workflow.md, documentation.md, safety.md |
| Testing or verification | testing.md, safety.md |
| Git or branch operations | git.md, safety.md |
| Deployment configuration or deployment | git.md, safety.md, testing.md, and relevant project documentation |

Before implementing any change, read [git.md](docs/rules/git.md) along with [development-workflow.md](docs/rules/development-workflow.md), regardless of whether the task appears to involve Git. For actions involving Git, also follow [safety.md](docs/rules/safety.md). If a task spans areas, combine the relevant rules without re-reading unrelated materials.

## Instruction Priority

Follow applicable higher-priority system and user instructions first. Within this repository, use this order to resolve project decisions:

1. Explicit task instructions and approvals.
2. Current authoritative repository documentation.
3. These rules and applicable files in `docs/rules/`.
4. Implemented code and configuration as evidence of current behavior.
5. Existing patterns and conventions.

If an instruction conflicts with another, report the conflict and follow the higher-priority applicable instruction. Do not silently treat a proposal or future plan as approval to change current behavior.

## Authoritative Sources

- Current application behavior: implementation and configuration.
- Architecture: [docs/01-architecture.md](docs/01-architecture.md).
- Current design implementation: [docs/03-design-system.md](docs/03-design-system.md).
- Content editing guidance: [docs/04-content-guide.md](docs/04-content-guide.md).
- Approved future work: [docs/05-roadmap.md](docs/05-roadmap.md), subject to explicit task approval.
- Change history: [docs/06-changelog.md](docs/06-changelog.md).
- Repository-wide agent policy: this file and the applicable modular rules under `docs/rules/`.

When implementation and documentation disagree, establish current behavior from code and configuration, identify the stale or conflicting documentation, and ask for clarification if the approved requirement is materially unclear. Update documentation only within the authorized scope.

## Selective Context

Read only the files needed to understand the task and verify the change. Do not inspect the whole repository by default. Load the directly relevant implementation, configuration, documentation, and verification material; expand scope only when evidence shows it is necessary.

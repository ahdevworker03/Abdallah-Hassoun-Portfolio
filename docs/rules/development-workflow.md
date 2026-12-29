# Development Workflow

## Preparation

Confirm the requested outcome, acceptance criteria, authorized scope, current branch, and working-tree state. Read `AGENTS.md`, these common rules, and the task-routed rules. Inspect the smallest relevant set of implementation, documentation, configuration, and tests before making a change.

## Investigation and Decisions

For defects, reproduce or otherwise establish the cause before changing code. Identify the authoritative source for the affected behavior. Preserve existing contracts and determine which verification can demonstrate the expected result.

Get explicit owner approval before material changes to architecture, folder structure, dependencies, public behavior, design direction, or deployment configuration. This includes changes that would alter the project's static frontend boundaries. Routine implementation within approved architecture does not require another approval. Avoid speculative architecture, abstractions, and premature optimization.

## Implementation

Make the smallest coherent change that meets the approved criteria. Preserve unrelated work. Do not silently fix additional issues or broaden the request. Keep the implementation consistent with `coding-standards.md` and, for user-facing changes, `ui-ux.md`.

## Verification and Documentation

Choose checks proportionate to the change and follow `testing.md`. Run relevant checks and investigate failures; distinguish pre-existing failures from regressions using evidence. Update technical documentation when repository truth changes, following `documentation.md`, and only within authorized scope.

## Review and Completion

Inspect the complete diff for scope, correctness, accidental changes, and secrets. Report implemented changes, affected files, verification results, deviations, blockers, and remaining risks. Stop at the requested review boundary; do not publish or deploy without explicit authorization.

# Safety Rules

## Preserve Work and Repository Boundaries

- Inspect current Git state before edits and preserve unrelated user changes.
- Keep changes within the approved task and file scope.
- Do not delete files, discard work, reset or rewrite history, or perform irreversible operations without explicit approval.
- Never implement directly on `main`; follow `git.md` for protected actions.

## Public Repository and Sensitive Information

This is a public portfolio repository. Never add or expose credentials, tokens, private keys, confidential client material, private professional records, or sensitive environment values. If sensitive information is found, notify the owner without repeating its value. Keep local environment files and secrets out of Git.

## Dependencies and Architecture

Do not add, remove, or upgrade dependencies unless required by an explicitly authorized task. Obtain approval for material architecture, folder structure, public behavior, design, or deployment changes as specified in `development-workflow.md`.

## External Systems and Irreversible Actions

Do not access or modify production services, third-party systems, or deployment resources without explicit authorization. Stop and ask when the requested action risks data loss, changes protected repository state, or has unclear irreversible effects.

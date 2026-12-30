# Coding Standards

## Organization and Readability

- Prefer simple, readable implementations consistent with the documented architecture and existing patterns.
- Keep components, hooks, and modules focused. Respect existing folder and responsibility boundaries.
- Keep data close to where it is used, while preserving the established separation of shared portfolio content in `src/data/`.
- Reuse existing code where it provides clear value. Avoid premature abstractions, unnecessary Context or state-management libraries, and speculative optimization.
- Follow the repository's existing naming conventions and use names that express purpose.
- Add comments for intent, constraints, assumptions, or non-obvious behavior, not to restate clear code.

## TypeScript

- Preserve strict TypeScript checking and provide precise types where they clarify contracts and ownership.
- Keep types close to the code that owns them. Shared types have one source of truth; avoid duplicated or competing definitions.
- Do not weaken types or use unsafe casts to bypass meaningful compiler errors.

## Error Handling

Handle errors at the appropriate layer, preserve useful context, and give users clear feedback when relevant. Do not silently swallow failures or invent fallback behavior that hides an invalid state.

## Styling

Use Tailwind CSS utilities first. Use custom CSS when it is needed for behavior or effects that are not reasonably expressed with existing utilities. Reuse existing design tokens and components; follow `ui-ux.md` for user-facing changes.

## Dependencies and Comments

Prefer the dependencies already present. A new dependency requires a clear technical need and explicit approval under `safety.md`. Keep comments concise and focused on why the code is written as it is.

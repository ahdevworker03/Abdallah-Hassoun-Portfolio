# Git Policy

## Branch Model

- `main` is the production-approved source. Never implement directly on `main`.
- Development happens on a dedicated working branch created from the approved base.
- Name each working branch descriptively for its task or milestone (for example, `enhancement/<topic>`, `fix/<topic>`, or `chore/<topic>`), following explicit task instructions rather than hardcoding temporary initiative branch names.
- Local implementation must use an isolated Git worktree. Isolated cloud agents use dedicated branches in their existing environment without creating unnecessary additional worktrees.
- Keep each branch limited to one coherent task or milestone.

Before repository changes, inspect the current branch, status, and relevant history. Preserve all existing user changes. Confirm the requested base and branch before switching or creating a branch; never switch branches against explicit task instructions.

## Protected Actions

Explicit owner approval is required before committing, pushing, opening or updating a pull request, merging, deploying, deleting branches, or performing destructive Git operations. Do not rewrite shared history or discard uncommitted work. Review the full staged and unstaged diffs before any approved commit or push.

## Deployment Context

`vercel.json` documents `npm run build`, `dist`, and the Vite framework. The README documents automatic Vercel deployment from `main`. These files describe repository configuration and intended behavior; they do not verify live Vercel settings, permissions, current deployment state, or production safeguards. Do not infer them or perform deployment without explicit authorization.

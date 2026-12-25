<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project workflow

- **Never commit directly to `main`.** Before changing anything, create a branch from `main`.
- **Conventional branches:** `<type>/<short-kebab-description>`, where `<type>` is one of `feat`, `fix`, `docs`, `chore`, `refactor`, `test`, `ci`, `perf`, `style`. Example: `fix/remove-anime-from-list`.
- **Conventional commits:** `<type>(optional scope): <description>` in the imperative mood, with a lowercase description. Mark breaking changes with `!` after the type or with a `BREAKING CHANGE:` footer.
- **Semantic versioning:** the version in `package.json` follows SemVer. `fix` bumps PATCH, `feat` bumps MINOR, and a breaking change bumps MAJOR. Bump the version in the same branch as the change it ships.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

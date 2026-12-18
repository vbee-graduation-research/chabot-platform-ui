<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project conventions

- Keep `src/app/` focused on routing, metadata and Next.js special files.
- Keep UI in `src/components/`, React hooks in `src/hooks/` and pure helpers in `src/utils/`.
- Group related UI under a component subfolder such as `src/components/bot-builder/`.
- Use the App Router; do not add duplicate `pages/`, `routes/`, `App.tsx` or `main.tsx` entry points.
- Create optional folders such as `services/`, `context/` and `types/` only when used.
- Style components with Tailwind utilities and the existing design tokens; do not add CSS Modules.
- Keep global base styles and token/theme definitions in the existing foundation CSS files.
- Use inline styles only for runtime values such as canvas transforms and grid offsets.

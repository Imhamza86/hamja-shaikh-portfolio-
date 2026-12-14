# Hamja Shaikh — Personal Portfolio

A lightweight, editorial portfolio for **Hamja Shaikh**, a Computer Science and Engineering student exploring software engineering, AI, and product development.

The site is intentionally honest about project maturity. It presents four evolving projects with their current stages, motivations, contributions, and engineering considerations rather than implying that unfinished work is production-ready.

## Stack

- React 18 + TypeScript
- Vite
- Plain CSS with a small, documented token system
- Lucide icons
- GitHub Actions for GitHub Pages deployment

No backend, database, analytics, paid API, or environment secrets are required.

## Run locally

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
npm run preview
```

## Update content

Most owner-specific content is centralized in `src/data/site.ts`.

- `site`: public name and links
- `projects`: project descriptions, statuses, contribution notes, considerations, and repository URLs
- `interests`: current areas of curiosity

The education timeline and section copy are in `src/App.tsx`. Update those values only when the facts change.

### Add a public contact email

Set `site.email` in `src/data/site.ts` only after choosing an address intended for public display. The current version deliberately does not invent one. The contact section currently links to the verified GitHub profile.

### Add a portrait later

The hero is designed to work without a portrait. If an approved photograph is added, place the optimized image in `public/` and update the hero composition in `src/App.tsx`. Do not substitute generated or stock photography for a real personal portrait.

## Deploy to GitHub Pages

1. Push this project to the repository's `main` branch.
2. In repository **Settings → Pages**, set the build and deployment source to **GitHub Actions**.
3. The included workflow builds the site and deploys `dist/` on each push to `main`.
4. After the first successful workflow, GitHub Pages will show the published URL.

This repository uses the project-site path `/hamja-shaikh-portfolio-/`, configured in `vite.config.ts`. If the repository is renamed, update the Vite `base` path to match.

GitHub Pages is suitable for this static portfolio and has no required paid backend. Hosting terms and limits can change; check GitHub's current Pages policy before relying on it for commercial use.

## Design system

Tokens live at the top of `src/styles.css`.

- Obsidian / graphite foundation
- Warm off-white text
- Restrained violet accent
- Manrope for interface and body
- IBM Plex Mono for metadata

A light theme is included. Both themes use the same semantic CSS variables.

## Accessibility and interaction

- Semantic landmarks and heading hierarchy
- Skip-to-content link
- Keyboard-visible focus states
- Mobile navigation with an accessible expanded state
- Project detail dialogs with Escape-to-close and focus restoration
- Reduced-motion support
- External links use `rel="noreferrer"`
- No hover-only essential controls

## Current limitations

- No contact form or backend message delivery.
- No public email or LinkedIn URL has been supplied, so neither is fabricated.
- No portrait or project screenshots were supplied; the design uses an original typographic identity graphic instead.
- Project details reflect the supplied brief and should be updated as implementation status changes.
- The site has not yet been deployed or tested in a real browser as part of this source-package creation. GitHub Actions will perform the first automated build after the initial push.

## Repository quality

The repository includes a focused README, GitHub Pages deployment workflow, Dependabot configuration, TypeScript strict mode, ESLint configuration, and a minimal dependency set.

## License

All rights reserved by the author unless a separate license is added. Third-party dependencies retain their respective licenses.

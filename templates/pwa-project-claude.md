# CLAUDE.md — PROJECT_NAME

Standing context for this project. For shared patterns, see `~/Projects/kepando-dev/docs/`.

## Project overview

PROJECT_DESCRIPTION

Key files:
- `index.html` — entire app (HTML + CSS + JS)
- `manifest.json` — PWA manifest
- `service-worker.js` — offline support + caching

## Permissions

These actions are pre-approved:
- Read any file in this project
- Edit `index.html`, `manifest.json`, `service-worker.js`
- Run `git add`, `git commit`, `git push` for normal commits

## Preferences

- Keep responses short and direct — no trailing summaries
- Don't add docstrings, comments, or type annotations to code that wasn't changed
- Don't introduce abstractions or helpers for one-off things
- Prefer editing existing files over creating new ones
- Sign git commits with: `Co-Authored-By: Claude <model> <noreply@anthropic.com>`

## Environment

- Single-file PWA deployed to GitHub Pages at `https://kepando.github.io/PROJECT_NAME/`
- MSAL for Microsoft auth (personal accounts, authority: consumers)
- OneDrive for data storage (`/PROJECT_NAME/` subfolder)
- Anthropic Claude API (browser-direct, API key in OneDrive settings.json)
- Responsive: mobile-first, breakpoints at 600px (tablet) and 900px (desktop)

## Shared framework reference

For implementation patterns, read the relevant doc from `~/Projects/kepando-dev/docs/`:
- Auth: `msal-auth-patterns.md`
- Storage: `onedrive-storage.md`
- AI: `claude-api-integration.md`
- Deployment: `pwa-deployment.md`
- Responsive: `responsive-design.md`

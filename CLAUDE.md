# CLAUDE.md — kepando-dev

Shared development framework for Ken's personal apps. Claude reads this at conversation start.

## On startup

When a conversation begins, greet Ken briefly and show the available commands:

```
Available commands:
  /init-project <name>  — Scaffold a new app (PWA or Python) with your standard stack
```

## Who is Ken

- IT Operations Manager in Portland, OR
- Builds personal productivity apps using Microsoft 365, Azure, and Claude AI
- GitHub: kepando (pages at kepando.github.io)
- Devices: 13" MacBook, iPad mini 7, iPhone 17 — all apps must work on all three
- Personal Microsoft account for all M365 integration (not work/org account)

## Tech stack defaults

- **PWA apps**: single-file `index.html` with vanilla JS, deployed to GitHub Pages
- **Local tools**: Python 3.9 + Flask, SQLite, runs on localhost
- **Auth**: MSAL — browser popup/redirect for PWAs, device-code flow for Python
- **Data storage**: OneDrive JSON files via Microsoft Graph (PWAs), SQLite (local tools)
- **AI**: Anthropic Claude API — browser-direct for PWAs, Python SDK for local tools
- **Hosting**: GitHub Pages with service worker + PWA manifest

## Azure app registration

- **Shared registration** ("KenApps-Common") for apps needing `User.Read` + `Files.ReadWrite`
- **Separate registration** when an app needs sensitive scopes (`Mail.ReadWrite`, `Mail.Send`, `Calendars.ReadWrite`)
- Authority is always `https://login.microsoftonline.com/consumers`
- See `docs/azure-app-registration.md` for setup steps and decision criteria

## Code style

- Keep it simple. No unnecessary abstractions or helpers for one-off logic
- No docstrings, comments, or type annotations on code that wasn't changed
- Match existing style in the file being edited
- Vanilla JS: no framework unless complexity demands it (then React via CDN)
- Python: readable, no f-string over-engineering, no ORM

## Responsive design

All UIs must work on these three devices:
- iPhone 17: ~393px logical width
- iPad mini 7: ~744px logical width
- MacBook 13": ~1440px logical width

Breakpoints: mobile-first base, 600px (tablet), 900px (desktop).
See `docs/responsive-design.md` for patterns (safe areas, bottom nav, sidebar nav).

## OneDrive conventions

- Store app data in a subfolder: `/me/drive/root:/{AppName}/filename.json:/content`
- Debounce saves (1500ms) to avoid excessive writes
- Handle 404 gracefully (first run, no file yet)
- See `docs/onedrive-storage.md` for read/write patterns

## Project conventions

- PWA projects: single `index.html` + `manifest.json` + `service-worker.js` + icons
- GitHub Pages: deploy from main branch root, subpath `/project-name/`
- Service worker: network-first for HTML, cache-first for assets, versioned cache name
- Secrets: API keys stored in OneDrive settings.json (PWAs) or `.env` (local tools)
- Git commits signed with: `Co-Authored-By: Claude <model> <noreply@anthropic.com>`
- Every app shows "Last updated: MM/DD/YYYY HH:MM AM/PM" at the bottom of the main view — see `docs/last-updated-stamp.md`

## Preferences

- Short, direct responses — no trailing summaries
- Don't add features, refactoring, or "improvements" beyond what was asked
- Prefer editing existing files over creating new ones
- When starting a new project, read `docs/decision-tree.md` to pick the right pattern
- Reference snippets in `snippets/` as canonical implementations — adapt, don't reinvent

## Key docs (read on-demand, not every session)

- `docs/azure-app-registration.md` — setup steps, shared vs. separate decision
- `docs/msal-auth-patterns.md` — browser and Python auth flows
- `docs/onedrive-storage.md` — JSON-as-database pattern
- `docs/claude-api-integration.md` — browser-direct vs Python SDK
- `docs/pwa-deployment.md` — GitHub Pages, service worker, manifest checklist
- `docs/responsive-design.md` — breakpoints, safe areas, mobile UX
- `docs/secrets-strategy.md` — what goes where
- `docs/decision-tree.md` — choosing the right project pattern
- `docs/devices.md` — exact specs for Ken's devices
- `docs/last-updated-stamp.md` — auto-stamped "Last updated" footer pattern

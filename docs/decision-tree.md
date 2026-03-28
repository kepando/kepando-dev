# Decision Tree

Use this when starting a new project to pick the right pattern.

## Step 1: Where does it run?

**Deployed web app (accessible from any device)**
-> PWA pattern: single-file `index.html`, GitHub Pages, service worker
-> See: `docs/pwa-deployment.md`

**Local tool (runs on Ken's MacBook only)**
-> Python pattern: Flask + SQLite, runs on localhost
-> See: email-assistant as reference

## Step 2: Does it need authentication?

**Yes, needs Microsoft 365 data (OneDrive, email, calendar)**
-> MSAL auth required
-> See: `docs/msal-auth-patterns.md`
-> Decide shared vs. separate Azure registration: `docs/azure-app-registration.md`

**No auth needed**
-> Skip MSAL entirely. Static site with localStorage for persistence.

## Step 3: Does it need data persistence?

**Yes, synced across devices**
-> OneDrive JSON files via Microsoft Graph
-> See: `docs/onedrive-storage.md`

**Yes, local only**
-> SQLite (Python) or localStorage (browser)

**No persistence**
-> In-memory state only

## Step 4: Does it need AI?

**Yes, Claude for analysis/generation**
-> Browser-direct for PWAs, Python SDK for local tools
-> See: `docs/claude-api-integration.md`
-> Choose model based on volume: Haiku for batch, Sonnet for general, Opus for complex

**No AI needed**
-> Skip Anthropic integration entirely

## Step 5: UI framework?

**Simple UI (< 5 views, straightforward state)**
-> Vanilla JS (no framework)
-> Examples: JobScout

**Complex UI (many views, nested state, real-time updates)**
-> React 18 via CDN (no build step)
-> Examples: ForgeTrack

**No UI (CLI/script)**
-> Python with terminal output
-> Optional: Flask dashboard if you want a web view later

## Quick reference

| Project type | Auth | Storage | AI | UI | Example |
|---|---|---|---|---|---|
| PWA data tracker | MSAL (shared) | OneDrive | Optional | Vanilla JS | JobScout |
| PWA fitness/complex | MSAL (shared) | OneDrive | No | React CDN | ForgeTrack |
| Email/M365 tool | MSAL (separate) | SQLite | Claude SDK | Flask + HTML | email-assistant |
| Simple static tool | None | localStorage | Optional | Vanilla JS | — |

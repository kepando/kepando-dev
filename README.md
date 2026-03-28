# kepando-dev

Shared development framework for Ken's personal apps. This repo provides CLAUDE.md context, documentation, code snippets, and project templates that accelerate development with Claude Code.

## How to use

1. Open Claude Code from this directory: `cd ~/Projects/kepando-dev && claude`
2. Claude reads `CLAUDE.md` automatically and knows your tech stack, conventions, and patterns
3. Start a new project: `/init-project my-app-name`
4. Or work on an existing project — Claude can reference docs here as needed

## What's inside

```
kepando-dev/
  CLAUDE.md                    <- Claude reads this on every session
  docs/
    azure-app-registration.md  <- Azure setup steps, shared vs. separate
    msal-auth-patterns.md      <- Browser + Python auth flows
    onedrive-storage.md        <- JSON-as-database via Graph API
    claude-api-integration.md  <- Browser-direct + Python SDK patterns
    pwa-deployment.md          <- GitHub Pages, service worker, manifest
    responsive-design.md       <- Breakpoints for MacBook/iPad/iPhone
    secrets-strategy.md        <- What goes in .env vs OneDrive vs code
    decision-tree.md           <- Choosing the right pattern for a new project
    devices.md                 <- Exact specs for Ken's devices
  snippets/
    msal-browser-auth.js       <- Copy-paste MSAL auth for PWAs
    msal-python-auth.py        <- Copy-paste MSAL auth for Python
    onedrive-readwrite.js      <- OneDrive read/write/debounce
    claude-api-browser.js      <- Claude API from browser
    service-worker.js          <- PWA service worker template
    manifest.template.json     <- PWA manifest template
    responsive-shell.html      <- Responsive HTML/CSS starter
    gitignore.template         <- Standard .gitignore
  templates/
    pwa-project-claude.md      <- CLAUDE.md template for new PWAs
    python-project-claude.md   <- CLAUDE.md template for new Python tools
  .claude/
    commands/
      init-project.md          <- /init-project slash command
```

## Tech stack

All apps share a common foundation:
- **Auth**: Azure App Registration + MSAL (personal Microsoft accounts)
- **Storage**: OneDrive JSON files (PWAs) or SQLite (local tools)
- **AI**: Anthropic Claude API
- **Hosting**: GitHub Pages as PWA (or localhost for local tools)
- **UI**: Responsive, mobile-first, works on iPhone/iPad/MacBook

## Existing projects

| Project | Type | Repo |
|---|---|---|
| email-assistant | Python/Flask local tool | kepando/email-assistant |
| forgetrack | PWA (React via CDN) | kepando/forgetrack |
| job-scout | PWA (vanilla JS) | kepando/job-scout |

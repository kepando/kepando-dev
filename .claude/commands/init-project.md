Create a new project called "$ARGUMENTS" using the kepando-dev framework.

Follow these steps:

1. Read `docs/decision-tree.md` and ask the user:
   - What does this app do? (one sentence)
   - Is it a deployed PWA or a local tool?
   - Does it need Microsoft auth (OneDrive, email, calendar)?
   - Does it need Claude AI features?
   - Any additional integrations?

2. Based on answers, create the project directory at `~/Projects/$ARGUMENTS/` with the appropriate files:

   **For a PWA project:**
   - Copy and customize `snippets/responsive-shell.html` as `index.html`
   - Copy and customize `snippets/service-worker.js`
   - Copy and customize `snippets/manifest.template.json` as `manifest.json`
   - Copy `snippets/gitignore.template` as `.gitignore`
   - If auth needed: integrate `snippets/msal-browser-auth.js` into index.html
   - If OneDrive needed: integrate `snippets/onedrive-readwrite.js` into index.html
   - If Claude AI needed: integrate `snippets/claude-api-browser.js` into index.html
   - Generate `CLAUDE.md` from `templates/pwa-project-claude.md`

   **For a Python project:**
   - Create `src/` directory with a starter main file
   - Copy `snippets/gitignore.template` as `.gitignore`
   - Create `.env.example` with required variables
   - If auth needed: adapt `snippets/msal-python-auth.py` into `src/auth.py`
   - Generate `CLAUDE.md` from `templates/python-project-claude.md`

3. Initialize a git repo: `git init`

4. Replace all placeholder values (APP_NAME, PROJECT_NAME, etc.) with actual values.

5. Tell the user what was created and what manual steps remain:
   - Azure app registration (if auth needed) — link to `docs/azure-app-registration.md`
   - GitHub repo creation and Pages setup (if PWA)
   - PWA icons (if PWA)
   - `.env` configuration (if Python)

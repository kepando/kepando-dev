# CLAUDE.md — PROJECT_NAME

Standing context for this project. For shared patterns, see `~/Projects/kepando-dev/docs/`.

## Project overview

PROJECT_DESCRIPTION

Key files:
- `src/` — application source code
- `.env` — secrets (never commit)
- `data/` — runtime data (gitignored)

## Permissions

These actions are pre-approved:
- Read any file in this project
- Edit source files in `src/`, `prompts/`, `templates/`, `static/`
- Run Python scripts within `.venv`
- Run `pip install` within `.venv`
- Run `git add`, `git commit`, `git push` for normal commits

## Preferences

- Keep responses short and direct — no trailing summaries
- Don't add docstrings, comments, or type annotations to code that wasn't changed
- Don't introduce abstractions or helpers for one-off things
- Prefer editing existing files over creating new ones
- Match existing Python style (readable, no f-string over-engineering, no ORM)
- Sign git commits with: `Co-Authored-By: Claude <model> <noreply@anthropic.com>`

## Environment

- Python 3.9, venv at `.venv/`
- Flask for web dashboard (if applicable)
- SQLite for data persistence (no ORM, direct sqlite3)
- MSAL for Microsoft OAuth2 (device-code flow, token cached in `.token_cache.json`)
- Anthropic SDK for Claude API
- `.env` holds secrets: `ANTHROPIC_API_KEY`, `AZURE_CLIENT_ID`, plus app-specific vars

## Shared framework reference

For implementation patterns, read the relevant doc from `~/Projects/kepando-dev/docs/`:
- Auth: `msal-auth-patterns.md`
- Storage: `onedrive-storage.md`
- AI: `claude-api-integration.md`
- Secrets: `secrets-strategy.md`

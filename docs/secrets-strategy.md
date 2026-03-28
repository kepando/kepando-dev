# Secrets Strategy

Where different types of secrets live across Ken's apps.

## Decision matrix

| Secret type | PWA (GitHub Pages) | Python (local tool) |
|---|---|---|
| Azure Client ID | Hardcoded in `index.html` (public, not a secret) | `.env` file |
| Anthropic API key | OneDrive `settings.json` (user enters in Settings UI) | `.env` file |
| Microsoft OAuth tokens | MSAL manages in localStorage | `.token_cache.json` (local file) |
| Notion tokens | N/A | `.env` file |
| User preferences | OneDrive `settings.json` | `.env` or config file |

## Why Client IDs aren't secrets

Azure SPA Client IDs are **public by design**. They identify the app but don't grant access without user consent. It's safe to hardcode them in client-side code. The auth security comes from the OAuth flow + redirect URI validation.

## PWA pattern: OneDrive settings

API keys and user preferences are stored in OneDrive, not in the browser:
```javascript
// User enters API key in Settings UI -> saved to OneDrive
await writeOD('settings.json', { apiKey: key, userEmail: email });
```

Benefits:
- Syncs across devices automatically
- Not exposed in browser devtools localStorage
- Encrypted at rest by Microsoft
- User controls their own keys

## Python pattern: .env files

```
ANTHROPIC_API_KEY=sk-ant-...
AZURE_CLIENT_ID=your-client-id
OUTLOOK_EMAIL=you@outlook.com
NOTION_TOKEN=secret_...
```

Always:
- Add `.env` to `.gitignore`
- Provide a `.env.example` with placeholder values (no real keys)
- Load with `python-dotenv`: `load_dotenv(Path(__file__).parent.parent / ".env")`

## .gitignore essentials

```
.env
.token_cache.json
data/
.venv/
__pycache__/
*.pyc
.DS_Store
```

## Never commit

- API keys (Anthropic, Notion, etc.)
- OAuth tokens or token caches
- Database files (SQLite .db)
- Personal email addresses in code (use env vars)

# MSAL Auth Patterns

Two patterns used across Ken's apps: browser-based (PWAs) and Python (local tools).

## Browser pattern (PWAs)

Used by: ForgeTrack, JobScout, all future PWAs.

**Library**: `@azure/msal-browser@2.38.3` via CDN
```html
<script src="https://unpkg.com/@azure/msal-browser@2.38.3/lib/msal-browser.min.js"></script>
```

**Key decisions**:
- `loginPopup()` on desktop, `loginRedirect()` on mobile (iOS blocks popups in some contexts)
- `acquireTokenSilent()` first, fallback to popup/redirect on failure
- Cache in `localStorage` with `storeAuthStateInCookie: true` for tab restoration
- Redirect URI: `window.location.origin + window.location.pathname` (works for both local and deployed)

**Mobile detection for auth flow**:
```javascript
if (/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
  await msalInstance.loginRedirect({ scopes: CONFIG.scopes });
} else {
  const result = await msalInstance.loginPopup({ scopes: CONFIG.scopes });
}
```

**Init pattern** (handles redirect return):
```javascript
const redirectResult = await msalInstance.handleRedirectPromise();
if (redirectResult) {
  state.account = redirectResult.account;
} else {
  const accounts = msalInstance.getAllAccounts();
  if (accounts.length) state.account = accounts[0];
}
```

See `snippets/msal-browser-auth.js` for the full canonical implementation.

## Python pattern (local tools)

Used by: email-assistant.

**Library**: `msal` (pip package)

**Key decisions**:
- Device-code flow for first auth (opens browser, user enters code)
- Token cached in `.token_cache.json` (gitignored)
- Silent refresh on subsequent runs — no user interaction needed
- `SerializableTokenCache` for persistence across runs

See `snippets/msal-python-auth.py` for the full canonical implementation.

## Authority

Always use personal account authority:
```
https://login.microsoftonline.com/consumers
```

## Common scopes

| Scope | Use case |
|---|---|
| `User.Read` | Read user profile (name, email) |
| `Files.ReadWrite` | OneDrive file access (most apps need this) |
| `Files.ReadWrite.All` | Broader OneDrive access (ForgeTrack uses this) |
| `Mail.ReadWrite` | Read/write emails (email-assistant) |
| `Mail.Send` | Send emails via Graph (JobScout digests) |
| `Calendars.ReadWrite` | Create/manage calendar events (ForgeTrack) |

## Token refresh

- **Browser**: MSAL handles refresh automatically. If silent fails, catch and re-prompt.
- **Python**: Check `acquire_token_silent()` result. If it returns `None` or no `access_token`, fall back to device-code flow.

## Troubleshooting

- **"AADSTS50011" (reply URL mismatch)**: redirect URI in code doesn't match Azure portal. Check trailing slashes.
- **"interaction_required"**: cached token expired and silent refresh failed. Prompt user to sign in again.
- **iOS PWA popup blocked**: use `loginRedirect()` instead of `loginPopup()` on mobile.

# Azure App Registration

How to create and manage Azure app registrations for Ken's apps.

## When to use the shared registration

Use the **KenApps-Common** registration (scopes: `User.Read`, `Files.ReadWrite`) when:
- The app only needs OneDrive storage and user profile
- Examples: ForgeTrack, JobScout, any new data-tracking PWA

Create a **separate registration** when:
- The app needs `Mail.ReadWrite`, `Mail.Send`, or `Calendars.ReadWrite`
- The app accesses sensitive data beyond file storage
- You want the ability to revoke access for just that app
- Example: email-assistant has its own registration

## Setup steps (Azure portal)

1. Go to [portal.azure.com](https://portal.azure.com), sign in with your personal Microsoft account
2. Navigate to **Azure Active Directory > App Registrations > New Registration**
3. Configure:
   - **Name**: `AppName` (or `KenApps-Common` for shared)
   - **Supported account types**: Personal Microsoft accounts only
   - **Platform**: Single-page application (SPA)
4. **Redirect URIs** (add both):
   - `https://kepando.github.io/app-name/` (production)
   - `http://localhost:5500/` (local dev — adjust port as needed)
5. **API Permissions** — add required scopes:
   - `User.Read` (usually present by default)
   - `Files.ReadWrite` (for OneDrive)
   - Add others only if needed: `Mail.ReadWrite`, `Mail.Send`, `Calendars.ReadWrite`
6. Copy the **Application (client) ID**

## Using the Client ID

**PWA apps**: hardcode in `index.html` config section:
```javascript
const MSAL_CLIENT_ID = 'your-client-id-here';
```

**Python apps**: store in `.env`:
```
AZURE_CLIENT_ID=your-client-id-here
```

## Redirect URI management

When adding a new app to the shared registration, add its redirect URI:
- Production: `https://kepando.github.io/new-app-name/`
- Local dev: `http://localhost:PORT/` (use whatever port you test on)

## Pitfalls

- **Scope accumulation**: shared registration's consent prompt shows ALL scopes across ALL apps. A fitness tracker shouldn't prompt for email access.
- **Single point of failure**: deleting or misconfiguring the shared registration breaks every app using it.
- **Revocation is all-or-nothing**: you can't revoke consent for one app without affecting all apps on the same registration.
- **Redirect URI limits**: Azure allows up to 256 redirect URIs per registration, so this isn't a practical concern for personal use.

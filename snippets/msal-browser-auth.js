// ================================================================
// MSAL BROWSER AUTH — Canonical pattern for Ken's PWAs
// ================================================================
// Requires: <script src="https://unpkg.com/@azure/msal-browser@2.38.3/lib/msal-browser.min.js"></script>
//
// Usage:
//   1. Replace APP_CLIENT_ID with your Azure App Registration Client ID
//   2. Set SCOPES to match your app's needs
//   3. Call initAuth() on page load
//   4. Call getToken() before any Graph API request
// ================================================================

const APP_CLIENT_ID = 'YOUR_CLIENT_ID';
const SCOPES = ['User.Read', 'Files.ReadWrite'];

const msalInstance = new msal.PublicClientApplication({
  auth: {
    clientId: APP_CLIENT_ID,
    authority: 'https://login.microsoftonline.com/consumers',
    redirectUri: window.location.origin + window.location.pathname,
  },
  cache: { cacheLocation: 'localStorage', storeAuthStateInCookie: true },
});

// Call on page load — handles redirect return and restores session
async function initAuth() {
  const initPromise = msalInstance.initialize();
  await initPromise;

  // Handle redirect return (mobile auth flow)
  const redirectResult = await msalInstance.handleRedirectPromise();
  if (redirectResult) return redirectResult.account;

  // Restore existing session
  const accounts = msalInstance.getAllAccounts();
  if (accounts.length) return accounts[0];

  return null; // not signed in
}

async function signIn() {
  // Mobile browsers block popups; use redirect flow instead
  if (/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
    await msalInstance.loginRedirect({ scopes: SCOPES });
    return null; // page reloads — result handled in initAuth()
  }
  const result = await msalInstance.loginPopup({ scopes: SCOPES });
  return result.account;
}

async function signOut(account) {
  try { await msalInstance.logoutPopup({ account }); } catch { /* ignore */ }
}

async function getToken() {
  const accounts = msalInstance.getAllAccounts();
  if (!accounts.length) throw new Error('Not signed in');
  try {
    const r = await msalInstance.acquireTokenSilent({ scopes: SCOPES, account: accounts[0] });
    return r.accessToken;
  } catch {
    // Silent refresh failed — try popup (desktop) or signal re-login needed
    if (/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
      throw Object.assign(new Error('Session expired — please sign in again'), { needsLogin: true });
    }
    const r = await msalInstance.acquireTokenPopup({ scopes: SCOPES, account: accounts[0] });
    return r.accessToken;
  }
}

// ================================================================
// ONEDRIVE READ/WRITE — Canonical pattern for Ken's PWAs
// ================================================================
// Requires: getToken() from msal-browser-auth.js
// Requires: CONFIG.graphBase set to 'https://graph.microsoft.com/v1.0'
//
// Usage:
//   1. Replace APP_NAME with your app's OneDrive folder name
//   2. Call loadFromOneDrive() after auth to load all app data
//   3. Call debouncedSave() on every state change
// ================================================================

const APP_NAME = 'YourAppName'; // OneDrive subfolder: /YourAppName/

// -- Graph API helper --------------------------------------------------

async function graphFetch(endpoint, method = 'GET', body = null) {
  const token = await getToken();
  const opts = {
    method,
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
  };
  if (body !== null) opts.body = JSON.stringify(body);
  const res = await fetch(CONFIG.graphBase + endpoint, opts);
  if (res.status === 404) return null;
  if (res.status === 204) return null;
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error?.message || 'Graph error ' + res.status);
  }
  const ct = res.headers.get('content-type') || '';
  return ct.includes('application/json') ? res.json() : res.text();
}

// -- OneDrive read/write -----------------------------------------------

async function readOD(filename) {
  try {
    const data = await graphFetch(`/me/drive/root:/${APP_NAME}/${filename}:/content`);
    if (!data) return null; // 404 — file doesn't exist yet (first run)
    return typeof data === 'string' ? JSON.parse(data) : data;
  } catch { return null; }
}

async function writeOD(filename, data) {
  const token = await getToken();
  const res = await fetch(
    `${CONFIG.graphBase}/me/drive/root:/${APP_NAME}/${filename}:/content`,
    {
      method: 'PUT',
      headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify(data, null, 2),
    }
  );
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error?.message || 'OneDrive write error ' + res.status);
  }
}

// -- Debounced save (1500ms) -------------------------------------------

let _saveTimer = null;
function debouncedSave(filename, data) {
  clearTimeout(_saveTimer);
  _saveTimer = setTimeout(() => writeOD(filename, data), 1500);
}

// -- Load all app data on auth -----------------------------------------

async function loadFromOneDrive() {
  const [data, settings] = await Promise.all([
    readOD('data.json'),
    readOD('settings.json'),
  ]);
  return { data, settings };
}

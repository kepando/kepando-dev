# OneDrive Storage

Using OneDrive as a JSON database via Microsoft Graph API. No backend needed.

## Folder convention

Each app stores data in its own subfolder in OneDrive root:
```
/me/drive/root:/{AppName}/{filename}.json:/content
```

Examples:
- JobScout: `/me/drive/root:/JobScout/evaluations.json:/content`
- ForgeTrack: `/me/drive/root:/ForgeTrack/data.json:/content`

**Why subfolders**: cleaner than root-level files, easier to find/manage in OneDrive, scales as you add more apps.

## Read pattern

```javascript
async function readOD(filename) {
  const res = await graphFetch(`/me/drive/root:/${APP_NAME}/${filename}:/content`);
  if (!res || res.status === 404) return null;  // first run — no file yet
  return typeof res === 'string' ? JSON.parse(res) : res;
}
```

- Returns `null` on 404 (graceful first-run handling)
- Caller decides on defaults when null is returned

## Write pattern

```javascript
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
  if (!res.ok) throw new Error('OneDrive write error ' + res.status);
}
```

- PUT creates the file if it doesn't exist, overwrites if it does
- `JSON.stringify(data, null, 2)` for readable files in OneDrive (useful for debugging)
- OneDrive auto-creates parent folders

## Debounced saves

Avoid excessive writes by debouncing (1500ms default):

```javascript
let saveTimer = null;
function debouncedSave(data) {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => writeOD('data.json', data), 1500);
}
```

Call `debouncedSave()` on every state change. Saves batch naturally.

## Conflict resolution

Current pattern is **last-write-wins** (OneDrive PUT overwrites). This is fine for single-user personal apps. If you ever need multi-device real-time sync, you'd need to implement merge logic or use OneDrive's built-in versioning.

## Settings storage

Store user settings (API keys, preferences) in a separate file:
```
/{AppName}/settings.json
```

Load settings on auth, before loading app data:
```javascript
const [data, settings] = await Promise.all([
  readOD('data.json'),
  readOD('settings.json'),
]);
```

## Data schema tips

- Use a single JSON object per file (not an array at root level — harder to extend)
- Include a `version` field for future schema migrations
- Store dates as ISO 8601 strings (`YYYY-MM-DD` for dates, full ISO for timestamps)
- Keep individual files under ~4MB (OneDrive simple upload limit)

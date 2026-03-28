# PWA Deployment

Deploying single-file apps to GitHub Pages as Progressive Web Apps.

## File structure

Every PWA project needs:
```
project-name/
  index.html           <- entire app (HTML + CSS + JS)
  manifest.json        <- PWA metadata
  service-worker.js    <- offline support + caching
  icon-192.png         <- home screen icon (192x192)
  icon-512.png         <- splash screen icon (512x512)
  README.md            <- setup docs
```

Optional: `icon.svg` (scalable icon, avoids needing multiple PNGs).

## GitHub Pages setup

1. Push to a GitHub repo named `project-name`
2. Go to **Settings > Pages > Source: Deploy from branch > main / root**
3. App available at `https://kepando.github.io/project-name/`

## manifest.json template

```json
{
  "name": "AppName",
  "short_name": "AppName",
  "description": "One-line description",
  "start_url": ".",
  "display": "standalone",
  "orientation": "any",
  "theme_color": "#primary-color",
  "background_color": "#bg-color",
  "icons": [
    {
      "src": "icon-192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "icon-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any maskable"
    }
  ]
}
```

**Note on start_url**: use `"."` for root-deployed repos. Use `"/project-name/"` if serving from a subpath and you want explicit control.

## Service worker

See `snippets/service-worker.js` for the canonical template. Key decisions:

- **Network-first for HTML**: ensures users get fresh code on reload (critical for single-file apps where `index.html` IS the app)
- **Cache-first for other assets**: icons, manifest, fonts load fast from cache
- **Versioned cache name**: bump `appname-vN` on each deploy to bust stale caches
- **Skip waiting + claim clients**: new service worker activates immediately
- **Old cache cleanup**: delete caches that don't match current version on activate
- **Update notification**: post `SW_UPDATED` message to clients so UI can show "update available"

## HTML head essentials

```html
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="theme-color" content="#primary-color">
<link rel="manifest" href="manifest.json">
<link rel="apple-touch-icon" href="icon-192.png">
```

`viewport-fit=cover` is required for safe area insets on iPhones with notch/Dynamic Island.

## Service worker registration

At the bottom of the `<script>` in `index.html`:
```javascript
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js');
  navigator.serviceWorker.addEventListener('message', e => {
    if (e.data === 'SW_UPDATED') {
      // optionally show "App updated — refresh" toast
    }
  });
}
```

## CDN dependencies

Pin versions for stability:
```html
<!-- MSAL (auth) -->
<script src="https://unpkg.com/@azure/msal-browser@2.38.3/lib/msal-browser.min.js"></script>

<!-- Only if using React -->
<script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
<script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
<script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
```

## Checklist before deploying

- [ ] `manifest.json` has correct name, colors, icons
- [ ] Icons exist (192px and 512px PNGs, or SVG)
- [ ] Service worker cache name is bumped if updating
- [ ] Service worker caches correct asset paths
- [ ] Redirect URI added to Azure App Registration
- [ ] Tested on iPhone (safe areas, bottom nav) and iPad (responsive layout)

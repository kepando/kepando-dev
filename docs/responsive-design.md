# Responsive Design

Patterns for building UIs that work on Ken's three devices: iPhone 17, iPad mini 7, MacBook 13".

## Breakpoints

```css
/* Mobile-first base: iPhone 17 (~393px) */
/* Everything below 600px gets the base styles */

/* Tablet: iPad mini 7 (~744px) */
@media (min-width: 600px) { ... }

/* Desktop: MacBook 13" (~1440px) */
@media (min-width: 900px) { ... }
```

## Layout patterns

### Mobile (base)
- Single column, full width
- Bottom navigation bar (fixed, 64px height)
- Fixed header (56px height)
- Content area scrolls between header and bottom nav
- Max content width: 430px centered (prevents stretching on wider phones)

### Tablet (600px+)
- Same bottom nav, wider content area
- Increased padding (16px -> 24px)
- Cards can go 2-up in a grid where it makes sense

### Desktop (900px+)
- Bottom nav converts to left sidebar (230px wide)
- Content area fills remaining width
- Header spans content area only (not sidebar)
- Consider 2-column layouts for detail views

## Safe area insets (critical for iPhone)

```css
/* Header */
padding-top: env(safe-area-inset-top);

/* Bottom nav */
padding-bottom: env(safe-area-inset-bottom);

/* Side padding on notched devices */
padding-left: env(safe-area-inset-left);
padding-right: env(safe-area-inset-right);
```

Requires `viewport-fit=cover` in the meta viewport tag.

## Bottom navigation bar

```css
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 64px;
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding-bottom: env(safe-area-inset-bottom);
  background: var(--surface);
  border-top: 1px solid var(--border);
  z-index: 100;
}

/* Convert to sidebar on desktop */
@media (min-width: 900px) {
  .bottom-nav {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    right: auto;
    width: 230px;
    height: 100vh;
    flex-direction: column;
    justify-content: flex-start;
    padding-top: 24px;
    border-top: none;
    border-right: 1px solid var(--border);
  }
  .main-content {
    margin-left: 230px;
  }
}
```

## Mobile UX patterns

### Pull-to-refresh
```javascript
let startY = 0;
const THRESHOLD = 80;

container.addEventListener('touchstart', e => {
  if (container.scrollTop === 0) startY = e.touches[0].clientY;
});

container.addEventListener('touchend', e => {
  const diff = e.changedTouches[0].clientY - startY;
  if (diff > THRESHOLD && container.scrollTop === 0) {
    refreshData();
  }
  startY = 0;
});
```

### Touch-friendly targets
```css
button, .tap-target {
  min-height: 44px;
  min-width: 44px;
}
```

### Disable tap highlight
```css
* { -webkit-tap-highlight-color: transparent; }
```

### iOS momentum scrolling
```css
.scroll-container {
  -webkit-overflow-scrolling: touch;
  overflow-y: auto;
}
```

## Typography

Use system fonts for fast loading:
```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
```

For branded apps, load from Google Fonts:
```html
<link href="https://fonts.googleapis.com/css2?family=FontName:wght@400;600;700&display=swap" rel="stylesheet">
```

## CSS variables for theming

```css
:root {
  --bg: #f1f5f9;
  --surface: #ffffff;
  --primary: #10b981;
  --text: #1e293b;
  --text-muted: #64748b;
  --border: #e2e8f0;
}
```

Dark theme: define a separate set and toggle via class or `prefers-color-scheme`.

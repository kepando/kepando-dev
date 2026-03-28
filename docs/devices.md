# Ken's Devices

Exact specs for testing responsive design. All apps must work on all three.

## iPhone 17

- Logical resolution: ~393 x 852 pts
- Physical: ~1179 x 2556 px (3x)
- Safe area insets: top ~59pt (Dynamic Island), bottom ~34pt (home indicator)
- Browser: Safari (mobile)
- PWA: standalone mode, no address bar
- Notes: test pull-to-refresh, bottom nav clearance, keyboard pushes content up

## iPad mini 7

- Logical resolution: ~744 x 1133 pts
- Physical: 1488 x 2266 px (2x)
- Screen size: 8.3"
- Safe area: minimal (no notch, no home indicator in landscape with gestures)
- Browser: Safari (iPadOS)
- PWA: standalone mode
- Notes: test both portrait and landscape, consider split-view compatibility, this is the "in-between" device where layouts must not be too narrow or too wide

## MacBook Air 13" (M-series)

- Logical resolution: ~1440 x 900 pts (default scaled)
- Physical: 2560 x 1664 px
- Notch: yes (camera), but doesn't affect web content
- Browser: Safari, Chrome
- Notes: test sidebar nav at 900px+ breakpoint, hover states, keyboard shortcuts

## Testing checklist

- [ ] iPhone: bottom nav clears home indicator (safe-area-inset-bottom)
- [ ] iPhone: header clears Dynamic Island (safe-area-inset-top)
- [ ] iPhone: pull-to-refresh works
- [ ] iPhone: tap targets are 44px minimum
- [ ] iPad: layout isn't too narrow (uses tablet breakpoint)
- [ ] iPad: landscape orientation works
- [ ] MacBook: sidebar nav appears at 900px+
- [ ] MacBook: content doesn't stretch to full width (max-width set)
- [ ] All: text is readable, no horizontal scroll, no cut-off elements

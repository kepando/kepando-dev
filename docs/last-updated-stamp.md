# Last Updated Stamp

Every app should show "Last Updated: MM/DD/YYYY HH:MM AM/PM" at the bottom of the main page, reflecting the last git commit time.

## Implementation

### In the app code

Add a constant near the top of the script:
```javascript
const LAST_UPDATED = '__LAST_UPDATED__';
```

Render it at the bottom of the main view:
```html
<div style="text-align:center; font-size:11px; color:var(--text-muted); padding:12px 0 4px;">
  Last updated: <span id="last-updated"></span>
</div>
```

```javascript
document.getElementById('last-updated').textContent = LAST_UPDATED;
```

For React (JSX):
```jsx
<div style={{textAlign:"center",fontSize:9,color:"#333",paddingBottom:2,letterSpacing:1}}>
  Last updated: {LAST_UPDATED}
</div>
```

### Automatic stamping via Claude Code hook

Add a **pre-commit hook** in `.claude/settings.local.json` that stamps the current date/time into the constant before each commit:

```json
{
  "hooks": {
    "PreCommit": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "STAMP=$(date +'%m/%d/%Y %I:%M %p %Z') && sed -i '' \"s|LAST_UPDATED = \\\".*\\\"|LAST_UPDATED = \\\"${STAMP}\\\"|\" index.html && git add index.html"
          }
        ]
      }
    ]
  }
}
```

This ensures the timestamp is always accurate without manual updates.

### For Python/Flask projects

Same concept, but stamp a variable in the template or a config file:
```python
LAST_UPDATED = '__LAST_UPDATED__'
```

The sed command in the hook adjusts to target the Python file instead.

## Placement

- PWAs: bottom of the main view, above the bottom nav padding
- Flask dashboards: footer of `index.html` template
- Always use muted/small text so it doesn't distract from the UI

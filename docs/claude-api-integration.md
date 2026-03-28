# Claude API Integration

Two patterns: browser-direct (PWAs) and Python SDK (local tools).

## Browser-direct pattern (PWAs)

Used by: JobScout. Use this for any PWA that needs Claude.

```javascript
async function callClaude(system, user, maxTokens = 2000) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': state.settings.apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6',
      max_tokens: maxTokens,
      system,
      messages: [{ role: 'user', content: user }],
    }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error?.message || 'Claude API error ' + res.status);
  }
  const data = await res.json();
  return data.content[0].text;
}
```

**Key points**:
- `anthropic-dangerous-direct-browser-access: true` is required for CORS from browser
- API key stored in OneDrive `settings.json`, not in code or localStorage
- User enters their API key in the app's Settings view on first use

## Python SDK pattern (local tools)

Used by: email-assistant.

```python
import anthropic

client = anthropic.Anthropic()  # reads ANTHROPIC_API_KEY from env

response = client.messages.create(
    model="claude-haiku-4-5-20251001",
    max_tokens=4096,
    system=system_prompt,
    messages=[{"role": "user", "content": user_message}],
)
result = response.content[0].text
```

**Key points**:
- API key in `.env` file, loaded via `python-dotenv`
- SDK handles auth, retries, error formatting
- Use `anthropic.Anthropic()` (reads `ANTHROPIC_API_KEY` env var automatically)

## Model selection

| Model | Use case | Cost |
|---|---|---|
| `claude-sonnet-4-6` | General-purpose, good balance of quality and speed | Medium |
| `claude-haiku-4-5-20251001` | High-volume batch processing, cost-sensitive | Low |
| `claude-opus-4-6` | Complex reasoning, when quality matters most | High |

**Default to Sonnet** for most apps. Use Haiku when processing many items (email-assistant processes 50+ emails per run). Use Opus only when explicitly needed.

## JSON response parsing

Claude sometimes wraps JSON in markdown fences. Strip them:

```javascript
function parseClaudeJSON(text) {
  const cleaned = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```\s*$/, '');
  return JSON.parse(cleaned);
}
```

## Token budget management

For batch processing (multiple items per request):
- Estimate ~3000 tokens per batch
- Truncate item bodies (400 chars for emails, adjust per domain)
- Split into multiple requests if batch exceeds budget

## System prompt patterns

- Keep system prompts in separate files (`prompts/` directory) for easy iteration
- Include output format instructions (JSON schema, field definitions)
- Add few-shot examples from user feedback when available
- Be specific about constraints: max word counts, required fields, tone

See `snippets/claude-api-browser.js` for the full browser pattern.

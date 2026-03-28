// ================================================================
// CLAUDE API — Browser-direct pattern for Ken's PWAs
// ================================================================
// Requires: API key stored in OneDrive settings.json
//
// Usage:
//   1. User enters API key in Settings UI, saved to OneDrive
//   2. Call callClaude(system, user) for AI features
//   3. Use parseClaudeJSON() when expecting structured JSON responses
// ================================================================

const CLAUDE_API = 'https://api.anthropic.com/v1/messages';
const CLAUDE_MODEL = 'claude-sonnet-4-6';

async function callClaude(system, user, maxTokens = 2000) {
  if (!state.settings.apiKey) throw new Error('No Anthropic API key set. Add it in Settings.');

  const res = await fetch(CLAUDE_API, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': state.settings.apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: CLAUDE_MODEL,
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

// Claude sometimes wraps JSON in markdown fences — strip them
function parseClaudeJSON(text) {
  const cleaned = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```\s*$/, '');
  return JSON.parse(cleaned);
}

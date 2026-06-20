const BASE_URL = '';  // Proxied via Vite dev server to localhost:3001

async function apiFetch(path, body) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Network error' }));
    throw new Error(err.error || `HTTP ${res.status}`);
  }
  return res.json();
}

export const api = {
  chat: (messages, mode = 'chat') =>
    apiFetch('/api/chat', { messages, mode }),

  healthStory: (healthData) =>
    apiFetch('/api/health-story', { healthData }),

  weeklyInsight: (last7Days) =>
    apiFetch('/api/weekly-insight', { last7Days }),

  mythCheck: (text) =>
    apiFetch('/api/myth-check', { text }),
};

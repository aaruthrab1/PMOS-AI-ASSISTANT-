const BASE_URL = '';
const REQUEST_TIMEOUT_MS = 90000;

const GENERIC_ERROR = 'Something went wrong. Please try again later.';

export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

function userFacingMessage() {
  return GENERIC_ERROR;
}

async function apiFetch(path, body, { method = 'POST' } = {}) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: method === 'GET' ? undefined : JSON.stringify(body ?? {}),
      signal: controller.signal,
    });

    let data = {};
    try {
      data = await res.json();
    } catch {
      data = {};
    }

    if (!res.ok) {
      throw new ApiError(userFacingMessage(), res.status);
    }

    return data;
  } catch (err) {
    if (err instanceof ApiError) throw err;
    throw new ApiError(userFacingMessage(), err.name === 'AbortError' ? 408 : 0);
  } finally {
    clearTimeout(timeoutId);
  }
}

export const api = {
  getStatus: () => apiFetch('/api/status', null, { method: 'GET' }),

  chat: (messages, mode = 'chat', language = 'en') =>
    apiFetch('/api/chat', { messages, mode, language }),

  healthStory: (healthData, language = 'en') =>
    apiFetch('/api/health-story', { healthData, language }),

  weeklyInsight: (last7Days, language = 'en') =>
    apiFetch('/api/weekly-insight', { last7Days, language }),

  mythCheck: (text, language = 'en') =>
    apiFetch('/api/myth-check', { text, language }),
};

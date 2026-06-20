import { useState, useEffect, useCallback } from 'react';
import { api } from '../api/client.js';

export function useAiStatus(pollMs = 0) {
  const [status, setStatus] = useState({
    loading: true,
    ok: false,
    configured: false,
    reachable: false,
    message: '',
    model: null,
  });

  const refresh = useCallback(async () => {
    try {
      const data = await api.getStatus();
      setStatus({
        loading: false,
        ok: true,
        configured: !!data.configured,
        reachable: true,
        message: data.message || '',
        model: data.model || null,
      });
    } catch (err) {
      setStatus({
        loading: false,
        ok: false,
        configured: false,
        reachable: false,
        message: err.message || 'Backend unreachable',
        model: null,
      });
    }
  }, []);

  useEffect(() => {
    refresh();
    if (!pollMs) return undefined;
    const id = setInterval(refresh, pollMs);
    return () => clearInterval(id);
  }, [refresh, pollMs]);

  return { ...status, refresh };
}

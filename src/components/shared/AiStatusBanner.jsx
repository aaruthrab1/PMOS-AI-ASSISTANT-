import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { useAiStatus } from '../../hooks/useAiStatus.js';

export default function AiStatusBanner() {
  const { loading, configured, reachable, message, refresh } = useAiStatus();

  if (loading || (reachable && configured)) return null;

  const text = !reachable
    ? 'Backend offline — run npm run dev to start the API server on port 3001.'
    : message || 'AI not configured — add ANTHROPIC_API_KEY to .env and restart.';

  return (
    <div className="ai-status-banner" role="alert">
      <AlertTriangle size={16} />
      <span className="ai-status-banner-text">{text}</span>
      <button type="button" className="ai-status-banner-retry" onClick={refresh} aria-label="Retry connection">
        <RefreshCw size={14} />
      </button>
    </div>
  );
}

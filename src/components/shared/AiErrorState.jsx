import React from 'react';
import { RefreshCw } from 'lucide-react';

/**
 * Shared inline error + retry UI for AI API failures.
 */
export default function AiErrorState({ message, onRetry, retryLabel = 'Try again', className = '' }) {
  if (!message) return null;

  return (
    <div className={`ai-error-state ${className}`} role="alert">
      <p className="ai-error-state-message">{message}</p>
      {onRetry && (
        <button type="button" className="ai-error-state-retry" onClick={onRetry}>
          <RefreshCw size={14} />
          {retryLabel}
        </button>
      )}
    </div>
  );
}

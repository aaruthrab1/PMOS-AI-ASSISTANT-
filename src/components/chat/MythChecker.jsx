import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import { api } from '../../api/client.js';
import AiErrorState from '../shared/AiErrorState.jsx';

const SECTION_KEYS = {
  isAccurate: 'mythChecker.isAccurate',
  evidence: 'mythChecker.evidence',
  risks: 'mythChecker.risks',
  recommendation: 'mythChecker.recommendation',
};

export default function MythChecker({ onClose }) {
  const { t, i18n } = useTranslation();
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const check = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setError('');
    try {
      const data = await api.mythCheck(text, i18n.language);
      setResult(data);
    } catch (err) {
      setError(err.message || t('mythChecker.error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center" style={{ background: 'rgba(0,0,0,0.5)' }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="w-full max-w-[480px] animate-slide-up card" style={{ borderRadius: '20px 20px 0 0', maxHeight: '85vh', overflowY: 'auto' }}>
        <div className="flex justify-between items-center mb-4">
          <h2 style={{ margin: 0 }}>{t('mythChecker.title')}</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }} aria-label={t('common.close')}><X size={20} /></button>
        </div>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{t('mythChecker.subtitle')}</p>
        <textarea className="input-field" rows={4} value={text} onChange={e => setText(e.target.value)} placeholder={t('mythChecker.placeholder')} />
        {error && (
          <AiErrorState
            message={error}
            onRetry={check}
            retryLabel={t('mythChecker.retry')}
          />
        )}
        <button className="btn-primary w-full mt-3" onClick={check} disabled={loading}>
          {loading ? t('mythChecker.checking') : t('mythChecker.factCheck')}
        </button>

        {result && (
          <div className="mt-4 card" style={{ background: result.accurate ? 'var(--notice-success-bg)' : 'var(--notice-error-bg)', color: result.accurate ? 'var(--notice-success-text)' : 'var(--notice-error-text)' }}>
            <div style={{ fontSize: '18px', marginBottom: '12px' }}>{result.accurate ? t('mythChecker.accurate') : t('mythChecker.caution')}</div>
            {['isAccurate', 'evidence', 'risks', 'recommendation'].map(key => result.sections?.[key] && (
              <div key={key} className="mb-3">
                <div style={{ fontSize: '13px', fontWeight: '500', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: 4 }}>
                  {t(SECTION_KEYS[key])}
                </div>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', margin: 0 }}>{result.sections[key]}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

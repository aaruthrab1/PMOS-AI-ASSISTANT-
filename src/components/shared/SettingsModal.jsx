import React, { useState } from 'react';
import { X, User, Globe, Languages, Trash2 } from 'lucide-react';
import { useGlobal } from '../../context/GlobalContext.jsx';
import { lsSet } from '../../hooks/useLocalStorage.js';

const REGIONS = [
  { value: 'north', label: 'North India' },
  { value: 'south', label: 'South India' },
  { value: 'east',  label: 'East India'  },
  { value: 'west',  label: 'West India'  },
];

export default function SettingsModal({ onClose }) {
  const {
    userName, setUserName,
    userRegion, setUserRegion,
    simpleLanguage, setSimpleLanguage,
    setQuizResult, setPeriodLogs, setSleepLogs,
    setWeightLogs, setMoodLogs, setMetabolicLogs,
    setAndrogenLogs, setJourneySteps, setChatHistory,
    setMythScores,
  } = useGlobal();

  const [nameInput, setNameInput] = useState(userName);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleSaveName = () => {
    setUserName(nameInput.trim());
  };

  const handleResetAll = () => {
    setQuizResult(null);
    setPeriodLogs([]);
    setSleepLogs([]);
    setWeightLogs([]);
    setMoodLogs([]);
    setMetabolicLogs([]);
    setAndrogenLogs([]);
    setJourneySteps([]);
    setChatHistory([]);
    setMythScores({ attempts: [], lastScore: null });
    setShowResetConfirm(false);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center"
      style={{ background: 'rgba(0,0,0,0.5)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="w-full max-w-[480px] animate-slide-up"
        style={{
          background: 'var(--bg-base)',
          borderRadius: '20px 20px 0 0',
          padding: '24px 20px 40px',
          maxHeight: '85vh',
          overflowY: 'auto',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 style={{ color: 'var(--text-primary)', margin: 0 }}>Settings</h2>
          <button
            onClick={onClose}
            style={{ background: 'var(--bg-elevated)', border: 'none', borderRadius: '8px', padding: '8px', cursor: 'pointer', color: 'var(--text-secondary)' }}
            aria-label="Close settings"
          >
            <X size={18} />
          </button>
        </div>

        {/* Name */}
        <section className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <User size={16} style={{ color: 'var(--violet-500)' }} />
            <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Your Name</span>
          </div>
          <div className="flex gap-2">
            <input
              id="settings-name-input"
              type="text"
              className="input-field flex-1"
              value={nameInput}
              onChange={e => setNameInput(e.target.value)}
              placeholder="Enter your name (optional)"
              onKeyDown={e => e.key === 'Enter' && handleSaveName()}
            />
            <button className="btn-primary" onClick={handleSaveName} style={{ padding: '12px 16px', flexShrink: 0 }}>Save</button>
          </div>
        </section>

        {/* Region */}
        <section className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Globe size={16} style={{ color: 'var(--violet-500)' }} />
            <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Your Region</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {REGIONS.map(r => (
              <button
                key={r.value}
                id={`region-${r.value}`}
                onClick={() => setUserRegion(r.value)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '20px',
                  border: `1.5px solid ${userRegion === r.value ? 'var(--violet-500)' : 'var(--border)'}`,
                  background: userRegion === r.value ? 'var(--violet-100)' : 'var(--bg-surface)',
                  color: userRegion === r.value ? 'var(--violet-500)' : 'var(--text-secondary)',
                  fontSize: '14px',
                  fontWeight: userRegion === r.value ? '500' : '400',
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                }}
              >
                {r.label}
              </button>
            ))}
          </div>
        </section>

        {/* Simple Language */}
        <section className="mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Languages size={16} style={{ color: 'var(--violet-500)' }} />
              <div>
                <div style={{ fontWeight: '500', color: 'var(--text-primary)', fontSize: '15px' }}>Simple language mode</div>
                <div style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>Replace medical terms with plain language</div>
              </div>
            </div>
            <button
              id="simple-language-toggle"
              onClick={() => setSimpleLanguage(!simpleLanguage)}
              style={{
                width: '48px',
                height: '26px',
                borderRadius: '13px',
                background: simpleLanguage ? 'var(--violet-500)' : 'var(--border-strong)',
                border: 'none',
                cursor: 'pointer',
                position: 'relative',
                transition: 'background 0.2s',
                flexShrink: 0,
              }}
              aria-label="Toggle simple language mode"
              role="switch"
              aria-checked={simpleLanguage}
            >
              <span style={{
                position: 'absolute',
                top: '3px',
                left: simpleLanguage ? '25px' : '3px',
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                background: 'white',
                transition: 'left 0.2s',
                boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
              }} />
            </button>
          </div>
        </section>

        {/* Divider */}
        <div style={{ borderTop: '0.5px solid var(--border)', margin: '8px 0 20px' }} />

        {/* Reset Data */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <Trash2 size={16} style={{ color: 'var(--danger)' }} />
            <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Data</span>
          </div>
          {!showResetConfirm ? (
            <button
              id="reset-data-btn"
              onClick={() => setShowResetConfirm(true)}
              style={{
                background: 'transparent',
                border: '1.5px solid var(--danger)',
                color: 'var(--danger)',
                borderRadius: '10px',
                padding: '12px 20px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <Trash2 size={16} /> Reset all health data
            </button>
          ) : (
            <div className="card" style={{ borderColor: 'var(--danger)22' }}>
              <p style={{ color: 'var(--text-primary)', fontWeight: '500', marginBottom: '12px' }}>
                This will clear all your logs and quiz results. This cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  id="confirm-reset-btn"
                  onClick={handleResetAll}
                  className="btn-danger"
                  style={{ flex: 1, padding: '10px' }}
                >
                  Yes, reset everything
                </button>
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="btn-ghost"
                  style={{ flex: 1, padding: '10px' }}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </section>

        {/* App info */}
        <div className="mt-8 text-center">
          <p style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>
            PMOS Companion v1.0 · All data stored locally on your device
          </p>
          <p style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>
            For awareness only. Not a medical device.
          </p>
        </div>
      </div>
    </div>
  );
}

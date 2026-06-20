import React from 'react';

const ZONES = [
  { id: 'forehead', label: 'Forehead', cx: 100, cy: 55, r: 22 },
  { id: 'leftCheek', label: 'Left cheek', cx: 55, cy: 105, r: 20 },
  { id: 'rightCheek', label: 'Right cheek', cx: 145, cy: 105, r: 20 },
  { id: 'chin', label: 'Chin', cx: 100, cy: 145, r: 18 },
  { id: 'jaw', label: 'Jaw', cx: 100, cy: 120, r: 28 },
];

export default function FaceSVG({ selectedZones = [], onZoneClick }) {
  return (
    <div className="face-svg-wrap" style={{ display: 'flex', justifyContent: 'center', padding: '8px 0' }}>
      <svg viewBox="0 0 200 180" width="200" height="180" aria-label="Tap acne zones on face">
        <ellipse cx="100" cy="95" rx="72" ry="88" fill="var(--brand-blush-mid, #FDE8F5)" stroke="var(--border)" strokeWidth="1.5" />
        <ellipse cx="100" cy="95" rx="58" ry="72" fill="none" stroke="var(--border)" strokeWidth="1" opacity="0.5" />
        <circle cx="72" cy="88" r="6" fill="var(--text-tertiary)" opacity="0.35" />
        <circle cx="128" cy="88" r="6" fill="var(--text-tertiary)" opacity="0.35" />
        <path d="M 88 108 Q 100 118 112 108" stroke="var(--text-tertiary)" strokeWidth="1.5" fill="none" opacity="0.35" strokeLinecap="round" />
        {ZONES.map(zone => {
          const active = selectedZones.includes(zone.id);
          return (
            <g key={zone.id}>
              <circle
                cx={zone.cx}
                cy={zone.cy}
                r={zone.r}
                fill={active ? 'var(--rose-400)' : 'var(--lavender-200)'}
                fillOpacity={active ? 0.55 : 0.25}
                stroke={active ? 'var(--rose-500)' : 'var(--lavender-400)'}
                strokeWidth={active ? 2 : 1}
                style={{ cursor: 'pointer' }}
                onClick={() => onZoneClick?.(zone.id)}
                role="button"
                tabIndex={0}
                aria-label={zone.label}
                aria-pressed={active}
                onKeyDown={e => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onZoneClick?.(zone.id);
                  }
                }}
              />
              <text
                x={zone.cx}
                y={zone.cy + 4}
                textAnchor="middle"
                fontSize="9"
                fill={active ? 'var(--rose-600, #8B1A2A)' : 'var(--text-secondary)'}
                style={{ pointerEvents: 'none', userSelect: 'none' }}
              >
                {zone.label.split(' ')[0]}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

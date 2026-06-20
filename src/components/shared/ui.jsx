import React from 'react';
import { Sparkles } from 'lucide-react';

export function GlassCard({ children, className = '', style = {}, glow = false, padding = true }) {
  return (
    <div
      className={`glass-card ${glow ? 'glass-card-glow' : ''} ${padding ? '' : 'glass-card-flush'} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}

export function SectionLabel({ icon, children }) {
  return (
    <div className="section-label">
      {icon && <span className="section-label-icon">{icon}</span>}
      <span>{children}</span>
    </div>
  );
}

export function EmptyState({ emoji = '🌸', title, description, action }) {
  return (
    <div className="empty-state">
      <div className="empty-state-orb">{emoji}</div>
      <h3 className="empty-state-title">{title}</h3>
      {description && <p className="empty-state-desc">{description}</p>}
      {action}
    </div>
  );
}

export function StatTile({ label, value, accent }) {
  return (
    <div className={`stat-tile ${accent ? 'stat-tile-accent' : ''}`}>
      <span className="stat-tile-label">{label}</span>
      <span className="stat-tile-value">{value}</span>
    </div>
  );
}

export function OptionCard({ selected, onClick, children, id }) {
  return (
    <button
      id={id}
      type="button"
      onClick={onClick}
      className={`option-card ${selected ? 'option-card-selected' : ''}`}
    >
      {children}
    </button>
  );
}

export function HeroGreeting({ greeting, name, subtitle }) {
  return (
    <div className="hero-greeting">
      <div className="hero-greeting-badge">
        <Sparkles size={12} />
        <span>Your wellness space</span>
      </div>
      <h1 className="hero-greeting-title">
        {greeting}{name ? `, ${name}` : ''} 👋
      </h1>
      <p className="hero-greeting-sub">{subtitle}</p>
    </div>
  );
}

export function TabPill({ active, onClick, children, id }) {
  return (
    <button id={id} type="button" onClick={onClick} className={`tab-pill ${active ? 'tab-pill-active' : ''}`}>
      {children}
    </button>
  );
}

export function SakhiAvatar({ size = 48 }) {
  return (
    <div className="sakhi-avatar" style={{ width: size, height: size }}>
      <svg width={size * 0.45} height={size * 0.45} viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="6" r="3" stroke="white" strokeWidth="1.5" />
        <path d="M4 13 Q8 10 12 13" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <circle cx="8" cy="6" r="1" fill="white" />
      </svg>
    </div>
  );
}

import React from 'react';

export function Card({ children, className = '', elevated = false, style = {} }) {
  return (
    <div className={`${elevated ? 'card-elevated' : 'card'} ${className}`} style={style}>
      {children}
    </div>
  );
}

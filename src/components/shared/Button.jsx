import React from 'react';

export function Button({ variant = 'primary', children, className = '', ...props }) {
  const cls = variant === 'primary' ? 'btn-primary'
            : variant === 'ghost'   ? 'btn-ghost'
            : variant === 'danger'  ? 'btn-danger'
            : 'btn-primary';
  return (
    <button className={`${cls} ${className}`} {...props}>
      {children}
    </button>
  );
}

import React from 'react';

export function Disclaimer({ className = '' }) {
  return (
    <p className={`disclaimer ${className}`}>
      This app is for awareness only. Please consult a doctor for diagnosis.
    </p>
  );
}

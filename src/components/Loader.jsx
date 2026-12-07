import React from 'react';
import { Orbit } from 'lucide-react';

/**
 * Reusable Cosmic Loading Component
 * Demonstrates clean accessible UI feedback during async data fetching or Suspense boundaries.
 */
export function Loader({ message = "Scanning space telemetry..." }) {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 1rem',
        gap: '1.25rem',
        color: 'var(--accent-cyan)'
      }}
    >
      <div style={{ animation: 'spin 3s linear infinite' }} aria-hidden="true">
        <Orbit size={48} />
      </div>
      <p style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-secondary)' }}>
        {message}
      </p>
    </div>
  );
}

import { CheckCircle2, AlertTriangle, AlertCircle, Info, X } from 'lucide-react';

const TOAST_ICONS = {
  success: CheckCircle2,
  error: AlertTriangle,
  warning: AlertCircle,
  info: Info
};

const TOAST_COLORS = {
  success: {
    border: 'rgba(16, 185, 129, 0.4)',
    bg: 'rgba(6, 78, 59, 0.85)',
    iconColor: '#34d399',
    glow: '0 0 16px rgba(16, 185, 129, 0.25)'
  },
  error: {
    border: 'rgba(239, 68, 68, 0.4)',
    bg: 'rgba(127, 29, 29, 0.85)',
    iconColor: '#f87171',
    glow: '0 0 16px rgba(239, 68, 68, 0.25)'
  },
  warning: {
    border: 'rgba(245, 158, 11, 0.4)',
    bg: 'rgba(120, 53, 15, 0.85)',
    iconColor: '#fbbf24',
    glow: '0 0 16px rgba(245, 158, 11, 0.25)'
  },
  info: {
    border: 'rgba(6, 182, 212, 0.4)',
    bg: 'rgba(15, 23, 42, 0.9)',
    iconColor: '#22d3ee',
    glow: '0 0 16px rgba(6, 182, 212, 0.25)'
  }
};

/**
 * Single Toast Notification Card
 * Features space-themed backdrop blur, animated entry, color-coded status badges,
 * accessibility attributes, and manual dismissal.
 */
export function Toast({ toast, onClose }) {
  const { id, message, type = 'info' } = toast;
  const Icon = TOAST_ICONS[type] || Info;
  const config = TOAST_COLORS[type] || TOAST_COLORS.info;

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '0.75rem',
        padding: '0.85rem 1.15rem',
        minWidth: '280px',
        maxWidth: '420px',
        background: config.bg,
        border: `1px solid ${config.border}`,
        borderRadius: 'var(--radius-md)',
        boxShadow: config.glow,
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        color: '#f8fafc',
        fontSize: '0.88rem',
        lineHeight: 1.4,
        animation: 'slide-in 0.25s ease-out'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
        <Icon size={19} style={{ color: config.iconColor, flexShrink: 0 }} />
        <span>{message}</span>
      </div>

      <button
        onClick={() => onClose(id)}
        aria-label="Dismiss notification"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'rgba(255, 255, 255, 0.6)',
          borderRadius: '50%',
          padding: '4px',
          transition: 'color var(--transition-fast)'
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
        onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.6)')}
      >
        <X size={15} />
      </button>
    </div>
  );
}

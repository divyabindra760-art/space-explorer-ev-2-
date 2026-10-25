import { AlertCircle } from 'lucide-react';

/**
 * Reusable Controlled Input Field Component
 * Demonstrates controlled component architecture, inline validation error rendering,
 * accessibility attributes (aria-invalid, aria-describedby), and custom theme styling.
 */
export function InputField({
  label,
  name,
  type = 'text',
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  touched,
  required = false,
  disabled = false,
  min,
  max,
  step,
  icon: Icon,
  helperText,
  autoComplete
}) {
  const hasError = Boolean(touched && error);
  const errorId = `${name}-error`;
  const helperId = `${name}-helper`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', width: '100%' }}>
      {label && (
        <label
          htmlFor={name}
          style={{
            fontSize: '0.85rem',
            fontWeight: 600,
            color: hasError ? '#ef4444' : 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem'
          }}
        >
          <span>{label}</span>
          {required && <span style={{ color: '#ef4444' }}>*</span>}
        </label>
      )}

      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {Icon && (
          <div
            style={{
              position: 'absolute',
              left: '12px',
              color: hasError ? '#ef4444' : 'var(--text-muted)',
              pointerEvents: 'none',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <Icon size={18} />
          </div>
        )}

        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          min={min}
          max={max}
          step={step}
          autoComplete={autoComplete}
          aria-invalid={hasError ? 'true' : 'false'}
          aria-describedby={hasError ? errorId : helperText ? helperId : undefined}
          style={{
            width: '100%',
            padding: Icon ? '0.7rem 0.9rem 0.7rem 2.5rem' : '0.7rem 0.9rem',
            background: 'var(--bg-secondary)',
            border: `1px solid ${hasError ? '#ef4444' : 'var(--glass-border)'}`,
            borderRadius: 'var(--radius-md)',
            color: 'var(--text-primary)',
            fontSize: '0.9rem',
            outline: 'none',
            transition: 'border-color var(--transition-fast), box-shadow var(--transition-fast)'
          }}
        />
      </div>

      {hasError ? (
        <div
          id={errorId}
          role="alert"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            color: '#ef4444',
            fontSize: '0.75rem',
            marginTop: '0.15rem'
          }}
        >
          <AlertCircle size={14} />
          <span>{error}</span>
        </div>
      ) : helperText ? (
        <span id={helperId} style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          {helperText}
        </span>
      ) : null}
    </div>
  );
}

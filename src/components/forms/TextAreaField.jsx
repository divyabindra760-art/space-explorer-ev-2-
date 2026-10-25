import { AlertCircle } from 'lucide-react';

/**
 * Reusable Controlled TextArea Field Component
 * Demonstrates multiline controlled input handling, live character counter,
 * accessible markup, and validation feedback.
 */
export function TextAreaField({
  label,
  name,
  value,
  onChange,
  onBlur,
  placeholder,
  rows = 4,
  maxLength,
  error,
  touched,
  required = false,
  disabled = false,
  helperText
}) {
  const hasError = Boolean(touched && error);
  const errorId = `${name}-error`;
  const helperId = `${name}-helper`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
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
        {maxLength && (
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            {(value || '').length} / {maxLength}
          </span>
        )}
      </div>

      <textarea
        id={name}
        name={name}
        rows={rows}
        maxLength={maxLength}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        aria-invalid={hasError ? 'true' : 'false'}
        aria-describedby={hasError ? errorId : helperText ? helperId : undefined}
        style={{
          width: '100%',
          padding: '0.7rem 0.9rem',
          background: 'var(--bg-secondary)',
          border: `1px solid ${hasError ? '#ef4444' : 'var(--glass-border)'}`,
          borderRadius: 'var(--radius-md)',
          color: 'var(--text-primary)',
          fontSize: '0.9rem',
          outline: 'none',
          resize: 'vertical',
          transition: 'border-color var(--transition-fast)'
        }}
      />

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

import { AlertCircle } from 'lucide-react';

/**
 * Reusable Controlled Select Field Component
 * Demonstrates dropdown controls in React forms, mapping options immutably,
 * accessible attributes, and error message indicators.
 */
export function SelectField({
  label,
  name,
  value,
  onChange,
  onBlur,
  options = [],
  placeholder = 'Select an option...',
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

      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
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
          color: value ? 'var(--text-primary)' : 'var(--text-muted)',
          fontSize: '0.9rem',
          outline: 'none',
          cursor: disabled ? 'not-allowed' : 'pointer',
          transition: 'border-color var(--transition-fast)'
        }}
      >
        {placeholder && (
          <option value="" disabled style={{ background: 'var(--bg-secondary)', color: 'var(--text-muted)' }}>
            {placeholder}
          </option>
        )}
        {options.map((opt) => {
          const val = typeof opt === 'object' ? opt.value : opt;
          const text = typeof opt === 'object' ? opt.label : opt;
          return (
            <option
              key={val}
              value={val}
              style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}
            >
              {text}
            </option>
          );
        })}
      </select>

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

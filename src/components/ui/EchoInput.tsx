import React from 'react';

interface FieldWrapperProps {
  id: string;
  label: string;
  optional?: boolean;
  hint?: string;
  children: React.ReactNode;
}

export function FieldWrapper({ id, label, optional, hint, children }: FieldWrapperProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="text-sm font-medium" style={{ color: 'var(--echo-text)' }}>
          {label}
        </label>
        {optional && (
          <span className="text-xs" style={{ color: 'var(--echo-text-muted)' }}>
            Optional — skip anytime
          </span>
        )}
      </div>
      {children}
      {hint && (
        <p className="text-xs leading-relaxed" style={{ color: 'var(--echo-text-muted)' }}>
          {hint}
        </p>
      )}
    </div>
  );
}

const baseFieldStyle: React.CSSProperties = {
  backgroundColor: 'var(--echo-bg)',
  color: 'var(--echo-text)',
  border: '1px solid var(--echo-border-strong)',
};

export function EchoInput({
  className = '',
  style,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`w-full rounded-xl px-3.5 py-2.5 text-sm transition-colors placeholder:opacity-60 ${className}`}
      style={{ ...baseFieldStyle, ...style }}
      {...props}
    />
  );
}

export function EchoTextarea({
  className = '',
  style,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={`w-full rounded-xl px-3.5 py-2.5 text-sm leading-relaxed transition-colors placeholder:opacity-60 ${className}`}
      style={{ ...baseFieldStyle, ...style }}
      {...props}
    />
  );
}

export function EchoSelect({
  className = '',
  style,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={`w-full rounded-xl px-3.5 py-2.5 text-sm transition-colors ${className}`}
      style={{ ...baseFieldStyle, ...style }}
      {...props}
    >
      {children}
    </select>
  );
}

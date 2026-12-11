import React from 'react';

interface EchoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'subtle' | 'elevated';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  interactive?: boolean;
}

export function EchoCard({
  variant = 'default',
  padding = 'md',
  interactive = false,
  className = '',
  style,
  children,
  ...props
}: EchoCardProps) {
  const padClass =
    padding === 'none'
      ? ''
      : padding === 'sm'
        ? 'p-4'
        : padding === 'lg'
          ? 'p-6 sm:p-8'
          : 'p-5 sm:p-6';

  const bgColor =
    variant === 'subtle'
      ? 'var(--echo-surface-alt)'
      : 'var(--echo-surface)';

  return (
    <div
      className={`rounded-2xl backdrop-blur-md transition-all duration-300 ${padClass} ${
        interactive ? 'hover:-translate-y-0.5 cursor-pointer' : ''
      } ${className}`}
      style={{
        backgroundColor: bgColor,
        border: '1px solid var(--echo-border)',
        boxShadow: variant === 'elevated' ? 'var(--echo-shadow)' : 'var(--echo-shadow-soft)',
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}

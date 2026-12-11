import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface EchoButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function EchoButton({
  variant = 'primary',
  size = 'md',
  className = '',
  style,
  children,
  ...props
}: EchoButtonProps) {
  const sizeClass =
    size === 'sm'
      ? 'px-3.5 py-1.5 text-xs rounded-xl gap-1.5'
      : size === 'lg'
        ? 'px-6 py-3 text-sm rounded-2xl gap-2.5'
        : 'px-4.5 py-2.5 text-sm rounded-xl gap-2';

  const variantStyle: React.CSSProperties =
    variant === 'primary'
      ? {
          backgroundColor: 'var(--echo-primary)',
          color: 'var(--echo-primary-ink)',
          border: '1px solid transparent',
        }
      : variant === 'secondary'
        ? {
            backgroundColor: 'var(--echo-secondary)',
            color: 'var(--echo-secondary-ink)',
            border: '1px solid transparent',
          }
        : variant === 'outline'
          ? {
              backgroundColor: 'transparent',
              color: 'var(--echo-text)',
              border: '1px solid var(--echo-border-strong)',
            }
          : variant === 'danger'
            ? {
                backgroundColor: 'rgba(225, 112, 132, 0.16)',
                color: 'var(--echo-text)',
                border: '1px solid rgba(225, 112, 132, 0.42)',
              }
            : {
                backgroundColor: 'transparent',
                color: 'var(--echo-text-secondary)',
                border: '1px solid transparent',
              };

  return (
    <button
      className={`inline-flex items-center justify-center font-medium transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 active:scale-[0.99] ${sizeClass} ${className}`}
      style={{ ...variantStyle, ...style }}
      {...props}
    >
      {children}
    </button>
  );
}

import React from 'react';

type BadgeTone = 'neutral' | 'accent1' | 'accent2' | 'accent3' | 'accent4' | 'accent5';

const toneMap: Record<BadgeTone, string> = {
  neutral: 'var(--echo-pill-bg)',
  accent1: 'color-mix(in srgb, var(--echo-accent-1) 30%, transparent)',
  accent2: 'color-mix(in srgb, var(--echo-accent-2) 32%, transparent)',
  accent3: 'color-mix(in srgb, var(--echo-accent-3) 30%, transparent)',
  accent4: 'color-mix(in srgb, var(--echo-accent-4) 32%, transparent)',
  accent5: 'color-mix(in srgb, var(--echo-accent-5) 30%, transparent)',
};

export function EchoBadge({
  children,
  tone = 'neutral',
  className = '',
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${className}`}
      style={{
        backgroundColor: toneMap[tone],
        color: 'var(--echo-text)',
        border: '1px solid var(--echo-border)',
      }}
    >
      {children}
    </span>
  );
}

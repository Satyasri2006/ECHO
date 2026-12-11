import React, { useState } from 'react';
import { InkCloseIcon, InkPlusIcon } from '@/components/icons/HandDrawnIcons';
import { EchoCard } from './EchoCard';
import { EchoButton } from './EchoButton';
import { EchoInput } from './EchoInput';

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  actions?: React.ReactNode;
}) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between pb-6 mb-6 border-b" style={{ borderColor: 'var(--echo-border)' }}>
      <div className="space-y-1.5 max-w-2xl">
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: 'var(--echo-text-muted)' }}>
            {eyebrow}
          </p>
        )}
        <h1 className="text-3xl sm:text-4xl font-serif-display font-normal leading-tight">{title}</h1>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--echo-text-secondary)' }}>
          {description}
        </p>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2.5 shrink-0">{actions}</div>}
    </header>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <EchoCard variant="subtle" padding="lg" className="text-center flex flex-col items-center justify-center py-12">
      <div
        className="h-12 w-12 rounded-2xl flex items-center justify-center mb-4"
        style={{ backgroundColor: 'var(--echo-pill-bg)', color: 'var(--echo-text)' }}
      >
        {icon}
      </div>
      <h3 className="text-lg font-medium mb-1.5">{title}</h3>
      <p className="text-sm max-w-md leading-relaxed mb-5" style={{ color: 'var(--echo-text-secondary)' }}>
        {description}
      </p>
      {actionLabel && onAction && (
        <EchoButton onClick={onAction} variant="primary">
          {actionLabel}
        </EchoButton>
      )}
    </EchoCard>
  );
}

export function LoadingState({ message = 'Gathering your personal space...' }: { message?: string }) {
  return (
    <div className="space-y-4 py-8" role="status" aria-live="polite">
      <div className="flex items-center gap-3 text-sm" style={{ color: 'var(--echo-text-secondary)' }}>
        <span
          className="h-3 w-3 rounded-full animate-echo-pulse"
          style={{ backgroundColor: 'var(--echo-accent-1)' }}
        />
        <span>{message}</span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {[1, 2].map((n) => (
          <div
            key={n}
            className="h-32 rounded-2xl animate-pulse"
            style={{ backgroundColor: 'var(--echo-surface-alt)', border: '1px solid var(--echo-border)' }}
          />
        ))}
      </div>
    </div>
  );
}

export function FeedbackBanner({
  message,
  onDismiss,
}: {
  message: string | null;
  onDismiss?: () => void;
}) {
  if (!message) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm mb-5"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--echo-accent-4) 24%, var(--echo-surface))',
        border: '1px solid var(--echo-border-strong)',
        color: 'var(--echo-text)',
      }}
    >
      <span>{message}</span>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss message"
          className="p-1 rounded-lg hover:opacity-75 cursor-pointer"
        >
          <InkCloseIcon className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

export function TagInput({
  tags,
  onChange,
  suggestions = ['Morning walk', 'Quiet studio', 'Work transitions', 'Conversations', 'Late evening'],
  placeholder = 'Add a context or place (optional)...',
}: {
  tags: string[];
  onChange: (next: string[]) => void;
  suggestions?: string[];
  placeholder?: string;
}) {
  const [draft, setDraft] = useState('');

  const addTag = (raw: string) => {
    const clean = raw.trim();
    if (!clean || tags.includes(clean)) return;
    onChange([...tags, clean]);
    setDraft('');
  };

  return (
    <div className="space-y-2.5">
      <div className="flex gap-2">
        <EchoInput
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              addTag(draft);
            }
          }}
          placeholder={placeholder}
        />
        <EchoButton
          type="button"
          variant="outline"
          onClick={() => addTag(draft)}
          disabled={!draft.trim()}
          aria-label="Add tag"
        >
          <InkPlusIcon className="h-4 w-4" />
          Add
        </EchoButton>
      </div>

      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium"
              style={{
                backgroundColor: 'var(--echo-pill-bg)',
                border: '1px solid var(--echo-border)',
              }}
            >
              {tag}
              <button
                type="button"
                onClick={() => onChange(tags.filter((t) => t !== tag))}
                aria-label={`Remove ${tag}`}
                className="hover:opacity-70 cursor-pointer"
              >
                <InkCloseIcon className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-xs mr-1" style={{ color: 'var(--echo-text-muted)' }}>
          Quick contexts:
        </span>
        {suggestions
          .filter((s) => !tags.includes(s))
          .map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => addTag(s)}
              className="rounded-full px-2.5 py-0.5 text-xs transition-colors cursor-pointer hover:opacity-85"
              style={{
                backgroundColor: 'var(--echo-surface-alt)',
                border: '1px solid var(--echo-border)',
                color: 'var(--echo-text-secondary)',
              }}
            >
              + {s}
            </button>
          ))}
      </div>
    </div>
  );
}

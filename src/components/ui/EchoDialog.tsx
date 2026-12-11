import React, { useEffect } from 'react';
import { InkCloseIcon } from '@/components/icons/HandDrawnIcons';

interface EchoDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
}

export function EchoDialog({ open, onClose, title, description, children }: EchoDialogProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="echo-dialog-title"
    >
      <div
        className="fixed inset-0 backdrop-blur-sm transition-opacity"
        style={{ backgroundColor: 'rgba(10, 15, 28, 0.45)' }}
        onClick={onClose}
      />
      <div
        className="relative z-10 w-full max-w-lg rounded-3xl p-6 sm:p-7 max-h-[90vh] overflow-y-auto"
        style={{
          backgroundColor: 'var(--echo-surface)',
          border: '1px solid var(--echo-border-strong)',
          boxShadow: 'var(--echo-shadow)',
        }}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h2 id="echo-dialog-title" className="text-2xl font-serif-display">
              {title}
            </h2>
            {description && (
              <p className="text-sm mt-1" style={{ color: 'var(--echo-text-secondary)' }}>
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-full p-2 transition-colors cursor-pointer hover:opacity-80"
            style={{ backgroundColor: 'var(--echo-surface-alt)', color: 'var(--echo-text-secondary)' }}
          >
            <InkCloseIcon className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

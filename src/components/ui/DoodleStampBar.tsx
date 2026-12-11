import { useState } from 'react';
import {
  InkHeartFilled,
  InkHeartLoop,
  InkMistIcon,
  InkSparkleIcon,
  InkWaterIcon,
} from '@/components/icons/HandDrawnIcons';

const DOODLE_STAMPS = [
  { id: 'heart-solid', label: 'Held close', Icon: InkHeartFilled },
  { id: 'heart-loop', label: 'Tender loop', Icon: InkHeartLoop },
  { id: 'sparkle', label: 'Quiet spark', Icon: InkSparkleIcon },
  { id: 'ripple', label: 'Still ripple', Icon: InkWaterIcon },
  { id: 'mist', label: 'Soft drift', Icon: InkMistIcon },
] as const;

export function DoodleStampBar({
  prompt = 'Mark with a hand-drawn ink token:',
  initialActive = ['heart-loop'],
}: {
  prompt?: string;
  initialActive?: string[];
}) {
  const [activeIds, setActiveIds] = useState<string[]>(initialActive);

  const toggle = (id: string) => {
    setActiveIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-medium mr-1" style={{ color: 'var(--echo-text-muted)' }}>
        {prompt}
      </span>
      {DOODLE_STAMPS.map(({ id, label, Icon }) => {
        const active = activeIds.includes(id);
        return (
          <button
            key={id}
            type="button"
            onClick={() => toggle(id)}
            aria-pressed={active}
            title={label}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-all duration-200 cursor-pointer hover:-translate-y-0.5 active:scale-95"
            style={
              active
                ? {
                    backgroundColor: 'var(--echo-primary)',
                    color: 'var(--echo-primary-ink)',
                    boxShadow: 'var(--echo-shadow-soft)',
                  }
                : {
                    backgroundColor: 'var(--echo-surface-alt)',
                    color: 'var(--echo-text-secondary)',
                    border: '1px solid var(--echo-border)',
                  }
            }
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}

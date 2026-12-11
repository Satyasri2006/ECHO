import { useState } from 'react';
import { InkSparkleIcon } from '@/components/icons/HandDrawnIcons';
import { DoodleStampBar } from '@/components/ui/DoodleStampBar';
import { EchoBadge } from '@/components/ui/EchoBadge';
import { EchoCard } from '@/components/ui/EchoCard';

const SAMPLE_WORDS = [
  { word: 'unhurried', texture: 'Morning light across a quiet table' },
  { word: 'foggy', texture: 'Soft mist before things take shape' },
  { word: 'curious', texture: 'An open door with no rush to cross' },
  { word: 'in-between', texture: 'Standing between one chapter and the next' },
  { word: 'restless', texture: 'A breeze shifting through tall grass' },
  { word: 'grounded', texture: 'Warm tea held in both hands' },
];

export function InteractiveEchoPreview() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [customNote, setCustomNote] = useState('');
  const current = SAMPLE_WORDS[selectedIndex];

  return (
    <EchoCard variant="elevated" padding="lg" className="relative overflow-hidden">
      {/* Subtle concentric echo animation inside card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full animate-echo-float"
        style={{
          backgroundColor: 'var(--echo-accent-4)',
          opacity: 0.28,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 h-36 w-36 rounded-full animate-echo-float-alt"
        style={{
          backgroundColor: 'var(--echo-accent-2)',
          opacity: 0.28,
        }}
      />

      <div className="relative z-10 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <EchoBadge tone="accent1">
            <InkSparkleIcon className="h-4 w-4" />
            Interactive resonance preview
          </EchoBadge>
          <span className="text-xs" style={{ color: 'var(--echo-text-muted)' }}>
            Tap anywhere on screen to send a ripple
          </span>
        </div>

        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.14em]" style={{ color: 'var(--echo-text-muted)' }}>
            Choose a word that fits right now
          </p>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_WORDS.map((item, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={item.word}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-pressed={active}
                  className="rounded-full px-3.5 py-1.5 text-sm transition-all duration-300 cursor-pointer"
                  style={
                    active
                      ? {
                          backgroundColor: 'var(--echo-primary)',
                          color: 'var(--echo-primary-ink)',
                          transform: 'translateY(-1px)',
                          boxShadow: 'var(--echo-shadow-soft)',
                        }
                      : {
                          backgroundColor: 'var(--echo-surface-alt)',
                          color: 'var(--echo-text-secondary)',
                          border: '1px solid var(--echo-border)',
                        }
                  }
                >
                  {item.word}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="rounded-2xl p-4 sm:p-5 transition-all duration-300 space-y-3"
          style={{
            backgroundColor: 'var(--echo-surface-alt)',
            border: '1px solid var(--echo-border)',
          }}
        >
          <div className="flex items-center gap-3">
            <span
              className="h-3 w-3 rounded-full animate-echo-pulse"
              style={{ backgroundColor: 'var(--echo-accent-3)' }}
            />
            <span className="font-serif-display text-2xl">“{current.word}”</span>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--echo-text-secondary)' }}>
            {current.texture}. ECHO keeps your phrasing as you wrote it—no scores, no diagnosis, and no assumptions about why it feels this way.
          </p>
          <DoodleStampBar prompt="Add a hand-drawn token:" initialActive={['sparkle']} />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="hero-try-note"
            className="text-xs font-medium block"
            style={{ color: 'var(--echo-text-muted)' }}
          >
            Try adding a quick note of your own (stays only on this page):
          </label>
          <input
            id="hero-try-note"
            value={customNote}
            onChange={(e) => setCustomNote(e.target.value)}
            placeholder={`What makes today feel ${current.word}? (optional)`}
            className="w-full rounded-xl px-3.5 py-2.5 text-sm"
            style={{
              backgroundColor: 'var(--echo-bg)',
              border: '1px solid var(--echo-border-strong)',
              color: 'var(--echo-text)',
            }}
          />
        </div>
      </div>
    </EchoCard>
  );
}

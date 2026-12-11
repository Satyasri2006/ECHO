import { useMood } from '@/context/MoodContext';
import { InkMoonDuskIcon, InkSunSkyIcon } from '@/components/icons/HandDrawnIcons';

export function MoodToggle({ compact = false }: { compact?: boolean }) {
  const { mood, setMood } = useMood();

  return (
    <div
      role="group"
      aria-label="Atmosphere mood palette"
      className="inline-flex items-center rounded-full p-1 transition-colors duration-300"
      style={{
        backgroundColor: 'var(--echo-surface-alt)',
        border: '1px solid var(--echo-border)',
      }}
    >
      <button
        type="button"
        onClick={() => setMood('dreamy')}
        aria-pressed={mood === 'dreamy'}
        className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-300 cursor-pointer"
        style={
          mood === 'dreamy'
            ? {
                backgroundColor: '#CDB4DB',
                color: '#272033',
                boxShadow: 'var(--echo-shadow-soft)',
              }
            : { color: 'var(--echo-text-muted)' }
        }
        title="Gentle & Dreamy palette"
      >
        <InkSunSkyIcon className="h-4 w-4 shrink-0" />
        {!compact && <span>Gentle &amp; Dreamy</span>}
        <span className="hidden sm:inline-flex items-center gap-0.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: '#FFC8DD' }} />
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: '#A2D2FF' }} />
        </span>
      </button>

      <button
        type="button"
        onClick={() => setMood('mystical')}
        aria-pressed={mood === 'mystical'}
        className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-300 cursor-pointer"
        style={
          mood === 'mystical'
            ? {
                backgroundColor: '#2a6f97',
                color: '#eff8fc',
                boxShadow: 'var(--echo-shadow-soft)',
              }
            : { color: 'var(--echo-text-muted)' }
        }
        title="Cool & Mystical palette"
      >
        <InkMoonDuskIcon className="h-4 w-4 shrink-0" />
        {!compact && <span>Cool &amp; Mystical</span>}
        <span className="hidden sm:inline-flex items-center gap-0.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: '#468faf' }} />
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: '#a9d6e5' }} />
        </span>
      </button>
    </div>
  );
}

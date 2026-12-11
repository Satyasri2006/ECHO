import { useState } from 'react';
import { InkSparkleIcon } from '@/components/icons/HandDrawnIcons';
import { useMood } from '@/context/MoodContext';

interface InteractiveArtAccentProps {
  src: string;
  alt: string;
  whisperText: string;
  size?: 'sm' | 'md';
  className?: string;
}

/**
 * Subtle, edge-feathered editorial illustration vignette that blends smoothly
 * into cards without feeling large or intrusive, and responds softly on click.
 */
export function InteractiveArtAccent({
  src,
  alt,
  whisperText,
  size = 'sm',
  className = '',
}: InteractiveArtAccentProps) {
  const { mood } = useMood();
  const [pulsed, setPulsed] = useState(false);

  const dim = size === 'md' ? 'h-28 w-28 sm:h-32 sm:w-32' : 'h-20 w-20 sm:h-24 sm:w-24';

  return (
    <button
      type="button"
      onClick={() => setPulsed((prev) => !prev)}
      aria-pressed={pulsed}
      title={whisperText}
      className={`group relative inline-flex flex-col items-center gap-1.5 cursor-pointer focus-visible:rounded-2xl shrink-0 ${className}`}
    >
      <div
        className={`${dim} relative overflow-hidden rounded-[44%_56%_52%_48%/48%_44%_56%_52%] transition-transform duration-500 group-hover:scale-105 ${
          pulsed ? 'scale-105' : ''
        }`}
        style={{
          boxShadow: 'var(--echo-shadow-soft)',
          border: '1px solid var(--echo-border)',
          WebkitMaskImage:
            'radial-gradient(circle at 50% 50%, rgba(0,0,0,1) 62%, rgba(0,0,0,0.72) 82%, rgba(0,0,0,0) 100%)',
          maskImage:
            'radial-gradient(circle at 50% 50%, rgba(0,0,0,1) 62%, rgba(0,0,0,0.72) 82%, rgba(0,0,0,0) 100%)',
        }}
      >
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover transition-all duration-500"
          style={
            mood === 'mystical'
              ? { filter: 'brightness(0.84) saturate(0.84) hue-rotate(14deg)' }
              : { filter: 'brightness(1.02) saturate(1.04)' }
          }
        />
        {mood === 'mystical' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(145deg, rgba(1, 42, 74, 0.34), rgba(42, 111, 151, 0.22))',
              mixBlendMode: 'multiply',
            }}
          />
        )}
      </div>

      {pulsed && (
        <span
          className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs transition-opacity"
          style={{
            backgroundColor: 'var(--echo-pill-bg)',
            border: '1px solid var(--echo-border)',
            color: 'var(--echo-text)',
          }}
        >
          <InkSparkleIcon className="h-3.5 w-3.5" />
          <span>{whisperText}</span>
        </span>
      )}
    </button>
  );
}

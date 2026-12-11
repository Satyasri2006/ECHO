import React, { useState } from 'react';
import {
  InkCloudRainIcon,
  InkMistIcon,
  InkMoonDuskIcon,
  InkSunSkyIcon,
  InkWaterIcon,
  InkWindBreezeIcon,
} from '@/components/icons/HandDrawnIcons';
import { EchoBadge } from '@/components/ui/EchoBadge';
import { EchoButton } from '@/components/ui/EchoButton';
import { EchoCard } from '@/components/ui/EchoCard';
import { EchoInput, EchoTextarea, FieldWrapper } from '@/components/ui/EchoInput';
import { EmptyState, FeedbackBanner, LoadingState, PageHeader, TagInput } from '@/components/ui/EchoStates';
import { InteractiveArtAccent } from '@/components/ui/InteractiveArtAccent';
import { useEchoData } from '@/context/EchoDataContext';
import type { WeatherKind } from '@/types/echo';
import { formatShortDate } from '@/utils/formatters';
import { getWeatherMeta, WEATHER_OPTIONS } from '@/utils/weatherMeta';

function WeatherGlyph({ kind, className = 'h-5 w-5' }: { kind: WeatherKind; className?: string }) {
  switch (kind) {
    case 'clear-sky':
      return <InkSunSkyIcon className={className} />;
    case 'soft-mist':
      return <InkMistIcon className={className} />;
    case 'passing-clouds':
      return <InkCloudRainIcon className={className} />;
    case 'steady-rain':
      return <InkCloudRainIcon className={className} />;
    case 'quiet-dusk':
      return <InkMoonDuskIcon className={className} />;
    case 'shifting-breeze':
      return <InkWindBreezeIcon className={className} />;
    case 'still-water':
    default:
      return <InkWaterIcon className={className} />;
  }
}

export function EmotionalWeatherPage() {
  const { data, loading, addWeather } = useEchoData();
  const [selectedKind, setSelectedKind] = useState<WeatherKind>('soft-mist');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [temperatureNote, setTemperatureNote] = useState('');
  const [caption, setCaption] = useState('');
  const [contextTags, setContextTags] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);

  if (loading || !data) {
    return <LoadingState message="Gathering your emotional weather..." />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addWeather({
      date,
      weather: selectedKind,
      temperatureNote: temperatureNote.trim() || undefined,
      caption: caption.trim() || undefined,
      contextTags,
    });
    setTemperatureNote('');
    setCaption('');
    setContextTags([]);
    setFeedback('Added your weather note without reducing it to a score.');
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Explore"
        title="Emotional Weather"
        description="Weather shifts naturally—mist, steady rain, clear sky, or quiet dusk. Notice your inner climate without labeling any weather as a failure."
        actions={
          <InteractiveArtAccent
            src="/assets/echo-weather-art.jpg"
            alt="Soft pastel clouds and crescent moon illustration"
            whisperText="Every sky passes"
            size="sm"
          />
        }
      />

      <FeedbackBanner message={feedback} onDismiss={() => setFeedback(null)} />

      {/* Log Inner Weather */}
      <EchoCard padding="lg">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-xl font-serif-display">What feels closest to today’s climate?</h2>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {WEATHER_OPTIONS.map((opt) => {
                const active = selectedKind === opt.kind;
                return (
                  <button
                    key={opt.kind}
                    type="button"
                    onClick={() => setSelectedKind(opt.kind)}
                    aria-pressed={active}
                    className="rounded-2xl p-3.5 text-left transition-all cursor-pointer"
                    style={
                      active
                        ? {
                            backgroundColor: `color-mix(in srgb, ${opt.accentVar} 34%, var(--echo-surface))`,
                            border: '1px solid var(--echo-border-strong)',
                            boxShadow: 'var(--echo-shadow-soft)',
                          }
                        : {
                            backgroundColor: 'var(--echo-surface-alt)',
                            border: '1px solid var(--echo-border)',
                          }
                    }
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <WeatherGlyph kind={opt.kind} className="h-4 w-4" />
                      <span className="text-sm font-medium">{opt.label}</span>
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--echo-text-secondary)' }}>
                      {opt.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FieldWrapper id="wx-date" label="Date">
              <EchoInput id="wx-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </FieldWrapper>

            <FieldWrapper id="wx-temp" label="Atmosphere or temperature note" optional>
              <EchoInput
                id="wx-temp"
                value={temperatureNote}
                onChange={(e) => setTemperatureNote(e.target.value)}
                placeholder="e.g., Cool & quiet, changeable, warm"
              />
            </FieldWrapper>
          </div>

          <FieldWrapper id="wx-caption" label="A short note on this weather" optional>
            <EchoTextarea
              id="wx-caption"
              rows={2}
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Skip if the weather image says enough..."
            />
          </FieldWrapper>

          <FieldWrapper id="wx-context" label="Context" optional>
            <TagInput tags={contextTags} onChange={setContextTags} />
          </FieldWrapper>

          <div className="flex justify-end">
            <EchoButton type="submit">Log weather snapshot</EchoButton>
          </div>
        </form>
      </EchoCard>

      {/* Visual Weather Ribbon */}
      <section className="space-y-4">
        <h2 className="text-2xl font-serif-display">Recent weather ribbon</h2>
        {data.weather.length === 0 ? (
          <EmptyState
            icon={<InkSunSkyIcon className="h-6 w-6" />}
            title="No emotional weather recorded yet"
            description="Your weather entries will form a calm visual ribbon above."
          />
        ) : (
          <div className="space-y-3">
            {data.weather.map((item) => {
              const meta = getWeatherMeta(item.weather);
              return (
                <EchoCard key={item.id} padding="md" className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div
                    className="h-12 w-12 rounded-2xl flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${meta.accentVar} 34%, transparent)`,
                      border: '1px solid var(--echo-border)',
                    }}
                  >
                    <WeatherGlyph kind={item.weather} className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-medium">{meta.label}</span>
                      {item.temperatureNote && (
                        <EchoBadge tone="neutral">{item.temperatureNote}</EchoBadge>
                      )}
                      <span className="text-xs ml-auto" style={{ color: 'var(--echo-text-muted)' }}>
                        {formatShortDate(item.date)}
                      </span>
                    </div>
                    {item.caption && (
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--echo-text-secondary)' }}>
                        {item.caption}
                      </p>
                    )}
                    {item.contextTags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {item.contextTags.map((t) => (
                          <EchoBadge key={t} tone="accent4">
                            {t}
                          </EchoBadge>
                        ))}
                      </div>
                    )}
                  </div>
                </EchoCard>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

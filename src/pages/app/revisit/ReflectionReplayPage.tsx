import { useEffect, useMemo, useState } from 'react';
import {
  InkArrowLeftIcon,
  InkArrowRightIcon,
  InkPauseIcon,
  InkPlayIcon,
  InkReplayIcon,
} from '@/components/icons/HandDrawnIcons';
import { EchoBadge } from '@/components/ui/EchoBadge';
import { EchoButton } from '@/components/ui/EchoButton';
import { EchoCard } from '@/components/ui/EchoCard';
import { EmptyState, LoadingState, PageHeader } from '@/components/ui/EchoStates';
import { InteractiveArtAccent } from '@/components/ui/InteractiveArtAccent';
import { useEchoData } from '@/context/EchoDataContext';
import { formatShortDate } from '@/utils/formatters';

interface ReplaySlide {
  id: string;
  date: string;
  type: string;
  heading: string;
  body: string;
  tags: string[];
}

export function ReflectionReplayPage() {
  const { data, loading } = useEchoData();
  const [index, setIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  const slides = useMemo<ReplaySlide[]>(() => {
    if (!data) return [];
    const items: ReplaySlide[] = [
      ...data.reflections.map((r) => ({
        id: r.id,
        date: r.createdAt,
        type: 'Reflection',
        heading: r.title || 'Quiet reflection',
        body: r.body,
        tags: [...r.stateWords, ...r.contextTags],
      })),
      ...data.states.map((s) => ({
        id: s.id,
        date: s.createdAt,
        type: 'Personal state',
        heading: s.words.join(' · '),
        body: s.note || s.sensoryTexture || 'Recorded in your own words.',
        tags: s.contextTags,
      })),
    ];
    return items.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [data]);

  useEffect(() => {
    if (!autoPlay || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [autoPlay, slides.length]);

  if (loading || !data) {
    return <LoadingState message="Preparing Reflection Replay..." />;
  }

  const current = slides[index];

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Revisit"
        title="Reflection Replay"
        description="Step gently from older moments toward today—like turning pages in an unhurried personal notebook."
        actions={
          <InteractiveArtAccent
            src="/assets/echo-capsule-art.jpg"
            alt="Hourglass and folded letter vignette"
            whisperText="Pages through time"
            size="sm"
          />
        }
      />

      {slides.length === 0 ? (
        <EmptyState
          icon={<InkReplayIcon className="h-6 w-6" />}
          title="Nothing to replay yet"
          description="Write a reflection or record a personal state to revisit it here."
        />
      ) : (
        <div className="space-y-5">
          {/* Progress dots */}
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs font-medium" style={{ color: 'var(--echo-text-muted)' }}>
              Moment {index + 1} of {slides.length}
            </span>
            <div className="flex items-center gap-1.5 overflow-x-auto py-1">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`Jump to moment ${idx + 1}`}
                  className="h-2.5 rounded-full transition-all cursor-pointer"
                  style={{
                    width: idx === index ? '28px' : '10px',
                    backgroundColor:
                      idx === index ? 'var(--echo-primary)' : 'var(--echo-border-strong)',
                  }}
                />
              ))}
            </div>
          </div>

          <EchoCard variant="elevated" padding="lg" className="min-h-[280px] flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <EchoBadge tone="accent1">{current.type}</EchoBadge>
                <span className="text-sm" style={{ color: 'var(--echo-text-muted)' }}>
                  {formatShortDate(current.date)}
                </span>
              </div>

              <h2 className="text-3xl font-serif-display">{current.heading}</h2>

              <p className="text-base leading-relaxed whitespace-pre-line" style={{ color: 'var(--echo-text-secondary)' }}>
                {current.body}
              </p>
            </div>

            {current.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-2">
                {current.tags.map((t) => (
                  <EchoBadge key={t} tone="neutral">
                    {t}
                  </EchoBadge>
                ))}
              </div>
            )}
          </EchoCard>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              <EchoButton
                type="button"
                variant="outline"
                onClick={() => setIndex((prev) => (prev - 1 + slides.length) % slides.length)}
              >
                <InkArrowLeftIcon className="h-4 w-4" />
                Previous
              </EchoButton>
              <EchoButton
                type="button"
                variant="outline"
                onClick={() => setIndex((prev) => (prev + 1) % slides.length)}
              >
                Next
                <InkArrowRightIcon className="h-4 w-4" />
              </EchoButton>
            </div>

            <EchoButton
              type="button"
              variant={autoPlay ? 'secondary' : 'ghost'}
              onClick={() => setAutoPlay((p) => !p)}
            >
              {autoPlay ? <InkPauseIcon className="h-4 w-4" /> : <InkPlayIcon className="h-4 w-4" />}
              {autoPlay ? 'Pause gentle pace' : 'Auto-advance'}
            </EchoButton>
          </div>
        </div>
      )}
    </div>
  );
}

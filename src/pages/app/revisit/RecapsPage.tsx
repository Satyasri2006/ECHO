import { useMemo, useState } from 'react';
import { InkRecapCalendarIcon } from '@/components/icons/HandDrawnIcons';
import { EchoBadge } from '@/components/ui/EchoBadge';
import { EchoCard } from '@/components/ui/EchoCard';
import { LoadingState, PageHeader } from '@/components/ui/EchoStates';
import { useEchoData } from '@/context/EchoDataContext';

type RecapWindow = 'weekly' | 'monthly' | 'yearly';

export function RecapsPage() {
  const { data, loading } = useEchoData();
  const [windowMode, setWindowMode] = useState<RecapWindow>('weekly');

  const summary = useMemo(() => {
    if (!data) return null;
    const now = new Date();
    const daysBack = windowMode === 'weekly' ? 7 : windowMode === 'monthly' ? 30 : 365;
    const cutoff = new Date(now.getTime() - daysBack * 24 * 60 * 60 * 1000);

    const inWindow = (iso: string) => {
      const d = new Date(iso);
      return Number.isNaN(d.getTime()) ? true : d >= cutoff;
    };

    const reflections = data.reflections.filter((r) => inWindow(r.createdAt));
    const states = data.states.filter((s) => inWindow(s.createdAt));
    const weather = data.weather.filter((w) => inWindow(w.date));
    const uncertainties = data.uncertainties.filter((u) => inWindow(u.createdAt));

    const wordCounts = new Map<string, number>();
    [...states.flatMap((s) => s.words), ...reflections.flatMap((r) => r.stateWords)].forEach(
      (w) => {
        wordCounts.set(w, (wordCounts.get(w) ?? 0) + 1);
      },
    );

    const contextCounts = new Map<string, number>();
    [
      ...states.flatMap((s) => s.contextTags),
      ...reflections.flatMap((r) => r.contextTags),
      ...weather.flatMap((w) => w.contextTags),
    ].forEach((c) => {
      contextCounts.set(c, (contextCounts.get(c) ?? 0) + 1);
    });

    const topWords = Array.from(wordCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);
    const topContexts = Array.from(contextCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);

    return {
      reflections,
      states,
      weather,
      uncertainties,
      topWords,
      topContexts,
    };
  }, [data, windowMode]);

  if (loading || !data || !summary) {
    return <LoadingState message="Compiling your personal recap..." />;
  }

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Revisit"
        title="Weekly, Monthly & Yearly Recaps"
        description="Quiet factual summaries gathered strictly from what you recorded—never graded, scored, or turned into clinical conclusions."
      />

      <div
        role="tablist"
        aria-label="Recap time window"
        className="inline-flex rounded-full p-1"
        style={{
          backgroundColor: 'var(--echo-surface-alt)',
          border: '1px solid var(--echo-border)',
        }}
      >
        {(
          [
            { id: 'weekly', label: 'Past 7 days' },
            { id: 'monthly', label: 'Past 30 days' },
            { id: 'yearly', label: 'Past year' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={windowMode === tab.id}
            onClick={() => setWindowMode(tab.id)}
            className="rounded-full px-4 py-1.5 text-xs font-medium cursor-pointer transition-colors"
            style={
              windowMode === tab.id
                ? { backgroundColor: 'var(--echo-primary)', color: 'var(--echo-primary-ink)' }
                : { color: 'var(--echo-text-secondary)' }
            }
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <EchoCard padding="md">
          <p className="text-xs" style={{ color: 'var(--echo-text-muted)' }}>
            Reflections written
          </p>
          <p className="text-3xl font-serif-display mt-1">{summary.reflections.length}</p>
        </EchoCard>
        <EchoCard padding="md">
          <p className="text-xs" style={{ color: 'var(--echo-text-muted)' }}>
            Personal states logged
          </p>
          <p className="text-3xl font-serif-display mt-1">{summary.states.length}</p>
        </EchoCard>
        <EchoCard padding="md">
          <p className="text-xs" style={{ color: 'var(--echo-text-muted)' }}>
            Weather snapshots
          </p>
          <p className="text-3xl font-serif-display mt-1">{summary.weather.length}</p>
        </EchoCard>
        <EchoCard padding="md">
          <p className="text-xs" style={{ color: 'var(--echo-text-muted)' }}>
            Questions held
          </p>
          <p className="text-3xl font-serif-display mt-1">{summary.uncertainties.length}</p>
        </EchoCard>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <EchoCard padding="lg" className="space-y-4">
          <div className="flex items-center gap-2">
            <InkRecapCalendarIcon className="h-5 w-5 opacity-85" />
            <h2 className="text-xl font-serif-display">Words you reached for</h2>
          </div>
          {summary.topWords.length === 0 ? (
            <p className="text-sm" style={{ color: 'var(--echo-text-secondary)' }}>
              No state words recorded in this window yet.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {summary.topWords.map(([word, count]) => (
                <EchoBadge key={word} tone="accent1">
                  {word} · {count}×
                </EchoBadge>
              ))}
            </div>
          )}
        </EchoCard>

        <EchoCard padding="lg" className="space-y-4">
          <h2 className="text-xl font-serif-display">Contexts visited</h2>
          {summary.topContexts.length === 0 ? (
            <p className="text-sm" style={{ color: 'var(--echo-text-secondary)' }}>
              No context tags recorded in this window yet.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {summary.topContexts.map(([ctx, count]) => (
                <EchoBadge key={ctx} tone="accent4">
                  {ctx} · {count}×
                </EchoBadge>
              ))}
            </div>
          )}
        </EchoCard>
      </div>

      <EchoCard variant="subtle" padding="md">
        <p className="text-xs leading-relaxed" style={{ color: 'var(--echo-text-secondary)' }}>
          Notice: This recap reflects only counts and exact words from your own entries. It does not evaluate progress, rate mood quality, or infer reasons behind your feelings.
        </p>
      </EchoCard>
    </div>
  );
}

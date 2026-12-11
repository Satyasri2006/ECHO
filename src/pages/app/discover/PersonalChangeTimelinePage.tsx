import { useMemo, useState } from 'react';
import { InkClockTimelineIcon } from '@/components/icons/HandDrawnIcons';
import { EchoBadge } from '@/components/ui/EchoBadge';
import { EchoCard } from '@/components/ui/EchoCard';
import { EmptyState, LoadingState, PageHeader } from '@/components/ui/EchoStates';
import { useEchoData } from '@/context/EchoDataContext';
import { formatShortDate } from '@/utils/formatters';

type TimelineFilter = 'all' | 'reflection' | 'state' | 'uncertainty' | 'pattern';

interface TimelineEvent {
  id: string;
  kind: Exclude<TimelineFilter, 'all'>;
  date: string;
  title: string;
  detail: string;
  tags: string[];
}

export function PersonalChangeTimelinePage() {
  const { data, loading } = useEchoData();
  const [filter, setFilter] = useState<TimelineFilter>('all');

  const events = useMemo<TimelineEvent[]>(() => {
    if (!data) return [];
    const list: TimelineEvent[] = [
      ...data.reflections.map((r) => ({
        id: r.id,
        kind: 'reflection' as const,
        date: r.createdAt,
        title: r.title || 'Reflection entry',
        detail: r.body,
        tags: [...r.stateWords, ...r.contextTags],
      })),
      ...data.states.map((s) => ({
        id: s.id,
        kind: 'state' as const,
        date: s.createdAt,
        title: `State: ${s.words.join(', ')}`,
        detail: s.note || s.sensoryTexture || 'Snapshot recorded in your own words.',
        tags: s.contextTags,
      })),
      ...data.uncertainties.map((u) => ({
        id: u.id,
        kind: 'uncertainty' as const,
        date: u.createdAt,
        title: u.question,
        detail: u.revisitNote || u.whatFeelsUnfinished || 'Held open in Uncertainty Space.',
        tags: u.contextTags,
      })),
      ...data.patterns.map((p) => ({
        id: p.id,
        kind: 'pattern' as const,
        date: p.createdAt,
        title: 'Self-noticed pattern',
        detail: p.observation,
        tags: [...p.linkedWords, ...p.contextTags],
      })),
    ];

    return list.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [data]);

  if (loading || !data) {
    return <LoadingState message="Tracing your change timeline..." />;
  }

  const filtered = filter === 'all' ? events : events.filter((e) => e.kind === filter);

  const kindLabel: Record<TimelineEvent['kind'], string> = {
    reflection: 'Reflection',
    state: 'Personal state',
    uncertainty: 'Uncertainty',
    pattern: 'Pattern note',
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Discover"
        title="Personal Change Timeline"
        description="Read back through your own words across weeks and months to see how your questions, textures, and perspectives naturally evolved."
      />

      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'all', label: 'Everything' },
            { id: 'reflection', label: 'Reflections' },
            { id: 'state', label: 'States' },
            { id: 'uncertainty', label: 'Uncertainties' },
            { id: 'pattern', label: 'Patterns' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className="rounded-full px-3.5 py-1.5 text-xs font-medium cursor-pointer transition-colors"
            style={
              filter === tab.id
                ? { backgroundColor: 'var(--echo-primary)', color: 'var(--echo-primary-ink)' }
                : {
                    backgroundColor: 'var(--echo-surface-alt)',
                    color: 'var(--echo-text-secondary)',
                    border: '1px solid var(--echo-border)',
                  }
            }
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<InkClockTimelineIcon className="h-6 w-6" />}
          title="Timeline is clear"
          description="As you record reflections, states, and open questions, your personal story will unfold here."
        />
      ) : (
        <div className="relative pl-6 sm:pl-8 space-y-5 before:content-[''] before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-px before:bg-[var(--echo-border-strong)]">
          {filtered.map((ev) => (
            <div key={ev.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[22px] sm:-left-[30px] top-5 h-3 w-3 rounded-full"
                style={{
                  backgroundColor: 'var(--echo-accent-1)',
                  border: '2px solid var(--echo-bg)',
                }}
              />
              <EchoCard padding="md" className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <EchoBadge tone="accent5">{kindLabel[ev.kind]}</EchoBadge>
                  <span className="text-xs" style={{ color: 'var(--echo-text-muted)' }}>
                    {formatShortDate(ev.date)}
                  </span>
                </div>
                <h3 className="text-lg font-medium">{ev.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--echo-text-secondary)' }}>
                  {ev.detail}
                </p>
                {ev.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {ev.tags.map((t) => (
                      <EchoBadge key={t} tone="neutral">
                        {t}
                      </EchoBadge>
                    ))}
                  </div>
                )}
              </EchoCard>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

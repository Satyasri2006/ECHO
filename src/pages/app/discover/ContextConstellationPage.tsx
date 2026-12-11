import { useMemo, useState } from 'react';
import { InkConstellationIcon } from '@/components/icons/HandDrawnIcons';
import { EchoBadge } from '@/components/ui/EchoBadge';
import { EchoCard } from '@/components/ui/EchoCard';
import { EmptyState, LoadingState, PageHeader } from '@/components/ui/EchoStates';
import { useEchoData } from '@/context/EchoDataContext';
import { formatShortDate } from '@/utils/formatters';

interface ConstellationNode {
  context: string;
  count: number;
  words: string[];
  x: number;
  y: number;
  entries: { id: string; kind: string; date: string; summary: string }[];
}

export function ContextConstellationPage() {
  const { data, loading } = useEchoData();
  const [selectedContext, setSelectedContext] = useState<string | null>(null);

  const nodes = useMemo<ConstellationNode[]>(() => {
    if (!data) return [];
    const map = new Map<
      string,
      { words: Set<string>; entries: { id: string; kind: string; date: string; summary: string }[] }
    >();

    const ensure = (ctx: string) => {
      if (!map.has(ctx)) map.set(ctx, { words: new Set(), entries: [] });
      return map.get(ctx)!;
    };

    for (const s of data.states) {
      for (const ctx of s.contextTags) {
        const bucket = ensure(ctx);
        s.words.forEach((w) => bucket.words.add(w));
        bucket.entries.push({
          id: s.id,
          kind: 'Personal state',
          date: s.createdAt,
          summary: `${s.words.join(', ')}${s.note ? ` — ${s.note}` : ''}`,
        });
      }
    }

    for (const r of data.reflections) {
      for (const ctx of r.contextTags) {
        const bucket = ensure(ctx);
        r.stateWords.forEach((w) => bucket.words.add(w));
        bucket.entries.push({
          id: r.id,
          kind: 'Reflection',
          date: r.createdAt,
          summary: r.title || r.body.slice(0, 110),
        });
      }
    }

    for (const u of data.uncertainties) {
      for (const ctx of u.contextTags) {
        const bucket = ensure(ctx);
        bucket.entries.push({
          id: u.id,
          kind: 'Uncertainty',
          date: u.createdAt,
          summary: u.question,
        });
      }
    }

    const list = Array.from(map.entries()).slice(0, 8);
    const total = list.length || 1;
    return list.map(([context, info], idx) => {
      const angle = (idx / total) * Math.PI * 2 - Math.PI / 2;
      const rx = 155;
      const ry = 105;
      return {
        context,
        count: info.entries.length,
        words: Array.from(info.words),
        x: 240 + Math.cos(angle) * rx,
        y: 165 + Math.sin(angle) * ry,
        entries: info.entries,
      };
    });
  }, [data]);

  if (loading || !data) {
    return <LoadingState message="Mapping your context constellation..." />;
  }

  const activeNode =
    nodes.find((n) => n.context === selectedContext) ?? nodes[0] ?? null;

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Discover"
        title="Context Constellation"
        description="See which places, routines, and situations appear alongside your own words. ECHO simply places your tagged moments side by side—you decide what they mean."
      />

      {nodes.length === 0 ? (
        <EmptyState
          icon={<InkConstellationIcon className="h-6 w-6" />}
          title="No contexts linked yet"
          description="Add optional context tags when recording a personal state or reflection to see them gather here."
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-12 items-start">
          {/* Interactive Constellation SVG */}
          <EchoCard padding="md" className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium" style={{ color: 'var(--echo-text-muted)' }}>
                Click any context star to inspect your recorded moments
              </span>
              <EchoBadge tone="neutral">{nodes.length} contexts</EchoBadge>
            </div>

            <div
              className="rounded-2xl overflow-hidden"
              style={{
                backgroundColor: 'var(--echo-surface-alt)',
                border: '1px solid var(--echo-border)',
              }}
            >
              <svg viewBox="0 0 480 330" className="w-full h-auto" role="img" aria-label="Interactive context constellation map">
                {/* Center anchor */}
                <circle
                  cx={240}
                  cy={165}
                  r={24}
                  fill="var(--echo-pill-bg)"
                  stroke="var(--echo-border-strong)"
                  strokeWidth={1.5}
                />
                <text
                  x={240}
                  y={169}
                  textAnchor="middle"
                  fontSize="11"
                  fill="var(--echo-text)"
                  fontWeight="600"
                >
                  You
                </text>

                {/* Connecting threads */}
                {nodes.map((node) => {
                  const isSelected = activeNode?.context === node.context;
                  return (
                    <line
                      key={`line-${node.context}`}
                      x1={240}
                      y1={165}
                      x2={node.x}
                      y2={node.y}
                      stroke={isSelected ? 'var(--echo-accent-3)' : 'var(--echo-border-strong)'}
                      strokeWidth={isSelected ? 2 : 1.1}
                      strokeDasharray={isSelected ? undefined : '4 4'}
                    />
                  );
                })}

                {/* Context nodes */}
                {nodes.map((node, idx) => {
                  const isSelected = activeNode?.context === node.context;
                  const radius = Math.min(26, 14 + node.count * 3);
                  const accent = `var(--echo-accent-${(idx % 5) + 1})`;
                  return (
                    <g
                      key={node.context}
                      className="cursor-pointer"
                      onClick={() => setSelectedContext(node.context)}
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect context ${node.context}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedContext(node.context);
                        }
                      }}
                    >
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={radius + (isSelected ? 4 : 0)}
                        fill={accent}
                        fillOpacity={isSelected ? 0.65 : 0.35}
                        stroke={isSelected ? 'var(--echo-text)' : 'var(--echo-border-strong)'}
                        strokeWidth={isSelected ? 1.8 : 1}
                      />
                      <text
                        x={node.x}
                        y={node.y + radius + 14}
                        textAnchor="middle"
                        fontSize="10.5"
                        fill="var(--echo-text)"
                        fontWeight={isSelected ? '600' : '500'}
                      >
                        {node.context}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </EchoCard>

          {/* Inspector panel */}
          {activeNode && (
            <EchoCard padding="lg" className="lg:col-span-5 space-y-4">
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-[0.14em]" style={{ color: 'var(--echo-text-muted)' }}>
                  Selected context
                </p>
                <h2 className="text-2xl font-serif-display">{activeNode.context}</h2>
                <p className="text-xs" style={{ color: 'var(--echo-text-secondary)' }}>
                  {activeNode.count} user-recorded {activeNode.count === 1 ? 'entry' : 'entries'} linked to this context.
                </p>
              </div>

              {activeNode.words.length > 0 && (
                <div className="space-y-1.5">
                  <span className="text-xs font-medium" style={{ color: 'var(--echo-text-muted)' }}>
                    Words you used here:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeNode.words.map((w) => (
                      <EchoBadge key={w} tone="accent1">
                        {w}
                      </EchoBadge>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-2.5 pt-1">
                {activeNode.entries.map((entry) => (
                  <div
                    key={entry.id}
                    className="rounded-xl p-3 space-y-1"
                    style={{
                      backgroundColor: 'var(--echo-surface-alt)',
                      border: '1px solid var(--echo-border)',
                    }}
                  >
                    <div className="flex items-center justify-between text-xs" style={{ color: 'var(--echo-text-muted)' }}>
                      <span>{entry.kind}</span>
                      <span>{formatShortDate(entry.date)}</span>
                    </div>
                    <p className="text-sm leading-relaxed">{entry.summary}</p>
                  </div>
                ))}
              </div>
            </EchoCard>
          )}
        </div>
      )}
    </div>
  );
}

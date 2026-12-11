import React, { useState } from 'react';
import { InkFlaskIcon, InkPlusIcon } from '@/components/icons/HandDrawnIcons';
import { EchoBadge } from '@/components/ui/EchoBadge';
import { EchoButton } from '@/components/ui/EchoButton';
import { EchoCard } from '@/components/ui/EchoCard';
import { EchoInput, FieldWrapper } from '@/components/ui/EchoInput';
import { EmptyState, FeedbackBanner, LoadingState, PageHeader } from '@/components/ui/EchoStates';
import { useEchoData } from '@/context/EchoDataContext';
import { formatShortDate } from '@/utils/formatters';

export function TinyChangeExperimentPage() {
  const { data, loading, addTinyChange, addTinyChangeCheckIn } = useEchoData();
  const [title, setTitle] = useState('');
  const [curiosityQuestion, setCuriosityQuestion] = useState('');
  const [rhythmLabel, setRhythmLabel] = useState('Whenever it feels natural');
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<string | null>(null);

  if (loading || !data) {
    return <LoadingState message="Loading tiny change experiments..." />;
  }

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    await addTinyChange({
      title: title.trim(),
      curiosityQuestion: curiosityQuestion.trim() || undefined,
      rhythmLabel: rhythmLabel.trim() || 'At my own pace',
    });
    setTitle('');
    setCuriosityQuestion('');
    setFeedback('Started a gentle tiny-change experiment.');
  };

  const logCheckIn = async (
    experimentId: string,
    kind: 'noticed' | 'skipped-kindly' | 'adjusted',
  ) => {
    const note = (noteDrafts[experimentId] ?? '').trim() || undefined;
    await addTinyChangeCheckIn(experimentId, { kind, note });
    setNoteDrafts((prev) => ({ ...prev, [experimentId]: '' }));
    setFeedback('Logged your check-in—skipping or adjusting counts as honest observation too.');
  };

  const kindLabel = {
    noticed: 'Noticed',
    'skipped-kindly': 'Skipped — that’s fine',
    adjusted: 'Adjusted',
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Experiment"
        title="Tiny Change Experiment"
        description="Try a small, low-stakes shift simply to observe how it feels. There are no streaks, no pass/fail scores, and skipping kindly is always welcome."
      />

      <FeedbackBanner message={feedback} onDismiss={() => setFeedback(null)} />

      <EchoCard padding="lg">
        <form onSubmit={handleCreate} className="space-y-4">
          <FieldWrapper id="tc-title" label="Small shift to explore">
            <EchoInput
              id="tc-title"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Step onto the balcony for three breaths after lunch"
            />
          </FieldWrapper>

          <div className="grid gap-4 sm:grid-cols-2">
            <FieldWrapper id="tc-question" label="What are you curious to notice?" optional>
              <EchoInput
                id="tc-question"
                value={curiosityQuestion}
                onChange={(e) => setCuriosityQuestion(e.target.value)}
                placeholder="e.g., Does afternoon transition feel gentler?"
              />
            </FieldWrapper>

            <FieldWrapper id="tc-rhythm" label="Rhythm" optional>
              <EchoInput
                id="tc-rhythm"
                value={rhythmLabel}
                onChange={(e) => setRhythmLabel(e.target.value)}
                placeholder="e.g., On weekday mornings"
              />
            </FieldWrapper>
          </div>

          <div className="flex justify-end">
            <EchoButton type="submit" disabled={!title.trim()}>
              <InkPlusIcon className="h-4 w-4" />
              Begin gentle experiment
            </EchoButton>
          </div>
        </form>
      </EchoCard>

      <section className="space-y-4">
        <h2 className="text-2xl font-serif-display">Active experiments</h2>
        {data.tinyChanges.length === 0 ? (
          <EmptyState
            icon={<InkFlaskIcon className="h-6 w-6" />}
            title="No tiny experiments running"
            description="Try any gentle shift above whenever curiosity strikes."
          />
        ) : (
          <div className="space-y-4">
            {data.tinyChanges.map((exp) => (
              <EchoCard key={exp.id} padding="md" className="space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-medium">{exp.title}</h3>
                    {exp.curiosityQuestion && (
                      <p className="text-sm mt-0.5 italic" style={{ color: 'var(--echo-text-secondary)' }}>
                        Curiosity: {exp.curiosityQuestion}
                      </p>
                    )}
                  </div>
                  <EchoBadge tone="accent4">{exp.rhythmLabel}</EchoBadge>
                </div>

                {/* Check-in composer */}
                <div className="space-y-2.5 pt-1">
                  <EchoInput
                    value={noteDrafts[exp.id] ?? ''}
                    onChange={(e) =>
                      setNoteDrafts((prev) => ({ ...prev, [exp.id]: e.target.value }))
                    }
                    placeholder="Optional check-in note (what did you notice today?)"
                    aria-label={`Check-in note for ${exp.title}`}
                  />
                  <div className="flex flex-wrap gap-2">
                    <EchoButton
                      type="button"
                      size="sm"
                      variant="primary"
                      onClick={() => logCheckIn(exp.id, 'noticed')}
                    >
                      Noticed today
                    </EchoButton>
                    <EchoButton
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => logCheckIn(exp.id, 'adjusted')}
                    >
                      Adjusted it
                    </EchoButton>
                    <EchoButton
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => logCheckIn(exp.id, 'skipped-kindly')}
                    >
                      Skipped today (that’s fine)
                    </EchoButton>
                  </div>
                </div>

                {exp.checkIns.length > 0 && (
                  <div className="space-y-2 pt-2 border-t" style={{ borderColor: 'var(--echo-border)' }}>
                    <p className="text-xs font-medium" style={{ color: 'var(--echo-text-muted)' }}>
                      Recent check-ins
                    </p>
                    <div className="space-y-1.5">
                      {exp.checkIns.slice(0, 4).map((ci) => (
                        <div
                          key={ci.id}
                          className="rounded-xl px-3 py-2 text-xs flex flex-wrap items-center gap-2"
                          style={{ backgroundColor: 'var(--echo-surface-alt)' }}
                        >
                          <EchoBadge tone={ci.kind === 'noticed' ? 'accent5' : 'neutral'}>
                            {kindLabel[ci.kind]}
                          </EchoBadge>
                          <span style={{ color: 'var(--echo-text-muted)' }}>
                            {formatShortDate(ci.date)}
                          </span>
                          {ci.note && <span className="text-sm">{ci.note}</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </EchoCard>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

import React, { useState } from 'react';
import { InkPlusIcon, InkScaleIcon } from '@/components/icons/HandDrawnIcons';
import { EchoBadge } from '@/components/ui/EchoBadge';
import { EchoButton } from '@/components/ui/EchoButton';
import { EchoCard } from '@/components/ui/EchoCard';
import { EchoDialog } from '@/components/ui/EchoDialog';
import { EchoInput, EchoTextarea, FieldWrapper } from '@/components/ui/EchoInput';
import { EmptyState, FeedbackBanner, LoadingState, PageHeader, TagInput } from '@/components/ui/EchoStates';
import { useEchoData } from '@/context/EchoDataContext';
import type { ExpectationExperiment } from '@/types/echo';
import { formatShortDate } from '@/utils/formatters';

export function ExpectationsVsRealityPage() {
  const { data, loading, addExpectation, updateExpectation } = useEchoData();
  const [situation, setSituation] = useState('');
  const [expected, setExpected] = useState('');
  const [contextTags, setContextTags] = useState<string[]>([]);
  const [revisitTarget, setRevisitTarget] = useState<ExpectationExperiment | null>(null);
  const [actualDraft, setActualDraft] = useState('');
  const [surpriseDraft, setSurpriseDraft] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  if (loading || !data) {
    return <LoadingState message="Loading expectations explorer..." />;
  }

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!situation.trim() || !expected.trim()) return;
    await addExpectation({
      situation: situation.trim(),
      expectedFeelingOrOutcome: expected.trim(),
      status: 'before',
      contextTags,
    });
    setSituation('');
    setExpected('');
    setContextTags([]);
    setFeedback('Saved what you expect—come back whenever the moment has passed.');
  };

  const openRevisit = (item: ExpectationExperiment) => {
    setRevisitTarget(item);
    setActualDraft(item.actualExperience ?? '');
    setSurpriseDraft(item.surpriseOrNuance ?? '');
  };

  const handleSaveRevisit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!revisitTarget) return;
    await updateExpectation(revisitTarget.id, {
      actualExperience: actualDraft.trim() || undefined,
      surpriseOrNuance: surpriseDraft.trim() || undefined,
      status: 'revisited',
    });
    setRevisitTarget(null);
    setFeedback('Recorded what actually unfolded beside what you expected.');
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Experiment"
        title="Expectations vs Reality Explorer"
        description="Before an event or conversation, note what you expect it might feel like. Afterward, place what actually happened beside it—purely out of curiosity, never to prove yourself wrong."
      />

      <FeedbackBanner message={feedback} onDismiss={() => setFeedback(null)} />

      <EchoCard padding="lg">
        <form onSubmit={handleCreate} className="space-y-4">
          <FieldWrapper id="exp-sit" label="Upcoming situation or moment">
            <EchoInput
              id="exp-sit"
              required
              value={situation}
              onChange={(e) => setSituation(e.target.value)}
              placeholder="e.g., Calling my sister after a busy month"
            />
          </FieldWrapper>

          <FieldWrapper id="exp-before" label="What do you expect it might feel like?">
            <EchoTextarea
              id="exp-before"
              required
              rows={3}
              value={expected}
              onChange={(e) => setExpected(e.target.value)}
              placeholder="Write down the expectation honestly..."
            />
          </FieldWrapper>

          <FieldWrapper id="exp-tags" label="Contexts" optional>
            <TagInput tags={contextTags} onChange={setContextTags} />
          </FieldWrapper>

          <div className="flex justify-end">
            <EchoButton type="submit" disabled={!situation.trim() || !expected.trim()}>
              <InkPlusIcon className="h-4 w-4" />
              Note expectation
            </EchoButton>
          </div>
        </form>
      </EchoCard>

      <section className="space-y-4">
        <h2 className="text-2xl font-serif-display">Side-by-side notes</h2>
        {data.expectations.length === 0 ? (
          <EmptyState
            icon={<InkScaleIcon className="h-6 w-6" />}
            title="No comparisons recorded yet"
            description="Record an expectation before an upcoming moment, then revisit it afterward to see what surprised you."
          />
        ) : (
          <div className="space-y-4">
            {data.expectations.map((item) => (
              <EchoCard key={item.id} padding="md" className="space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-medium">{item.situation}</h3>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--echo-text-muted)' }}>
                      Noted {formatShortDate(item.createdAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <EchoBadge tone={item.status === 'revisited' ? 'accent5' : 'accent2'}>
                      {item.status === 'revisited' ? 'Revisited' : 'Waiting to revisit'}
                    </EchoBadge>
                    <EchoButton type="button" size="sm" variant="outline" onClick={() => openRevisit(item)}>
                      {item.status === 'revisited' ? 'Edit reality note' : 'Add what happened'}
                    </EchoButton>
                  </div>
                </div>

                <div className="grid gap-3 md:grid-cols-2">
                  <div
                    className="rounded-xl p-4 space-y-1"
                    style={{
                      backgroundColor: 'var(--echo-surface-alt)',
                      border: '1px solid var(--echo-border)',
                    }}
                  >
                    <p className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--echo-text-muted)' }}>
                      Before — What I expected
                    </p>
                    <p className="text-sm leading-relaxed">{item.expectedFeelingOrOutcome}</p>
                  </div>

                  <div
                    className="rounded-xl p-4 space-y-1"
                    style={{
                      backgroundColor: 'var(--echo-surface-alt)',
                      border: '1px solid var(--echo-border)',
                    }}
                  >
                    <p className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--echo-text-muted)' }}>
                      After — What I actually noticed
                    </p>
                    <p className="text-sm leading-relaxed" style={{ color: item.actualExperience ? 'var(--echo-text)' : 'var(--echo-text-muted)' }}>
                      {item.actualExperience || 'Not revisited yet—come back whenever you want.'}
                    </p>
                  </div>
                </div>

                {item.surpriseOrNuance && (
                  <p className="text-sm italic" style={{ color: 'var(--echo-text-secondary)' }}>
                    Nuance noticed: {item.surpriseOrNuance}
                  </p>
                )}

                {item.contextTags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {item.contextTags.map((t) => (
                      <EchoBadge key={t} tone="neutral">
                        {t}
                      </EchoBadge>
                    ))}
                  </div>
                )}
              </EchoCard>
            ))}
          </div>
        )}
      </section>

      <EchoDialog
        open={Boolean(revisitTarget)}
        onClose={() => setRevisitTarget(null)}
        title="What actually unfolded?"
        description={revisitTarget?.situation}
      >
        <form onSubmit={handleSaveRevisit} className="space-y-4">
          <FieldWrapper id="rev-actual" label="What you actually experienced">
            <EchoTextarea
              id="rev-actual"
              rows={4}
              value={actualDraft}
              onChange={(e) => setActualDraft(e.target.value)}
              placeholder="Describe how it felt or unfolded in reality..."
            />
          </FieldWrapper>

          <FieldWrapper id="rev-surprise" label="Any surprise or nuance?" optional>
            <EchoInput
              id="rev-surprise"
              value={surpriseDraft}
              onChange={(e) => setSurpriseDraft(e.target.value)}
              placeholder="e.g., It was quieter than I imagined"
            />
          </FieldWrapper>

          <div className="flex justify-end gap-2">
            <EchoButton type="button" variant="ghost" onClick={() => setRevisitTarget(null)}>
              Cancel
            </EchoButton>
            <EchoButton type="submit">Save comparison</EchoButton>
          </div>
        </form>
      </EchoDialog>
    </div>
  );
}

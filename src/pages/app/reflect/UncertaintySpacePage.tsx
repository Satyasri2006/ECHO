import React, { useState } from 'react';
import { InkPlusIcon, InkQuestionIcon } from '@/components/icons/HandDrawnIcons';
import { EchoBadge } from '@/components/ui/EchoBadge';
import { EchoButton } from '@/components/ui/EchoButton';
import { EchoCard } from '@/components/ui/EchoCard';
import { EchoInput, EchoSelect, EchoTextarea, FieldWrapper } from '@/components/ui/EchoInput';
import { EmptyState, FeedbackBanner, LoadingState, PageHeader, TagInput } from '@/components/ui/EchoStates';
import { useEchoData } from '@/context/EchoDataContext';
import type { UncertaintyStatus } from '@/types/echo';
import { formatShortDate } from '@/utils/formatters';

const STATUS_LABELS: Record<UncertaintyStatus, string> = {
  'sitting-with-it': 'Sitting with this',
  shifting: 'Shifting gently',
  'okay-not-knowing': 'Okay not knowing yet',
  'found-my-clarity': 'Found my own clarity',
};

export function UncertaintySpacePage() {
  const { data, loading, addUncertainty, updateUncertainty } = useEchoData();
  const [question, setQuestion] = useState('');
  const [whatFeelsUnfinished, setWhatFeelsUnfinished] = useState('');
  const [status, setStatus] = useState<UncertaintyStatus>('sitting-with-it');
  const [contextTags, setContextTags] = useState<string[]>([]);
  const [revisitDrafts, setRevisitDrafts] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<string | null>(null);

  if (loading || !data) {
    return <LoadingState message="Opening your uncertainty space..." />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    await addUncertainty({
      question: question.trim(),
      whatFeelsUnfinished: whatFeelsUnfinished.trim() || undefined,
      status,
      contextTags,
    });
    setQuestion('');
    setWhatFeelsUnfinished('');
    setContextTags([]);
    setFeedback('Saved your open question—no rush to resolve it.');
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Reflect"
        title="Uncertainty Space"
        description="Not every feeling or question needs an immediate answer. Keep open questions, mixed feelings, and in-between moments without forcing closure."
      />

      <FeedbackBanner message={feedback} onDismiss={() => setFeedback(null)} />

      <EchoCard padding="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <FieldWrapper id="unc-question" label="What feels open or unresolved right now?">
            <EchoInput
              id="unc-question"
              required
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="e.g., How much quiet vs social time do I actually want this winter?"
            />
          </FieldWrapper>

          <FieldWrapper id="unc-unfinished" label="What pulls in different directions?" optional>
            <EchoTextarea
              id="unc-unfinished"
              rows={3}
              value={whatFeelsUnfinished}
              onChange={(e) => setWhatFeelsUnfinished(e.target.value)}
              placeholder="Describe the tension or ambiguity if helpful..."
            />
          </FieldWrapper>

          <div className="grid gap-4 sm:grid-cols-2">
            <FieldWrapper id="unc-status" label="How are you holding it right now?">
              <EchoSelect
                id="unc-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as UncertaintyStatus)}
              >
                {Object.entries(STATUS_LABELS).map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </EchoSelect>
            </FieldWrapper>

            <FieldWrapper id="unc-tags" label="Related contexts" optional>
              <TagInput tags={contextTags} onChange={setContextTags} />
            </FieldWrapper>
          </div>

          <div className="flex justify-end">
            <EchoButton type="submit" disabled={!question.trim()}>
              <InkPlusIcon className="h-4 w-4" />
              Hold this question
            </EchoButton>
          </div>
        </form>
      </EchoCard>

      <section className="space-y-4">
        <h2 className="text-2xl font-serif-display">Questions held here</h2>
        {data.uncertainties.length === 0 ? (
          <EmptyState
            icon={<InkQuestionIcon className="h-6 w-6" />}
            title="Nothing waiting here yet"
            description="Whenever you want to park an open question without solving it on the spot, add it above."
          />
        ) : (
          <div className="space-y-4">
            {data.uncertainties.map((item) => (
              <EchoCard key={item.id} padding="md" className="space-y-3.5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1 flex-1 min-w-0">
                    <h3 className="text-lg font-medium">{item.question}</h3>
                    <p className="text-xs" style={{ color: 'var(--echo-text-muted)' }}>
                      Opened {formatShortDate(item.createdAt)}
                    </p>
                  </div>

                  <EchoSelect
                    aria-label="Update uncertainty status"
                    value={item.status}
                    onChange={(e) => {
                      void updateUncertainty(item.id, {
                        status: e.target.value as UncertaintyStatus,
                      });
                      setFeedback('Updated how you are holding this question.');
                    }}
                    className="w-auto min-w-[180px]"
                  >
                    {Object.entries(STATUS_LABELS).map(([k, label]) => (
                      <option key={k} value={k}>
                        {label}
                      </option>
                    ))}
                  </EchoSelect>
                </div>

                {item.whatFeelsUnfinished && (
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--echo-text-secondary)' }}>
                    {item.whatFeelsUnfinished}
                  </p>
                )}

                {item.revisitNote && (
                  <div
                    className="rounded-xl p-3 text-sm"
                    style={{
                      backgroundColor: 'var(--echo-surface-alt)',
                      border: '1px solid var(--echo-border)',
                    }}
                  >
                    <span className="text-xs font-medium block mb-1" style={{ color: 'var(--echo-text-muted)' }}>
                      Your later note:
                    </span>
                    {item.revisitNote}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-1.5">
                  <EchoBadge tone="accent1">{STATUS_LABELS[item.status]}</EchoBadge>
                  {item.contextTags.map((t) => (
                    <EchoBadge key={t} tone="neutral">
                      {t}
                    </EchoBadge>
                  ))}
                </div>

                <div className="flex gap-2 pt-1">
                  <EchoInput
                    value={revisitDrafts[item.id] ?? ''}
                    onChange={(e) =>
                      setRevisitDrafts((prev) => ({ ...prev, [item.id]: e.target.value }))
                    }
                    placeholder="Add a gentle update note whenever something shifts..."
                    aria-label="Add revisit note"
                  />
                  <EchoButton
                    type="button"
                    variant="outline"
                    disabled={!(revisitDrafts[item.id] ?? '').trim()}
                    onClick={() => {
                      const nextNote = (revisitDrafts[item.id] ?? '').trim();
                      if (!nextNote) return;
                      void updateUncertainty(item.id, { revisitNote: nextNote });
                      setRevisitDrafts((prev) => ({ ...prev, [item.id]: '' }));
                      setFeedback('Added your update note.');
                    }}
                  >
                    Save note
                  </EchoButton>
                </div>
              </EchoCard>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

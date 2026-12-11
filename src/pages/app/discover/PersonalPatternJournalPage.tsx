import React, { useState } from 'react';
import { InkFeatherIcon, InkPlusIcon, InkTrashIcon } from '@/components/icons/HandDrawnIcons';
import { EchoBadge } from '@/components/ui/EchoBadge';
import { EchoButton } from '@/components/ui/EchoButton';
import { EchoCard } from '@/components/ui/EchoCard';
import { EchoInput, EchoSelect, EchoTextarea, FieldWrapper } from '@/components/ui/EchoInput';
import { EmptyState, FeedbackBanner, LoadingState, PageHeader, TagInput } from '@/components/ui/EchoStates';
import { useEchoData } from '@/context/EchoDataContext';
import type { PatternConfidence } from '@/types/echo';
import { formatShortDate } from '@/utils/formatters';

const CONFIDENCE_LABELS: Record<PatternConfidence, string> = {
  'just-a-hunch': 'Just a hunch',
  'noticing-often': 'Noticing often',
  'feels-clear': 'Feels clear to me',
};

export function PersonalPatternJournalPage() {
  const { data, loading, addPattern, deletePattern } = useEchoData();
  const [observation, setObservation] = useState('');
  const [confidence, setConfidence] = useState<PatternConfidence>('just-a-hunch');
  const [linkedWordsRaw, setLinkedWordsRaw] = useState('');
  const [contextTags, setContextTags] = useState<string[]>([]);
  const [personalCaveat, setPersonalCaveat] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  if (loading || !data) {
    return <LoadingState message="Loading your pattern journal..." />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!observation.trim()) return;
    const linkedWords = linkedWordsRaw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    await addPattern({
      observation: observation.trim(),
      confidence,
      linkedWords,
      contextTags,
      personalCaveat: personalCaveat.trim() || undefined,
    });
    setObservation('');
    setLinkedWordsRaw('');
    setContextTags([]);
    setPersonalCaveat('');
    setFeedback('Saved your self-authored pattern observation.');
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Discover"
        title="Personal Pattern Journal"
        description="Write down rhythms or connections you personally recognise—not algorithms guessing about your life. Include exceptions and caveats freely."
      />

      <FeedbackBanner message={feedback} onDismiss={() => setFeedback(null)} />

      <EchoCard padding="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <FieldWrapper id="pat-obs" label="What have you noticed about yourself lately?">
            <EchoTextarea
              id="pat-obs"
              required
              rows={3}
              value={observation}
              onChange={(e) => setObservation(e.target.value)}
              placeholder="e.g., My evenings feel noticeably calmer when I step outside around dusk."
            />
          </FieldWrapper>

          <div className="grid gap-4 sm:grid-cols-2">
            <FieldWrapper id="pat-conf" label="How tentative does this feel?">
              <EchoSelect
                id="pat-conf"
                value={confidence}
                onChange={(e) => setConfidence(e.target.value as PatternConfidence)}
              >
                {Object.entries(CONFIDENCE_LABELS).map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </EchoSelect>
            </FieldWrapper>

            <FieldWrapper id="pat-words" label="Associated words" optional>
              <EchoInput
                id="pat-words"
                value={linkedWordsRaw}
                onChange={(e) => setLinkedWordsRaw(e.target.value)}
                placeholder="e.g., grounded, unhurried"
              />
            </FieldWrapper>
          </div>

          <FieldWrapper id="pat-caveat" label="Exceptions or personal caveats" optional>
            <EchoInput
              id="pat-caveat"
              value={personalCaveat}
              onChange={(e) => setPersonalCaveat(e.target.value)}
              placeholder="e.g., Not a strict rule—travel weeks are different."
            />
          </FieldWrapper>

          <FieldWrapper id="pat-tags" label="Contexts" optional>
            <TagInput tags={contextTags} onChange={setContextTags} />
          </FieldWrapper>

          <div className="flex justify-end">
            <EchoButton type="submit" disabled={!observation.trim()}>
              <InkPlusIcon className="h-4 w-4" />
              Record observation
            </EchoButton>
          </div>
        </form>
      </EchoCard>

      <section className="space-y-4">
        <h2 className="text-2xl font-serif-display">Your recorded patterns</h2>
        {data.patterns.length === 0 ? (
          <EmptyState
            icon={<InkFeatherIcon className="h-6 w-6" />}
            title="No pattern notes yet"
            description="Only patterns you write and claim for yourself appear here."
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {data.patterns.map((pat) => (
              <EchoCard key={pat.id} padding="md" className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <EchoBadge tone="accent4">{CONFIDENCE_LABELS[pat.confidence]}</EchoBadge>
                  <div className="flex items-center gap-2">
                    <span className="text-xs" style={{ color: 'var(--echo-text-muted)' }}>
                      {formatShortDate(pat.createdAt)}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        void deletePattern(pat.id);
                        setFeedback('Removed pattern note.');
                      }}
                      aria-label="Delete pattern observation"
                      className="p-1 opacity-60 hover:opacity-100 cursor-pointer"
                    >
                      <InkTrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <p className="text-sm sm:text-base leading-relaxed">{pat.observation}</p>

                {pat.personalCaveat && (
                  <p className="text-xs italic" style={{ color: 'var(--echo-text-secondary)' }}>
                    Note to self: {pat.personalCaveat}
                  </p>
                )}

                {(pat.linkedWords.length > 0 || pat.contextTags.length > 0) && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {pat.linkedWords.map((w) => (
                      <EchoBadge key={w} tone="accent2">
                        {w}
                      </EchoBadge>
                    ))}
                    {pat.contextTags.map((t) => (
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
    </div>
  );
}

import React, { useState } from 'react';
import {
  InkCapsuleIcon,
  InkLockIcon,
  InkPlusIcon,
  InkUnlockIcon,
} from '@/components/icons/HandDrawnIcons';
import { EchoBadge } from '@/components/ui/EchoBadge';
import { EchoButton } from '@/components/ui/EchoButton';
import { EchoCard } from '@/components/ui/EchoCard';
import { EchoInput, EchoTextarea, FieldWrapper } from '@/components/ui/EchoInput';
import { EmptyState, FeedbackBanner, LoadingState, PageHeader } from '@/components/ui/EchoStates';
import { InteractiveArtAccent } from '@/components/ui/InteractiveArtAccent';
import { useEchoData } from '@/context/EchoDataContext';
import { formatShortDate } from '@/utils/formatters';

export function EmotionalTimeCapsulePage() {
  const { data, loading, addCapsule, openCapsule } = useEchoData();
  const [title, setTitle] = useState('');
  const [unlockDate, setUnlockDate] = useState('2027-06-01');
  const [letter, setLetter] = useState('');
  const [presentWordsRaw, setPresentWordsRaw] = useState('');
  const [afterNoteDrafts, setAfterNoteDrafts] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<string | null>(null);

  if (loading || !data) {
    return <LoadingState message="Checking your time capsules..." />;
  }

  const todayStr = new Date().toISOString().slice(0, 10);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !letter.trim()) return;
    const presentWords = presentWordsRaw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    await addCapsule({
      title: title.trim(),
      unlockDate,
      letter: letter.trim(),
      presentWords,
    });
    setTitle('');
    setLetter('');
    setPresentWordsRaw('');
    setFeedback(`Sealed time capsule until ${formatShortDate(unlockDate)}.`);
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Revisit"
        title="Emotional Time Capsule"
        description="Write a quiet letter or snapshot to your future self. Sealed capsules remain veiled until their date arrives (or you choose to unseal them)."
        actions={
          <InteractiveArtAccent
            src="/assets/echo-capsule-art.jpg"
            alt="Delicate glass hourglass and sealed botanical letter illustration"
            whisperText="Held for later"
            size="sm"
          />
        }
      />

      <FeedbackBanner message={feedback} onDismiss={() => setFeedback(null)} />

      <EchoCard padding="lg">
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <FieldWrapper id="cap-title" label="Capsule title">
              <EchoInput
                id="cap-title"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Note from mid-winter"
              />
            </FieldWrapper>

            <FieldWrapper id="cap-date" label="Date to open">
              <EchoInput
                id="cap-date"
                type="date"
                required
                value={unlockDate}
                onChange={(e) => setUnlockDate(e.target.value)}
              />
            </FieldWrapper>
          </div>

          <FieldWrapper id="cap-words" label="Words describing right now" optional>
            <EchoInput
              id="cap-words"
              value={presentWordsRaw}
              onChange={(e) => setPresentWordsRaw(e.target.value)}
              placeholder="e.g., curious, unhurried, in-between"
            />
          </FieldWrapper>

          <FieldWrapper id="cap-letter" label="Letter to your future self">
            <EchoTextarea
              id="cap-letter"
              required
              rows={4}
              value={letter}
              onChange={(e) => setLetter(e.target.value)}
              placeholder="What feels true today that you would like to remember later?"
            />
          </FieldWrapper>

          <div className="flex justify-end">
            <EchoButton type="submit" disabled={!title.trim() || !letter.trim()}>
              <InkPlusIcon className="h-4 w-4" />
              Seal time capsule
            </EchoButton>
          </div>
        </form>
      </EchoCard>

      <section className="space-y-4">
        <h2 className="text-2xl font-serif-display">Your capsules</h2>
        {data.capsules.length === 0 ? (
          <EmptyState
            icon={<InkCapsuleIcon className="h-6 w-6" />}
            title="No time capsules yet"
            description="Seal a note for a future season above."
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {data.capsules.map((cap) => {
              const readyByDate = cap.unlockDate <= todayStr;
              const isOpen = Boolean(cap.openedAt);

              return (
                <EchoCard key={cap.id} padding="md" className="space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-medium">{cap.title}</h3>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--echo-text-muted)' }}>
                        Written {formatShortDate(cap.createdAt)} · Unlocks {formatShortDate(cap.unlockDate)}
                      </p>
                    </div>
                    <EchoBadge tone={isOpen ? 'accent5' : readyByDate ? 'accent2' : 'neutral'}>
                      {isOpen ? (
                        <>
                          <InkUnlockIcon className="h-3.5 w-3.5" /> Opened
                        </>
                      ) : (
                        <>
                          <InkLockIcon className="h-3.5 w-3.5" /> {readyByDate ? 'Ready to open' : 'Sealed'}
                        </>
                      )}
                    </EchoBadge>
                  </div>

                  {cap.presentWords.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {cap.presentWords.map((w) => (
                        <EchoBadge key={w} tone="accent1">
                          {w}
                        </EchoBadge>
                      ))}
                    </div>
                  )}

                  {isOpen ? (
                    <div className="space-y-3">
                      <div
                        className="rounded-xl p-4 text-sm leading-relaxed whitespace-pre-line"
                        style={{
                          backgroundColor: 'var(--echo-surface-alt)',
                          border: '1px solid var(--echo-border)',
                        }}
                      >
                        {cap.letter}
                      </div>

                      {cap.reflectionAfterOpening ? (
                        <p className="text-xs italic" style={{ color: 'var(--echo-text-secondary)' }}>
                          After opening: {cap.reflectionAfterOpening}
                        </p>
                      ) : (
                        <div className="flex gap-2">
                          <EchoInput
                            value={afterNoteDrafts[cap.id] ?? ''}
                            onChange={(e) =>
                              setAfterNoteDrafts((prev) => ({ ...prev, [cap.id]: e.target.value }))
                            }
                            placeholder="What feels different reading this now? (optional)"
                            aria-label="Reflection after opening capsule"
                          />
                          <EchoButton
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              const note = (afterNoteDrafts[cap.id] ?? '').trim();
                              if (!note) return;
                              void openCapsule(cap.id, note);
                              setFeedback('Saved your note after opening.');
                            }}
                          >
                            Save
                          </EchoButton>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div
                      className="rounded-xl p-5 text-center space-y-3"
                      style={{
                        backgroundColor: 'var(--echo-surface-alt)',
                        border: '1px dashed var(--echo-border-strong)',
                      }}
                    >
                      <p className="text-sm" style={{ color: 'var(--echo-text-secondary)' }}>
                        {readyByDate
                          ? 'Its unlock date has arrived. Open whenever you feel ready.'
                          : `Sealed quietly until ${formatShortDate(cap.unlockDate)}.`}
                      </p>
                      <EchoButton
                        type="button"
                        size="sm"
                        variant={readyByDate ? 'primary' : 'outline'}
                        onClick={() => {
                          void openCapsule(cap.id);
                          setFeedback(`Unsealed "${cap.title}".`);
                        }}
                      >
                        {readyByDate ? 'Open capsule' : 'Unseal early'}
                      </EchoButton>
                    </div>
                  )}
                </EchoCard>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

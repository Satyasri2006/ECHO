import React, { useState } from 'react';
import { InkCompassIcon, InkPlusIcon, InkSparkleIcon } from '@/components/icons/HandDrawnIcons';
import { EchoBadge } from '@/components/ui/EchoBadge';
import { EchoButton } from '@/components/ui/EchoButton';
import { EchoCard } from '@/components/ui/EchoCard';
import { EchoDialog } from '@/components/ui/EchoDialog';
import { EchoInput, EchoSelect, EchoTextarea, FieldWrapper } from '@/components/ui/EchoInput';
import { EmptyState, FeedbackBanner, LoadingState, PageHeader, TagInput } from '@/components/ui/EchoStates';
import { useEchoData } from '@/context/EchoDataContext';
import type { PersonalStateEntry } from '@/types/echo';
import { formatDateTime } from '@/utils/formatters';

const SUGGESTED_WORDS = [
  'unhurried',
  'curious',
  'foggy',
  'grounded',
  'stretched thin',
  'hopeful',
  'in-between',
  'restless',
  'relieved',
  'quiet',
  'tender',
  'attentive',
];

export function PersonalStateExplorerPage() {
  const { data, loading, addState } = useEchoData();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [customWord, setCustomWord] = useState('');
  const [sensoryTexture, setSensoryTexture] = useState('');
  const [energyPace, setEnergyPace] = useState<PersonalStateEntry['energyPace'] | ''>('');
  const [claritySense, setClaritySense] = useState<PersonalStateEntry['claritySense'] | ''>('');
  const [contextTags, setContextTags] = useState<string[]>([]);
  const [note, setNote] = useState('');
  const [filterWord, setFilterWord] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  if (loading || !data) {
    return <LoadingState message="Loading your personal state archive..." />;
  }

  const toggleWord = (word: string) => {
    setSelectedWords((prev) =>
      prev.includes(word) ? prev.filter((w) => w !== word) : [...prev, word],
    );
  };

  const addCustomWord = () => {
    const clean = customWord.trim().toLowerCase();
    if (!clean) return;
    if (!selectedWords.includes(clean)) {
      setSelectedWords((prev) => [...prev, clean]);
    }
    setCustomWord('');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const wordsToSave =
      selectedWords.length > 0 ? selectedWords : ['present'];
    await addState({
      words: wordsToSave,
      sensoryTexture: sensoryTexture.trim() || undefined,
      energyPace: energyPace || undefined,
      claritySense: claritySense || undefined,
      contextTags,
      note: note.trim() || undefined,
    });
    setSelectedWords([]);
    setCustomWord('');
    setSensoryTexture('');
    setEnergyPace('');
    setClaritySense('');
    setContextTags([]);
    setNote('');
    setDialogOpen(false);
    setFeedback('Saved your personal state snapshot as you described it.');
  };

  const allWords = Array.from(new Set(data.states.flatMap((s) => s.words)));
  const visibleStates = filterWord
    ? data.states.filter((s) => s.words.includes(filterWord))
    : data.states;

  return (
    <div>
      <PageHeader
        eyebrow="Explore"
        title="Personal State Explorer"
        description="Describe what is present in your own language—words, textures, pace, and context. Skip any field that does not fit right now."
        actions={
          <EchoButton onClick={() => setDialogOpen(true)}>
            <InkPlusIcon className="h-4 w-4" />
            Record a personal state
          </EchoButton>
        }
      />

      <FeedbackBanner message={feedback} onDismiss={() => setFeedback(null)} />

      {allWords.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="text-xs font-medium mr-1" style={{ color: 'var(--echo-text-muted)' }}>
            Filter by your words:
          </span>
          <button
            type="button"
            onClick={() => setFilterWord('')}
            className="rounded-full px-3 py-1 text-xs cursor-pointer transition-colors"
            style={
              filterWord === ''
                ? { backgroundColor: 'var(--echo-primary)', color: 'var(--echo-primary-ink)' }
                : { backgroundColor: 'var(--echo-surface-alt)', color: 'var(--echo-text-secondary)' }
            }
          >
            All ({data.states.length})
          </button>
          {allWords.map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setFilterWord(w === filterWord ? '' : w)}
              className="rounded-full px-3 py-1 text-xs cursor-pointer transition-colors"
              style={
                filterWord === w
                  ? { backgroundColor: 'var(--echo-primary)', color: 'var(--echo-primary-ink)' }
                  : {
                      backgroundColor: 'var(--echo-surface-alt)',
                      color: 'var(--echo-text-secondary)',
                      border: '1px solid var(--echo-border)',
                    }
              }
            >
              {w}
            </button>
          ))}
        </div>
      )}

      {visibleStates.length === 0 ? (
        <EmptyState
          icon={<InkCompassIcon className="h-6 w-6" />}
          title="No personal states recorded yet"
          description="Whenever you want to capture how a moment feels—whether calm, foggy, or mixed—your snapshots will appear here."
          actionLabel="Record a personal state"
          onAction={() => setDialogOpen(true)}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {visibleStates.map((entry) => (
            <EchoCard key={entry.id} padding="md" className="space-y-3.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {entry.words.map((word) => (
                    <EchoBadge key={word} tone="accent1">
                      {word}
                    </EchoBadge>
                  ))}
                </div>
                <span className="text-xs shrink-0" style={{ color: 'var(--echo-text-muted)' }}>
                  {formatDateTime(entry.createdAt)}
                </span>
              </div>

              {entry.sensoryTexture && (
                <p className="text-xs italic flex items-center gap-1.5" style={{ color: 'var(--echo-text-secondary)' }}>
                  <InkSparkleIcon className="h-4 w-4 shrink-0 opacity-80" />
                  “{entry.sensoryTexture}”
                </p>
              )}

              {entry.note && (
                <p className="text-sm leading-relaxed" style={{ color: 'var(--echo-text)' }}>
                  {entry.note}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {entry.energyPace && (
                  <EchoBadge tone="accent4">Pace: {entry.energyPace}</EchoBadge>
                )}
                {entry.claritySense && (
                  <EchoBadge tone="accent5">Clarity: {entry.claritySense}</EchoBadge>
                )}
                {entry.contextTags.map((tag) => (
                  <EchoBadge key={tag} tone="neutral">
                    {tag}
                  </EchoBadge>
                ))}
              </div>
            </EchoCard>
          ))}
        </div>
      )}

      <EchoDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        title="Record a personal state"
        description="Nothing here is rated as good or bad. Choose or invent any words that feel honest, and skip whatever you don't want to fill in."
      >
        <form onSubmit={handleSave} className="space-y-5">
          <div className="space-y-2">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-medium">Words that fit right now</span>
              <span className="text-xs" style={{ color: 'var(--echo-text-muted)' }}>
                Select or write your own
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_WORDS.map((word) => {
                const active = selectedWords.includes(word);
                return (
                  <button
                    key={word}
                    type="button"
                    onClick={() => toggleWord(word)}
                    aria-pressed={active}
                    className="rounded-full px-3 py-1 text-xs transition-all cursor-pointer"
                    style={
                      active
                        ? { backgroundColor: 'var(--echo-primary)', color: 'var(--echo-primary-ink)' }
                        : {
                            backgroundColor: 'var(--echo-surface-alt)',
                            color: 'var(--echo-text-secondary)',
                            border: '1px solid var(--echo-border)',
                          }
                    }
                  >
                    {word}
                  </button>
                );
              })}
            </div>
            <div className="flex gap-2 pt-1">
              <EchoInput
                value={customWord}
                onChange={(e) => setCustomWord(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addCustomWord();
                  }
                }}
                placeholder="Add your own word..."
                aria-label="Add custom feeling word"
              />
              <EchoButton type="button" variant="outline" onClick={addCustomWord} disabled={!customWord.trim()}>
                Add
              </EchoButton>
            </div>
          </div>

          <FieldWrapper id="state-texture" label="Sensory texture or image" optional>
            <EchoInput
              id="state-texture"
              value={sensoryTexture}
              onChange={(e) => setSensoryTexture(e.target.value)}
              placeholder="e.g., Warm tea steam against cool window glass"
            />
          </FieldWrapper>

          <div className="grid gap-4 sm:grid-cols-2">
            <FieldWrapper id="state-pace" label="Inner pace" optional>
              <EchoSelect
                id="state-pace"
                value={energyPace}
                onChange={(e) => setEnergyPace(e.target.value as PersonalStateEntry['energyPace'] | '')}
              >
                <option value="">Skip this field</option>
                <option value="still">Still</option>
                <option value="gentle">Gentle</option>
                <option value="steady">Steady</option>
                <option value="restless">Restless</option>
                <option value="full">Full</option>
              </EchoSelect>
            </FieldWrapper>

            <FieldWrapper id="state-clarity" label="Sense of clarity" optional>
              <EchoSelect
                id="state-clarity"
                value={claritySense}
                onChange={(e) => setClaritySense(e.target.value as PersonalStateEntry['claritySense'] | '')}
              >
                <option value="">Skip this field</option>
                <option value="misty">Misty</option>
                <option value="shifting">Shifting</option>
                <option value="open">Open</option>
                <option value="clear">Clear</option>
              </EchoSelect>
            </FieldWrapper>
          </div>

          <FieldWrapper id="state-context" label="Context or setting" optional>
            <TagInput tags={contextTags} onChange={setContextTags} />
          </FieldWrapper>

          <FieldWrapper id="state-note" label="Anything else to remember?" optional>
            <EchoTextarea
              id="state-note"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Only what you feel like writing..."
            />
          </FieldWrapper>

          <div className="flex justify-end gap-2 pt-2">
            <EchoButton type="button" variant="ghost" onClick={() => setDialogOpen(false)}>
              Cancel
            </EchoButton>
            <EchoButton type="submit">Save snapshot</EchoButton>
          </div>
        </form>
      </EchoDialog>
    </div>
  );
}

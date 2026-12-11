import React, { useState } from 'react';
import {
  InkJournalIcon,
  InkSearchIcon,
  InkSparkleIcon,
  InkTrashIcon,
} from '@/components/icons/HandDrawnIcons';
import { EchoBadge } from '@/components/ui/EchoBadge';
import { EchoButton } from '@/components/ui/EchoButton';
import { EchoCard } from '@/components/ui/EchoCard';
import { EchoInput, EchoTextarea, FieldWrapper } from '@/components/ui/EchoInput';
import { EmptyState, FeedbackBanner, LoadingState, PageHeader, TagInput } from '@/components/ui/EchoStates';
import { InteractiveArtAccent } from '@/components/ui/InteractiveArtAccent';
import { useEchoData } from '@/context/EchoDataContext';
import { aiCompanionService } from '@/services/aiCompanionService';
import { formatDateTime } from '@/utils/formatters';

const OPTIONAL_PROMPTS = [
  'What felt quiet or unhurried in the last 24 hours?',
  'Is there something you are carrying that does not need to be solved tonight?',
  'What changed slightly when you stepped into a different room or pace?',
  'What felt honest to admit to yourself today?',
];

export function FreeReflectionJournalPage() {
  const { data, loading, addReflection, deleteReflection } = useEchoData();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [promptIndex, setPromptIndex] = useState<number | null>(0);
  const [contextTags, setContextTags] = useState<string[]>([]);
  const [stateWordsRaw, setStateWordsRaw] = useState('');
  const [search, setSearch] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [aiSuggestions, setAiSuggestions] = useState<Record<string, string>>({});
  const [aiLoadingId, setAiLoadingId] = useState<string | null>(null);

  if (loading || !data) {
    return <LoadingState message="Opening your reflection journal..." />;
  }

  const aiStatus = aiCompanionService.getStatus();
  const activePrompt =
    data.preferences.showOptionalPrompts && promptIndex !== null
      ? OPTIONAL_PROMPTS[promptIndex]
      : undefined;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim()) return;
    const stateWords = stateWordsRaw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    await addReflection({
      title: title.trim() || undefined,
      body: body.trim(),
      promptUsed: activePrompt,
      contextTags,
      stateWords,
    });
    setTitle('');
    setBody('');
    setContextTags([]);
    setStateWordsRaw('');
    setFeedback('Reflection saved to your journal.');
  };

  const filteredReflections = data.reflections.filter((item) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      (item.title ?? '').toLowerCase().includes(q) ||
      item.body.toLowerCase().includes(q) ||
      item.contextTags.some((t) => t.toLowerCase().includes(q)) ||
      item.stateWords.some((w) => w.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Reflect"
        title="Free Reflection Journal"
        description="Write openly in your own voice. Prompts, titles, tags, and feelings are all optional—only your words matter here."
      />

      <FeedbackBanner message={feedback} onDismiss={() => setFeedback(null)} />

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Writing Composer */}
        <EchoCard padding="lg" className="lg:col-span-7 space-y-5">
          {data.preferences.showOptionalPrompts && (
            <div
              className="rounded-2xl p-4 space-y-2"
              style={{
                backgroundColor: 'var(--echo-surface-alt)',
                border: '1px solid var(--echo-border)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium" style={{ color: 'var(--echo-text-muted)' }}>
                  Optional gentle prompt
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setPromptIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % OPTIONAL_PROMPTS.length,
                      )
                    }
                    className="text-xs underline cursor-pointer"
                    style={{ color: 'var(--echo-text-secondary)' }}
                  >
                    Try another
                  </button>
                  {promptIndex !== null && (
                    <button
                      type="button"
                      onClick={() => setPromptIndex(null)}
                      className="text-xs underline cursor-pointer"
                      style={{ color: 'var(--echo-text-muted)' }}
                    >
                      Skip prompt
                    </button>
                  )}
                </div>
              </div>
              <p className="text-sm italic" style={{ color: 'var(--echo-text)' }}>
                {activePrompt ?? 'Writing freely with no prompt.'}
              </p>
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-4">
            <FieldWrapper id="ref-title" label="Title" optional>
              <EchoInput
                id="ref-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Give this reflection a quiet heading, or leave blank"
              />
            </FieldWrapper>

            <FieldWrapper id="ref-body" label="Your reflection">
              <EchoTextarea
                id="ref-body"
                required
                rows={7}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Write whatever feels present, unfinished, or ordinary..."
              />
            </FieldWrapper>

            <FieldWrapper
              id="ref-words"
              label="Words present for you"
              optional
              hint="Comma-separated in your own vocabulary (e.g., unhurried, hesitant)"
            >
              <EchoInput
                id="ref-words"
                value={stateWordsRaw}
                onChange={(e) => setStateWordsRaw(e.target.value)}
                placeholder="e.g., curious, quiet"
              />
            </FieldWrapper>

            <FieldWrapper id="ref-context" label="Context tags" optional>
              <TagInput tags={contextTags} onChange={setContextTags} />
            </FieldWrapper>

            <div className="flex justify-end pt-1">
              <EchoButton type="submit" disabled={!body.trim()}>
                Keep reflection
              </EchoButton>
            </div>
          </form>
        </EchoCard>

        {/* Optional AI Companion Boundary Card */}
        <div className="lg:col-span-5 space-y-4">
          <EchoCard variant="subtle" padding="md" className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <InkSparkleIcon className="h-5 w-5" />
                <h2 className="text-base font-medium">Optional AI Reflection Companion</h2>
              </div>
              <EchoBadge tone={data.preferences.ai.enabled ? 'accent4' : 'neutral'}>
                {data.preferences.ai.enabled ? 'Opted in' : 'Off by default'}
              </EchoBadge>
            </div>

            <div className="flex items-center gap-3.5">
              <InteractiveArtAccent
                src="/assets/echo-journal-art.jpg"
                alt="Minimalist journal and tea illustration"
                whisperText="Your own voice first"
                size="sm"
              />
              <div
                className="rounded-xl p-3 text-xs leading-relaxed space-y-1.5 flex-1"
                style={{
                  backgroundColor: 'var(--echo-surface)',
                  border: '1px solid var(--echo-border)',
                  color: 'var(--echo-text-secondary)',
                }}
              >
                <p>
                  <strong>User-recorded facts vs AI suggestions:</strong> Everything you write is stored strictly as your own record.
                </p>
                <p>{aiStatus.note}</p>
              </div>
            </div>
          </EchoCard>

          {/* Search box */}
          <EchoCard padding="md" className="space-y-3">
            <div className="relative">
              <InkSearchIcon
                className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 opacity-65 pointer-events-none"
              />
              <EchoInput
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search your reflections or tags..."
                className="pl-10"
                aria-label="Search reflections"
              />
            </div>
            <p className="text-xs" style={{ color: 'var(--echo-text-muted)' }}>
              Showing {filteredReflections.length} of {data.reflections.length} reflections
            </p>
          </EchoCard>
        </div>
      </div>

      {/* Past Reflections */}
      <section className="space-y-4">
        <h2 className="text-2xl font-serif-display">Recorded reflections</h2>
        {filteredReflections.length === 0 ? (
          <EmptyState
            icon={<InkJournalIcon className="h-6 w-6" />}
            title={search ? 'No matching reflections found' : 'No reflections saved yet'}
            description={
              search
                ? 'Try a different keyword or clear the search box.'
                : 'When you write your first reflection above, it will rest calmly here.'
            }
          />
        ) : (
          <div className="space-y-4">
            {filteredReflections.map((item) => (
              <EchoCard key={item.id} padding="md" className="space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-medium">{item.title || 'Untitled reflection'}</h3>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--echo-text-muted)' }}>
                      User-recorded reflection · {formatDateTime(item.createdAt)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      void deleteReflection(item.id);
                      setFeedback('Removed reflection from your journal.');
                    }}
                    aria-label={`Delete reflection ${item.title || ''}`}
                    className="rounded-lg p-2 opacity-60 hover:opacity-100 cursor-pointer"
                  >
                    <InkTrashIcon className="h-4 w-4" />
                  </button>
                </div>

                {item.promptUsed && (
                  <p className="text-xs italic" style={{ color: 'var(--echo-text-muted)' }}>
                    Prompt: {item.promptUsed}
                  </p>
                )}

                <p className="text-sm leading-relaxed whitespace-pre-line">{item.body}</p>

                {(item.stateWords.length > 0 || item.contextTags.length > 0) && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.stateWords.map((w) => (
                      <EchoBadge key={w} tone="accent2">
                        {w}
                      </EchoBadge>
                    ))}
                    {item.contextTags.map((t) => (
                      <EchoBadge key={t} tone="neutral">
                        {t}
                      </EchoBadge>
                    ))}
                  </div>
                )}

                {data.preferences.ai.enabled && (
                  <div className="pt-2 border-t space-y-2" style={{ borderColor: 'var(--echo-border)' }}>
                    {!aiSuggestions[item.id] ? (
                      <EchoButton
                        type="button"
                        size="sm"
                        variant="ghost"
                        disabled={aiLoadingId === item.id}
                        onClick={async () => {
                          setAiLoadingId(item.id);
                          const res = await aiCompanionService.requestGentlePrompt(
                            item.body,
                            item.stateWords,
                          );
                          setAiLoadingId(null);
                          if (res.ok && res.suggestion) {
                            setAiSuggestions((prev) => ({
                              ...prev,
                              [item.id]: res.suggestion!,
                            }));
                          } else if (res.message) {
                            setFeedback(res.message);
                          }
                        }}
                      >
                        <InkSparkleIcon className="h-4 w-4" />
                        {aiLoadingId === item.id
                          ? 'Listening gently...'
                          : 'Invite an optional Gemini question'}
                      </EchoButton>
                    ) : (
                      <div
                        className="rounded-xl p-3.5 space-y-1.5"
                        style={{
                          backgroundColor: 'var(--echo-surface-alt)',
                          border: '1px dashed var(--echo-border-strong)',
                        }}
                      >
                        {data.preferences.ai.showFactVsSuggestionBadge && (
                          <EchoBadge tone="accent4">
                            Optional AI suggestion — separate from your recorded facts
                          </EchoBadge>
                        )}
                        <p className="text-sm leading-relaxed" style={{ color: 'var(--echo-text-secondary)' }}>
                          {aiSuggestions[item.id]}
                        </p>
                      </div>
                    )}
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

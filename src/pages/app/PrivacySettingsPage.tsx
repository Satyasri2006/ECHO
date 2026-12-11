import React, { useEffect, useState } from 'react';
import {
  InkDownloadIcon,
  InkShieldPrivacyIcon,
  InkTrashIcon,
} from '@/components/icons/HandDrawnIcons';
import { EchoBadge } from '@/components/ui/EchoBadge';
import { EchoButton } from '@/components/ui/EchoButton';
import { EchoCard } from '@/components/ui/EchoCard';
import { EchoDialog } from '@/components/ui/EchoDialog';
import { EchoInput, EchoTextarea, FieldWrapper } from '@/components/ui/EchoInput';
import { FeedbackBanner, LoadingState, PageHeader } from '@/components/ui/EchoStates';
import { MoodToggle } from '@/components/ui/MoodToggle';
import { useEchoData } from '@/context/EchoDataContext';
import { useMood } from '@/context/MoodContext';
import { aiCompanionService } from '@/services/aiCompanionService';

export function PrivacySettingsPage() {
  const {
    data,
    loading,
    storageMode,
    updateProfile,
    updatePreferences,
    exportWorkspaceJson,
    clearAllEntries,
  } = useEchoData();
  const { reducedMotion, setReducedMotion } = useMood();

  const [displayName, setDisplayName] = useState(data?.profile.displayName ?? '');
  const [pronouns, setPronouns] = useState(data?.profile.pronouns ?? '');
  const [intention, setIntention] = useState(data?.profile.personalIntention ?? '');
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (!data?.profile) return;
    setDisplayName(data.profile.displayName);
    setPronouns(data.profile.pronouns ?? '');
    setIntention(data.profile.personalIntention ?? '');
  }, [data?.profile]);

  if (loading || !data) {
    return <LoadingState message="Loading your space & privacy settings..." />;
  }

  const aiStatus = aiCompanionService.getStatus();

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile({
      displayName: displayName.trim() || 'Explorer',
      pronouns: pronouns.trim() || undefined,
      personalIntention: intention.trim() || undefined,
    });
    setFeedback('Saved your personal preferences.');
  };

  const handleDownloadExport = () => {
    const json = exportWorkspaceJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `echo-personal-export-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setFeedback('Downloaded your ECHO entries as JSON.');
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="My Space & Privacy"
        title="Your Space, Preferences & Data Control"
        description="Manage how ECHO looks, whether optional prompts or AI features are enabled, and export or remove your entries anytime."
      />

      <FeedbackBanner message={feedback} onDismiss={() => setFeedback(null)} />

      {/* Profile & Personal Preferences */}
      <div className="grid gap-6 lg:grid-cols-12">
        <EchoCard padding="lg" className="lg:col-span-7 space-y-5">
          <h2 className="text-2xl font-serif-display">Profile & personal preferences</h2>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <FieldWrapper id="prof-name" label="Name or nickname">
                <EchoInput
                  id="prof-name"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="How should ECHO greet you?"
                />
              </FieldWrapper>

              <FieldWrapper id="prof-pronouns" label="Pronouns" optional>
                <EchoInput
                  id="prof-pronouns"
                  value={pronouns}
                  onChange={(e) => setPronouns(e.target.value)}
                  placeholder="Optional"
                />
              </FieldWrapper>
            </div>

            <FieldWrapper id="prof-intention" label="Personal welcome intention" optional>
              <EchoTextarea
                id="prof-intention"
                rows={2}
                value={intention}
                onChange={(e) => setIntention(e.target.value)}
                placeholder="A gentle reminder you want to see on your dashboard..."
              />
            </FieldWrapper>

            <div className="flex justify-end">
              <EchoButton type="submit">Save profile</EchoButton>
            </div>
          </form>
        </EchoCard>

        <EchoCard padding="lg" className="lg:col-span-5 space-y-5">
          <h2 className="text-2xl font-serif-display">Atmosphere & sensory comfort</h2>

          <div className="space-y-2">
            <p className="text-sm font-medium">Mood palette</p>
            <MoodToggle />
          </div>

          <label className="flex items-start justify-between gap-4 cursor-pointer pt-2">
            <div>
              <span className="text-sm font-medium block">Reduce ambient motion</span>
              <span className="text-xs" style={{ color: 'var(--echo-text-muted)' }}>
                Pauses floating orbs and gentle ripple animations.
              </span>
            </div>
            <input
              type="checkbox"
              checked={reducedMotion}
              onChange={(e) => setReducedMotion(e.target.checked)}
              className="mt-1 h-4 w-4 accent-[var(--echo-primary)]"
            />
          </label>

          <label className="flex items-start justify-between gap-4 cursor-pointer">
            <div>
              <span className="text-sm font-medium block">Show optional reflection prompts</span>
              <span className="text-xs" style={{ color: 'var(--echo-text-muted)' }}>
                When off, the journal opens as a completely blank page.
              </span>
            </div>
            <input
              type="checkbox"
              checked={data.preferences.showOptionalPrompts}
              onChange={(e) =>
                void updatePreferences({ showOptionalPrompts: e.target.checked })
              }
              className="mt-1 h-4 w-4 accent-[var(--echo-primary)]"
            />
          </label>
        </EchoCard>
      </div>

      {/* AI Assistance Preferences */}
      <EchoCard padding="lg" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-2xl font-serif-display">AI assistance preferences</h2>
          <EchoBadge tone={data.preferences.ai.enabled ? 'accent5' : 'neutral'}>
            {data.preferences.ai.enabled ? 'Enabled (opt-in)' : 'Off by default'}
          </EchoBadge>
        </div>

        <p className="text-sm leading-relaxed" style={{ color: 'var(--echo-text-secondary)' }}>
          {aiStatus.note} AI assistance is strictly optional and any AI suggestions always remain visually separated from your own recorded facts.
        </p>

        <div className="grid gap-3 sm:grid-cols-2 pt-2">
          <label
            className="rounded-2xl p-4 flex items-start justify-between gap-3 cursor-pointer"
            style={{ backgroundColor: 'var(--echo-surface-alt)', border: '1px solid var(--echo-border)' }}
          >
            <div>
              <span className="text-sm font-medium block">Enable optional AI companion</span>
              <span className="text-xs" style={{ color: 'var(--echo-text-muted)' }}>
                Off by default. Requires explicit opt-in and server proxy.
              </span>
            </div>
            <input
              type="checkbox"
              checked={data.preferences.ai.enabled}
              onChange={(e) =>
                void updatePreferences({
                  ai: { ...data.preferences.ai, enabled: e.target.checked },
                })
              }
              className="mt-1 h-4 w-4 accent-[var(--echo-primary)]"
            />
          </label>

          <label
            className="rounded-2xl p-4 flex items-start justify-between gap-3 cursor-pointer"
            style={{ backgroundColor: 'var(--echo-surface-alt)', border: '1px solid var(--echo-border)' }}
          >
            <div>
              <span className="text-sm font-medium block">Show Facts vs Suggestions badge</span>
              <span className="text-xs" style={{ color: 'var(--echo-text-muted)' }}>
                Clearly distinguishes your own entries from any AI note.
              </span>
            </div>
            <input
              type="checkbox"
              checked={data.preferences.ai.showFactVsSuggestionBadge}
              onChange={(e) =>
                void updatePreferences({
                  ai: {
                    ...data.preferences.ai,
                    showFactVsSuggestionBadge: e.target.checked,
                  },
                })
              }
              className="mt-1 h-4 w-4 accent-[var(--echo-primary)]"
            />
          </label>
        </div>
      </EchoCard>

      {/* Data Privacy Information & Controls */}
      <div className="grid gap-6 lg:grid-cols-12">
        <EchoCard variant="subtle" padding="lg" className="lg:col-span-6 space-y-3">
          <div className="flex items-center gap-2">
            <InkShieldPrivacyIcon className="h-6 w-6" />
            <h2 className="text-2xl font-serif-display">Data & privacy status</h2>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--echo-text-secondary)' }}>
            Storage status:{' '}
            <strong>
              {storageMode === 'supabase'
                ? 'Connected to Supabase with per-user Row-Level Security'
                : 'Awaiting Supabase database environment configuration'}
            </strong>
            .
          </p>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--echo-text-secondary)' }}>
            Your reflections, personal states, weather notes, voice notes, experiments, and time capsules belong exclusively to your account. Nothing is shared or evaluated without your explicit choice.
          </p>
        </EchoCard>

        <EchoCard padding="lg" className="lg:col-span-6 space-y-4">
          <h2 className="text-2xl font-serif-display">Data export & deletion controls</h2>
          <p className="text-sm" style={{ color: 'var(--echo-text-secondary)' }}>
            Take your entries with you as JSON, or permanently clear all entries from your space.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <EchoButton type="button" variant="primary" onClick={handleDownloadExport}>
              <InkDownloadIcon className="h-4 w-4" />
              Export JSON
            </EchoButton>

            <EchoButton type="button" variant="danger" onClick={() => setConfirmClearOpen(true)}>
              <InkTrashIcon className="h-4 w-4" />
              Delete all entries
            </EchoButton>
          </div>
        </EchoCard>
      </div>

      <EchoDialog
        open={confirmClearOpen}
        onClose={() => setConfirmClearOpen(false)}
        title="Delete all entries?"
        description="This removes all reflections, states, weather notes, voice notes, patterns, experiments, and capsules from your account. Your profile preferences remain intact."
      >
        <div className="flex justify-end gap-2 pt-2">
          <EchoButton type="button" variant="ghost" onClick={() => setConfirmClearOpen(false)}>
            Keep entries
          </EchoButton>
          <EchoButton
            type="button"
            variant="danger"
            onClick={async () => {
              await clearAllEntries();
              setConfirmClearOpen(false);
              setFeedback('Cleared all entries.');
            }}
          >
            Yes, delete all entries
          </EchoButton>
        </div>
      </EchoDialog>
    </div>
  );
}

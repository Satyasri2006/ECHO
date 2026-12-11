import { Link, useNavigate } from 'react-router-dom';
import {
  InkArrowRightIcon,
  InkCapsuleIcon,
  InkCloudRainIcon,
  InkCompassIcon,
  InkConstellationIcon,
  InkFeatherIcon,
  InkFlaskIcon,
  InkJournalIcon,
  InkPenIcon,
  InkQuestionIcon,
  InkRecapCalendarIcon,
  InkShieldPrivacyIcon,
} from '@/components/icons/HandDrawnIcons';
import { DoodleStampBar } from '@/components/ui/DoodleStampBar';
import { EchoBadge } from '@/components/ui/EchoBadge';
import { EchoButton } from '@/components/ui/EchoButton';
import { EchoCard } from '@/components/ui/EchoCard';
import { EmptyState, LoadingState } from '@/components/ui/EchoStates';
import { InteractiveArtAccent } from '@/components/ui/InteractiveArtAccent';
import { useEchoData } from '@/context/EchoDataContext';
import { formatShortDate } from '@/utils/formatters';
import { getWeatherMeta } from '@/utils/weatherMeta';

const FEATURE_SHORTCUTS = [
  {
    title: 'Explore',
    subtitle: 'States & Emotional Weather',
    to: '/app/explore/states',
    icon: InkCompassIcon,
    accent: 'var(--echo-accent-1)',
  },
  {
    title: 'Reflect',
    subtitle: 'Journal, Uncertainty & Voice',
    to: '/app/reflect/journal',
    icon: InkJournalIcon,
    accent: 'var(--echo-accent-2)',
  },
  {
    title: 'Discover',
    subtitle: 'Constellation & Pattern Notes',
    to: '/app/discover/constellation',
    icon: InkConstellationIcon,
    accent: 'var(--echo-accent-4)',
  },
  {
    title: 'Experiment',
    subtitle: 'Expectations & Tiny Changes',
    to: '/app/experiment/expectations',
    icon: InkFlaskIcon,
    accent: 'var(--echo-accent-3)',
  },
  {
    title: 'Revisit',
    subtitle: 'Time Capsules & Replay',
    to: '/app/revisit/capsule',
    icon: InkCapsuleIcon,
    accent: 'var(--echo-accent-5)',
  },
  {
    title: 'My Space',
    subtitle: 'Privacy, Export & AI Control',
    to: '/app/privacy',
    icon: InkShieldPrivacyIcon,
    accent: 'var(--echo-accent-1)',
  },
];

export function DashboardPage() {
  const { data, loading } = useEchoData();
  const navigate = useNavigate();

  if (loading || !data) {
    return <LoadingState message="Opening your personal space..." />;
  }

  const latestWeather = data.weather[0];
  const latestWeatherMeta = latestWeather ? getWeatherMeta(latestWeather.weather) : null;
  const recentReflections = data.reflections.slice(0, 3);
  const openUncertainties = data.uncertainties.filter((u) => u.status !== 'found-my-clarity');

  return (
    <div className="space-y-8">
      {/* Personal Welcome Section */}
      <EchoCard variant="elevated" padding="lg" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full animate-echo-float"
          style={{ backgroundColor: 'var(--echo-accent-5)', opacity: 0.22 }}
        />
        <div className="relative z-10 space-y-5">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-5 max-w-2xl">
              <InteractiveArtAccent
                src="/assets/echo-journal-art.jpg"
                alt="Serene linen journal and warm teacup illustration"
                whisperText="A quiet pause"
                size="md"
                className="hidden sm:inline-flex"
              />
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: 'var(--echo-text-muted)' }}>
                  Your personal space
                </p>
                <h1 className="text-3xl sm:text-4xl font-serif-display">
                  Welcome back, {data.profile.displayName}.
                </h1>
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--echo-text-secondary)' }}>
                  {data.profile.personalIntention ||
                    'Take your time. Nothing here is scored, graded, or interpreted for you.'}
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link to="/app/reflect/journal">
                <EchoButton variant="primary">
                  <InkPenIcon className="h-4 w-4" />
                  Write a reflection
                </EchoButton>
              </Link>
              <Link to="/app/explore/states">
                <EchoButton variant="secondary">
                  <InkCompassIcon className="h-4 w-4" />
                  Record a personal state
                </EchoButton>
              </Link>
            </div>
          </div>

          <div className="pt-3 border-t" style={{ borderColor: 'var(--echo-border)' }}>
            <DoodleStampBar prompt="Today feels marked by:" initialActive={['ripple']} />
          </div>
        </div>
      </EchoCard>

      {/* Personal Activity Overview (strictly descriptive, non-clinical) */}
      <section aria-label="Personal activity overview" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-serif-display">Personal activity overview</h2>
          <Link
            to="/app/revisit/recaps"
            className="text-xs font-medium inline-flex items-center gap-1 hover:opacity-75"
            style={{ color: 'var(--echo-text-secondary)' }}
          >
            View recaps <InkArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <EchoCard padding="md">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium" style={{ color: 'var(--echo-text-muted)' }}>
                Written reflections
              </span>
              <InkJournalIcon className="h-5 w-5 opacity-80" />
            </div>
            <p className="text-3xl font-serif-display">{data.reflections.length}</p>
            <p className="text-xs mt-1" style={{ color: 'var(--echo-text-secondary)' }}>
              entries kept in your own words
            </p>
          </EchoCard>

          <EchoCard padding="md">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium" style={{ color: 'var(--echo-text-muted)' }}>
                States noticed
              </span>
              <InkCompassIcon className="h-5 w-5 opacity-80" />
            </div>
            <p className="text-3xl font-serif-display">{data.states.length}</p>
            <p className="text-xs mt-1" style={{ color: 'var(--echo-text-secondary)' }}>
              snapshots without scores
            </p>
          </EchoCard>

          <EchoCard padding="md">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium" style={{ color: 'var(--echo-text-muted)' }}>
                Open uncertainties
              </span>
              <InkQuestionIcon className="h-5 w-5 opacity-80" />
            </div>
            <p className="text-3xl font-serif-display">{openUncertainties.length}</p>
            <p className="text-xs mt-1" style={{ color: 'var(--echo-text-secondary)' }}>
              questions held gently
            </p>
          </EchoCard>

          <EchoCard padding="md">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium" style={{ color: 'var(--echo-text-muted)' }}>
                Latest weather
              </span>
              <InkCloudRainIcon className="h-5 w-5 opacity-80" />
            </div>
            <p className="text-2xl font-serif-display truncate">
              {latestWeatherMeta ? latestWeatherMeta.label : 'None logged yet'}
            </p>
            <p className="text-xs mt-1 truncate" style={{ color: 'var(--echo-text-secondary)' }}>
              {latestWeather ? formatShortDate(latestWeather.date) : 'Log whenever it feels helpful'}
            </p>
          </EchoCard>
        </div>
      </section>

      {/* Recent Reflections + Patterns Snapshot */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-serif-display">Recent reflections</h2>
            <Link
              to="/app/reflect/journal"
              className="text-xs font-medium inline-flex items-center gap-1 hover:opacity-75"
              style={{ color: 'var(--echo-text-secondary)' }}
            >
              Open journal <InkArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>

          {recentReflections.length === 0 ? (
            <EmptyState
              icon={<InkJournalIcon className="h-6 w-6" />}
              title="Your journal is open and quiet"
              description="Whenever you feel like putting a few thoughts down, you can write freely—no prompts required."
              actionLabel="Write first reflection"
              onAction={() => navigate('/app/reflect/journal')}
            />
          ) : (
            <div className="space-y-3">
              {recentReflections.map((ref) => (
                <EchoCard key={ref.id} padding="md" className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-medium text-base">
                      {ref.title || 'Untitled reflection'}
                    </h3>
                    <span className="text-xs" style={{ color: 'var(--echo-text-muted)' }}>
                      {formatShortDate(ref.createdAt)}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed line-clamp-3" style={{ color: 'var(--echo-text-secondary)' }}>
                    {ref.body}
                  </p>
                  {(ref.stateWords.length > 0 || ref.contextTags.length > 0) && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {ref.stateWords.map((w) => (
                        <EchoBadge key={w} tone="accent1">
                          {w}
                        </EchoBadge>
                      ))}
                      {ref.contextTags.map((c) => (
                        <EchoBadge key={c} tone="neutral">
                          {c}
                        </EchoBadge>
                      ))}
                    </div>
                  )}
                </EchoCard>
              ))}
            </div>
          )}
        </section>

        <section className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-serif-display">Patterns you noticed</h2>
            <Link
              to="/app/discover/patterns"
              className="text-xs font-medium inline-flex items-center gap-1 hover:opacity-75"
              style={{ color: 'var(--echo-text-secondary)' }}
            >
              View all <InkArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>

          <EchoCard variant="subtle" padding="md" className="space-y-4">
            {data.patterns.length === 0 ? (
              <p className="text-sm" style={{ color: 'var(--echo-text-secondary)' }}>
                Patterns appear here only when you choose to record them yourself.
              </p>
            ) : (
              data.patterns.slice(0, 2).map((pat) => (
                <div
                  key={pat.id}
                  className="rounded-xl p-3.5 space-y-2"
                  style={{
                    backgroundColor: 'var(--echo-surface)',
                    border: '1px solid var(--echo-border)',
                  }}
                >
                  <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--echo-text-muted)' }}>
                    <InkFeatherIcon className="h-4 w-4" />
                    <span>Self-authored observation</span>
                  </div>
                  <p className="text-sm leading-relaxed">{pat.observation}</p>
                </div>
              ))
            )}

            <Link to="/app/revisit/replay" className="block">
              <div
                className="rounded-xl p-3.5 flex items-center justify-between transition-opacity hover:opacity-85"
                style={{
                  backgroundColor: 'var(--echo-pill-bg)',
                  border: '1px solid var(--echo-border)',
                }}
              >
                <div className="flex items-center gap-2.5">
                  <InkRecapCalendarIcon className="h-5 w-5" />
                  <span className="text-sm font-medium">Walk through Reflection Replay</span>
                </div>
                <InkArrowRightIcon className="h-4 w-4" />
              </div>
            </Link>
          </EchoCard>
        </section>
      </div>

      {/* Feature Shortcuts */}
      <section className="space-y-3">
        <h2 className="text-2xl font-serif-display">Explore every space</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURE_SHORTCUTS.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.to} to={item.to} className="block group">
                <EchoCard interactive padding="md" className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className="h-11 w-11 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${item.accent} 28%, transparent)`,
                        border: '1px solid var(--echo-border)',
                      }}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-sm truncate">{item.title}</p>
                      <p className="text-xs truncate" style={{ color: 'var(--echo-text-muted)' }}>
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <InkArrowRightIcon className="h-4 w-4 shrink-0 opacity-65 transition-transform group-hover:translate-x-0.5" />
                </EchoCard>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

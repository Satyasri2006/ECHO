import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  InkArrowRightIcon,
  InkCheckIcon,
  InkHeartFilled,
  InkHeartLoop,
  InkLockIcon,
  InkSparkleIcon,
} from '@/components/icons/HandDrawnIcons';
import { EchoRippleCanvas } from '@/components/landing/EchoRippleCanvas';
import { InteractiveEchoPreview } from '@/components/landing/InteractiveEchoPreview';
import { CORE_CAPABILITIES } from '@/components/layout/navigationConfig';
import { EchoBadge } from '@/components/ui/EchoBadge';
import { EchoButton } from '@/components/ui/EchoButton';
import { EchoCard } from '@/components/ui/EchoCard';
import { EchoLogo } from '@/components/ui/EchoLogo';
import { MoodToggle } from '@/components/ui/MoodToggle';
import { useMood } from '@/context/MoodContext';

const PRINCIPLES = [
  'Never assumes what you are feeling or why you feel that way.',
  'Never diagnoses, scores, grades, or clinically evaluates you.',
  'Never forces advice, interpretations, or tidy conclusions.',
  'Keeps you in full control—skip any field, export or clear anytime.',
  'Keeps optional AI strictly separate from your own recorded facts.',
];

export function LandingPage() {
  const { mood } = useMood();
  const [pulseCount, setPulseCount] = useState(0);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <EchoRippleCanvas />

      {/* Top Navigation */}
      <header className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
        <EchoLogo to="/" subtitle="Emotional Awareness Companion" />

        <div className="flex flex-wrap items-center gap-3">
          <MoodToggle />
          <Link to="/auth?mode=login">
            <EchoButton variant="ghost" size="sm">
              Log in
            </EchoButton>
          </Link>
          <Link to="/auth?mode=signup">
            <EchoButton variant="primary" size="sm">
              Sign up
            </EchoButton>
          </Link>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8 pt-4 pb-20 space-y-20">
        {/* Hero with Smoothly Integrated Editorial Illustration */}
        <section className="grid gap-10 lg:grid-cols-12 lg:items-center pt-2 sm:pt-6">
          <div className="lg:col-span-6 space-y-6">
            <EchoBadge tone="accent4">
              <InkSparkleIcon className="h-4 w-4" />
              Private, calm, non-judgmental space
            </EchoBadge>

            <h1 className="text-4xl sm:text-5xl font-serif-display leading-[1.09]">
              A quiet mirror for your inner weather, at your own pace.
            </h1>

            <p className="text-base sm:text-lg leading-relaxed max-w-xl" style={{ color: 'var(--echo-text-secondary)' }}>
              ECHO is your personal space to record everyday experiences, explore emotional states in your own words, hold space for uncertainties, and notice how your perspective shifts over time.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link to="/auth?mode=signup">
                <EchoButton size="lg" variant="primary">
                  Begin Your Space
                  <InkArrowRightIcon className="h-4 w-4" />
                </EchoButton>
              </Link>
              <Link to="/auth?mode=login">
                <EchoButton size="lg" variant="outline">
                  Sign In
                </EchoButton>
              </Link>
            </div>
          </div>

          {/* Attached Illustration Smoothly Blended into the Page */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full blur-2xl animate-echo-pulse"
              style={{
                background:
                  mood === 'dreamy'
                    ? 'radial-gradient(circle, rgba(255,200,221,0.55) 0%, rgba(189,224,254,0.45) 55%, rgba(189,224,254,0) 80%)'
                    : 'radial-gradient(circle, rgba(70,143,175,0.42) 0%, rgba(1,73,124,0.35) 60%, rgba(1,73,124,0) 85%)',
              }}
            />

            <button
              type="button"
              onClick={() => setPulseCount((c) => c + 1)}
              aria-label="Send a calm ripple from the ECHO illustration"
              className="relative group cursor-pointer focus-visible:rounded-full"
            >
              <div
                className="relative w-full max-w-[440px] aspect-square overflow-hidden rounded-[44%_56%_52%_48%/48%_44%_56%_52%] animate-echo-float transition-transform duration-500 group-hover:scale-[1.02]"
                style={{
                  boxShadow: 'var(--echo-shadow)',
                  border: '1px solid var(--echo-border)',
                  WebkitMaskImage:
                    'radial-gradient(circle at 50% 50%, rgba(0,0,0,1) 66%, rgba(0,0,0,0.82) 82%, rgba(0,0,0,0) 100%)',
                  maskImage:
                    'radial-gradient(circle at 50% 50%, rgba(0,0,0,1) 66%, rgba(0,0,0,0.82) 82%, rgba(0,0,0,0) 100%)',
                }}
              >
                <img
                  src="/assets/echo-hero.jpg"
                  alt="Serene illustration of a calm profile surrounded by soft concentric orbits and pastel ripples"
                  className="h-full w-full object-cover transition-all duration-500"
                  style={
                    mood === 'mystical'
                      ? { filter: 'brightness(0.84) saturate(0.85) hue-rotate(15deg)' }
                      : { filter: 'brightness(1.02) saturate(1.04)' }
                  }
                />
                {mood === 'mystical' && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(145deg, rgba(1, 42, 74, 0.36), rgba(42, 111, 151, 0.24))',
                      mixBlendMode: 'multiply',
                    }}
                  />
                )}
              </div>

              <span
                className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--echo-surface)',
                  border: '1px solid var(--echo-border-strong)',
                  boxShadow: 'var(--echo-shadow-soft)',
                  color: 'var(--echo-text)',
                }}
              >
                {pulseCount > 0 ? (
                  <InkHeartFilled className="h-4 w-4" />
                ) : (
                  <InkHeartLoop className="h-4 w-4" />
                )}
                <span>{pulseCount > 0 ? `Quietly echoed (${pulseCount})` : 'Tap to ripple'}</span>
              </span>
            </button>
          </div>
        </section>

        {/* Interactive Resonance Preview Section */}
        <section className="max-w-4xl mx-auto">
          <InteractiveEchoPreview />
        </section>

        {/* Purpose & Principles */}
        <section className="grid gap-6 lg:grid-cols-12 items-stretch">
          <EchoCard padding="lg" className="lg:col-span-5 flex flex-col justify-between">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.15em]" style={{ color: 'var(--echo-text-muted)' }}>
                Why ECHO exists
              </p>
              <h2 className="text-3xl font-serif-display">Not a clinical dashboard. A personal notebook that listens.</h2>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--echo-text-secondary)' }}>
                Most trackers reduce human moments into red-or-green charts. ECHO slows things down so you can sit with nuance, notice patterns you personally recognise, and revisit past chapters without pressure to “optimize” how you feel.
              </p>
            </div>
            <div className="pt-6 flex items-center gap-2 text-xs" style={{ color: 'var(--echo-text-muted)' }}>
              <InkLockIcon className="h-4 w-4" />
              <span>Built around your agency and privacy from day one.</span>
            </div>
          </EchoCard>

          <EchoCard variant="subtle" padding="lg" className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] mb-4" style={{ color: 'var(--echo-text-muted)' }}>
              Our 5 product commitments
            </p>
            <ul className="space-y-3.5">
              {PRINCIPLES.map((principle) => (
                <li key={principle} className="flex items-start gap-3">
                  <span
                    className="mt-0.5 h-6 w-6 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: 'var(--echo-pill-bg)', color: 'var(--echo-text)' }}
                  >
                    <InkCheckIcon className="h-4 w-4" />
                  </span>
                  <span className="text-sm leading-relaxed" style={{ color: 'var(--echo-text)' }}>
                    {principle}
                  </span>
                </li>
              ))}
            </ul>
          </EchoCard>
        </section>

        {/* Capabilities */}
        <section className="space-y-6">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.15em]" style={{ color: 'var(--echo-text-muted)' }}>
              What lives inside ECHO
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif-display">
              Six gentle spaces designed to move with you
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              const accentVar = `var(--echo-accent-${(idx % 5) + 1})`;
              return (
                <EchoCard key={cap.title} padding="md" className="flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div
                      className="h-11 w-11 rounded-2xl flex items-center justify-center"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${accentVar} 28%, transparent)`,
                        border: '1px solid var(--echo-border)',
                      }}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium">{cap.title}</h3>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--echo-text-muted)' }}>
                        {cap.subtitle}
                      </p>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--echo-text-secondary)' }}>
                      {cap.description}
                    </p>
                  </div>
                </EchoCard>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA */}
        <EchoCard variant="elevated" padding="lg" className="text-center space-y-4">
          <h2 className="text-3xl sm:text-4xl font-serif-display">Ready to step inside your space?</h2>
          <p className="text-sm sm:text-base max-w-xl mx-auto" style={{ color: 'var(--echo-text-secondary)' }}>
            Create your private account or sign back in to pick up where you left off.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link to="/auth?mode=signup">
              <EchoButton size="lg" variant="primary">
                Create your space
                <InkArrowRightIcon className="h-4 w-4" />
              </EchoButton>
            </Link>
            <Link to="/auth?mode=login">
              <EchoButton size="lg" variant="outline">
                Log in
              </EchoButton>
            </Link>
          </div>
        </EchoCard>
      </main>
    </div>
  );
}

import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { InkArrowLeftIcon, InkCheckIcon, InkInfoIcon } from '@/components/icons/HandDrawnIcons';
import { EchoRippleCanvas } from '@/components/landing/EchoRippleCanvas';
import { EchoButton } from '@/components/ui/EchoButton';
import { EchoCard } from '@/components/ui/EchoCard';
import { EchoInput, FieldWrapper } from '@/components/ui/EchoInput';
import { EchoLogo } from '@/components/ui/EchoLogo';
import { FeedbackBanner } from '@/components/ui/EchoStates';
import { MoodToggle } from '@/components/ui/MoodToggle';
import { useAuth } from '@/context/AuthContext';
import { evaluatePasswordStrength } from '@/utils/passwordStrength';

type AuthMode = 'login' | 'signup' | 'recovery';

export function AuthPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialMode = (searchParams.get('mode') as AuthMode) || 'login';
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [pendingConfirmationEmail, setPendingConfirmationEmail] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const {
    user,
    loading: authLoading,
    signIn,
    signInWithGoogle,
    signUp,
    resendConfirmation,
    requestPasswordReset,
    isBackendConnected,
  } = useAuth();
  const navigate = useNavigate();

  const strength = useMemo(() => evaluatePasswordStrength(password), [password]);

  useEffect(() => {
    if (!authLoading && user) {
      navigate('/app', { replace: true });
    }
  }, [authLoading, user, navigate]);

  useEffect(() => {
    const paramMode = searchParams.get('mode') as AuthMode | null;
    if (paramMode && ['login', 'signup', 'recovery'].includes(paramMode)) {
      setMode(paramMode);
    }
    const errDesc =
      searchParams.get('error_description') ||
      new URLSearchParams(window.location.hash.replace(/^#/, '')).get('error_description');
    if (errDesc) {
      setFeedback(errDesc);
    }
  }, [searchParams]);

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setFeedback(null);
    setPendingConfirmationEmail(null);
    setSearchParams({ mode: next });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (mode === 'signup' && !strength.isAcceptable) {
      setFeedback('Please choose a stronger password (at least 8 characters with mixed letters or numbers).');
      return;
    }

    setSubmitting(true);

    if (mode === 'login') {
      const res = await signIn(email, password);
      setSubmitting(false);
      setFeedback(res.message);
      if (res.requiresConfirmation) {
        setPendingConfirmationEmail(email);
      } else if (res.ok) {
        navigate('/app');
      }
      return;
    }

    if (mode === 'signup') {
      const res = await signUp(displayName, email, password);
      setSubmitting(false);
      setFeedback(res.message);
      if (res.ok) {
        if (res.requiresConfirmation) {
          setPendingConfirmationEmail(email);
        } else {
          navigate('/app');
        }
      }
      return;
    }

    const res = await requestPasswordReset(email);
    setSubmitting(false);
    setFeedback(res.message);
  };

  const handleGoogleSignIn = async () => {
    setSubmitting(true);
    setFeedback(null);
    const res = await signInWithGoogle();
    if (!res.ok) {
      setSubmitting(false);
      setFeedback(res.message);
    }
  };

  const strengthColors = [
    'var(--echo-border)',
    '#e17084',
    '#e6b87d',
    'var(--echo-accent-4)',
    'var(--echo-accent-5)',
  ];

  return (
    <div className="relative min-h-screen flex flex-col justify-between p-4 sm:p-8">
      <EchoRippleCanvas />

      <header className="relative z-10 mx-auto w-full max-w-5xl flex items-center justify-between gap-4">
        <EchoLogo to="/" />
        <MoodToggle compact />
      </header>

      <main className="relative z-10 mx-auto w-full max-w-md my-10">
        <div className="mb-4">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm hover:opacity-80"
            style={{ color: 'var(--echo-text-secondary)' }}
          >
            <InkArrowLeftIcon className="h-4 w-4" />
            Back to introduction
          </Link>
        </div>

        <EchoCard variant="elevated" padding="lg" className="space-y-6">
          <div className="space-y-1.5">
            <h1 className="text-3xl font-serif-display">
              {mode === 'login'
                ? 'Welcome back to ECHO'
                : mode === 'signup'
                  ? 'Create your private space'
                  : 'Recover your access'}
            </h1>
            <p className="text-sm" style={{ color: 'var(--echo-text-secondary)' }}>
              {mode === 'login'
                ? 'Step back into your reflections at your own pace.'
                : mode === 'signup'
                  ? 'Everything you record belongs to you.'
                  : 'Enter the email associated with your account.'}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Authentication modes"
            className="grid grid-cols-3 rounded-xl p-1"
            style={{
              backgroundColor: 'var(--echo-surface-alt)',
              border: '1px solid var(--echo-border)',
            }}
          >
            {(
              [
                { id: 'login', label: 'Log in' },
                { id: 'signup', label: 'Sign up' },
                { id: 'recovery', label: 'Recover' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={mode === tab.id}
                onClick={() => switchMode(tab.id)}
                className="rounded-lg py-1.5 text-xs font-medium transition-all cursor-pointer"
                style={
                  mode === tab.id
                    ? {
                        backgroundColor: 'var(--echo-primary)',
                        color: 'var(--echo-primary-ink)',
                      }
                    : { color: 'var(--echo-text-secondary)' }
                }
              >
                {tab.label}
              </button>
            ))}
          </div>

          <FeedbackBanner message={feedback} onDismiss={() => setFeedback(null)} />

          {pendingConfirmationEmail ? (
            <div
              className="rounded-2xl p-5 space-y-3"
              style={{
                backgroundColor: 'var(--echo-surface-alt)',
                border: '1px solid var(--echo-border-strong)',
              }}
            >
              <h2 className="text-xl font-serif-display">Confirm your email</h2>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--echo-text-secondary)' }}>
                Click the verification link sent to <strong>{pendingConfirmationEmail}</strong>, then return here to sign in.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <EchoButton
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={async () => {
                    const res = await resendConfirmation(pendingConfirmationEmail);
                    setFeedback(res.message);
                  }}
                >
                  Resend confirmation email
                </EchoButton>
                <EchoButton type="button" size="sm" variant="primary" onClick={() => switchMode('login')}>
                  Go to Log in
                </EchoButton>
              </div>
            </div>
          ) : (
            <>
              {mode !== 'recovery' && (
                <>
                  <EchoButton
                    type="button"
                    variant="outline"
                    className="w-full"
                    disabled={submitting}
                    onClick={handleGoogleSignIn}
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    Continue with Google
                  </EchoButton>

                  <div className="relative flex items-center py-1">
                    <div className="flex-grow border-t" style={{ borderColor: 'var(--echo-border)' }} />
                    <span className="px-3 text-xs" style={{ color: 'var(--echo-text-muted)' }}>
                      or with email
                    </span>
                    <div className="flex-grow border-t" style={{ borderColor: 'var(--echo-border)' }} />
                  </div>
                </>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'signup' && (
                  <FieldWrapper id="auth-name" label="How should ECHO greet you?" optional>
                    <EchoInput
                      id="auth-name"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="First name or nickname"
                      autoComplete="name"
                    />
                  </FieldWrapper>
                )}

                <FieldWrapper id="auth-email" label="Email address">
                  <EchoInput
                    id="auth-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </FieldWrapper>

                {mode !== 'recovery' && (
                  <div className="space-y-2">
                    <FieldWrapper id="auth-password" label="Password">
                      <EchoInput
                        id="auth-password"
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder={mode === 'signup' ? '8+ characters with mixed characters' : 'Your password'}
                        autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                      />
                    </FieldWrapper>

                    {mode === 'signup' && password.length > 0 && (
                      <div className="space-y-2 pt-1" aria-live="polite">
                        <div className="grid grid-cols-4 gap-1.5">
                          {[1, 2, 3, 4].map((step) => (
                            <div
                              key={step}
                              className="h-1.5 rounded-full transition-colors duration-300"
                              style={{
                                backgroundColor:
                                  strength.score >= step
                                    ? strengthColors[strength.score]
                                    : 'var(--echo-surface-alt)',
                              }}
                            />
                          ))}
                        </div>
                        <p className="text-xs font-medium" style={{ color: 'var(--echo-text-secondary)' }}>
                          Strength: {strength.label}
                        </p>
                        <ul className="grid grid-cols-2 gap-1 text-xs" style={{ color: 'var(--echo-text-muted)' }}>
                          {[
                            { ok: strength.checks.minLength, text: '8+ characters' },
                            { ok: strength.checks.hasUpper && strength.checks.hasLower, text: 'Upper & lower case' },
                            { ok: strength.checks.hasNumber, text: 'A number' },
                            { ok: strength.checks.hasSymbol, text: 'Symbol (bonus)' },
                          ].map((rule) => (
                            <li key={rule.text} className="flex items-center gap-1">
                              <span style={{ opacity: rule.ok ? 1 : 0.35 }}>
                                <InkCheckIcon className="h-3.5 w-3.5" />
                              </span>
                              <span style={{ color: rule.ok ? 'var(--echo-text)' : 'var(--echo-text-muted)' }}>
                                {rule.text}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                <EchoButton type="submit" className="w-full" disabled={submitting}>
                  {submitting
                    ? 'Please wait...'
                    : mode === 'login'
                      ? 'Enter my space'
                      : mode === 'signup'
                        ? 'Create space'
                        : 'Send recovery link'}
                </EchoButton>
              </form>
            </>
          )}

          <div
            className="rounded-2xl p-3.5 text-xs leading-relaxed flex gap-2.5"
            style={{
              backgroundColor: 'var(--echo-surface-alt)',
              border: '1px solid var(--echo-border)',
              color: 'var(--echo-text-secondary)',
            }}
          >
            <InkInfoIcon className="h-4 w-4 shrink-0 mt-0.5" />
            <span>
              {isBackendConnected
                ? 'Protected by Supabase Authentication with per-user Row-Level Security and email verification.'
                : 'Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to connect live Supabase Authentication.'}
            </span>
          </div>
        </EchoCard>
      </main>

      <footer className="relative z-10 text-center text-xs" style={{ color: 'var(--echo-text-muted)' }}>
        ECHO — Built to respect your pace and privacy.
      </footer>
    </div>
  );
}

import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { LoadingState } from '@/components/ui/EchoStates';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { EchoDataProvider } from '@/context/EchoDataContext';
import { MoodProvider } from '@/context/MoodContext';
import { AuthPage } from '@/pages/AuthPage';
import { LandingPage } from '@/pages/LandingPage';
import { DashboardPage } from '@/pages/app/DashboardPage';
import { PrivacySettingsPage } from '@/pages/app/PrivacySettingsPage';
import { ContextConstellationPage } from '@/pages/app/discover/ContextConstellationPage';
import { PersonalChangeTimelinePage } from '@/pages/app/discover/PersonalChangeTimelinePage';
import { PersonalPatternJournalPage } from '@/pages/app/discover/PersonalPatternJournalPage';
import { ExpectationsVsRealityPage } from '@/pages/app/experiment/ExpectationsVsRealityPage';
import { TinyChangeExperimentPage } from '@/pages/app/experiment/TinyChangeExperimentPage';
import { EmotionalWeatherPage } from '@/pages/app/explore/EmotionalWeatherPage';
import { PersonalStateExplorerPage } from '@/pages/app/explore/PersonalStateExplorerPage';
import { FreeReflectionJournalPage } from '@/pages/app/reflect/FreeReflectionJournalPage';
import { UncertaintySpacePage } from '@/pages/app/reflect/UncertaintySpacePage';
import { VoiceNotesPage } from '@/pages/app/reflect/VoiceNotesPage';
import { EmotionalTimeCapsulePage } from '@/pages/app/revisit/EmotionalTimeCapsulePage';
import { RecapsPage } from '@/pages/app/revisit/RecapsPage';
import { ReflectionReplayPage } from '@/pages/app/revisit/ReflectionReplayPage';

function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user, loading, isBackendConnected } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <LoadingState message="Opening your space..." />
      </div>
    );
  }

  if (isBackendConnected && !user) {
    return <Navigate to="/auth?mode=login" replace />;
  }

  return <>{children}</>;
}

export function App() {
  return (
    <MoodProvider>
      <AuthProvider>
        <EchoDataProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/login" element={<Navigate to="/auth?mode=login" replace />} />
              <Route path="/signup" element={<Navigate to="/auth?mode=signup" replace />} />
              <Route path="/forgot-password" element={<Navigate to="/auth?mode=recovery" replace />} />

              <Route
                path="/app"
                element={
                  <RequireAuth>
                    <AppShell />
                  </RequireAuth>
                }
              >
                <Route index element={<DashboardPage />} />

                {/* Explore */}
                <Route path="explore/states" element={<PersonalStateExplorerPage />} />
                <Route path="explore/weather" element={<EmotionalWeatherPage />} />

                {/* Reflect */}
                <Route path="reflect/journal" element={<FreeReflectionJournalPage />} />
                <Route path="reflect/uncertainty" element={<UncertaintySpacePage />} />
                <Route path="reflect/voice-notes" element={<VoiceNotesPage />} />

                {/* Discover */}
                <Route path="discover/constellation" element={<ContextConstellationPage />} />
                <Route path="discover/patterns" element={<PersonalPatternJournalPage />} />
                <Route path="discover/timeline" element={<PersonalChangeTimelinePage />} />

                {/* Experiment */}
                <Route path="experiment/expectations" element={<ExpectationsVsRealityPage />} />
                <Route path="experiment/tiny-changes" element={<TinyChangeExperimentPage />} />

                {/* Revisit */}
                <Route path="revisit/capsule" element={<EmotionalTimeCapsulePage />} />
                <Route path="revisit/replay" element={<ReflectionReplayPage />} />
                <Route path="revisit/recaps" element={<RecapsPage />} />

                {/* My Space & Privacy */}
                <Route path="privacy" element={<PrivacySettingsPage />} />
              </Route>

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </EchoDataProvider>
      </AuthProvider>
    </MoodProvider>
  );
}

export default App;

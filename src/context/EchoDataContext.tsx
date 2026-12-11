import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { createEmptyWorkspaceData, createEchoRepository } from '@/services/echoRepository';
import type {
  EchoUserProfile,
  EchoWorkspaceData,
  EmotionalWeatherEntry,
  ExpectationExperiment,
  PersonalPatternEntry,
  PersonalStateEntry,
  ReflectionEntry,
  TimeCapsuleEntry,
  TinyChangeExperiment,
  UncertaintyEntry,
  UserPreferences,
  VoiceNoteEntry,
} from '@/types/echo';
import { useAuth } from './AuthContext';
import { useMood } from './MoodContext';

interface EchoDataContextValue {
  data: EchoWorkspaceData | null;
  loading: boolean;
  storageMode: 'supabase' | 'local';
  addState: (entry: Omit<PersonalStateEntry, 'id' | 'createdAt'>) => Promise<void>;
  addWeather: (entry: Omit<EmotionalWeatherEntry, 'id'>) => Promise<void>;
  addReflection: (entry: Omit<ReflectionEntry, 'id' | 'createdAt'>) => Promise<void>;
  deleteReflection: (id: string) => Promise<void>;
  addUncertainty: (entry: Omit<UncertaintyEntry, 'id' | 'createdAt'>) => Promise<void>;
  updateUncertainty: (id: string, patch: Partial<UncertaintyEntry>) => Promise<void>;
  addVoiceNote: (entry: Omit<VoiceNoteEntry, 'id' | 'createdAt'> & { audioBlob?: Blob }) => Promise<void>;
  addPattern: (entry: Omit<PersonalPatternEntry, 'id' | 'createdAt'>) => Promise<void>;
  deletePattern: (id: string) => Promise<void>;
  addExpectation: (entry: Omit<ExpectationExperiment, 'id' | 'createdAt'>) => Promise<void>;
  updateExpectation: (id: string, patch: Partial<ExpectationExperiment>) => Promise<void>;
  addTinyChange: (entry: Omit<TinyChangeExperiment, 'id' | 'createdAt' | 'checkIns'>) => Promise<void>;
  addTinyChangeCheckIn: (
    experimentId: string,
    checkIn: { kind: 'noticed' | 'skipped-kindly' | 'adjusted'; note?: string },
  ) => Promise<void>;
  addCapsule: (entry: Omit<TimeCapsuleEntry, 'id' | 'createdAt'>) => Promise<void>;
  openCapsule: (id: string, reflectionAfterOpening?: string) => Promise<void>;
  updateProfile: (patch: Partial<EchoUserProfile>) => Promise<void>;
  updatePreferences: (patch: Partial<UserPreferences>) => Promise<void>;
  exportWorkspaceJson: () => string;
  clearAllEntries: () => Promise<void>;
}

const EchoDataContext = createContext<EchoDataContextValue | undefined>(undefined);

export function EchoDataProvider({ children }: { children: React.ReactNode }) {
  const repository = useMemo(() => createEchoRepository(), []);
  const { user } = useAuth();
  const [data, setData] = useState<EchoWorkspaceData | null>(null);
  const [loading, setLoading] = useState(true);
  const { mood, setMood, reducedMotion, setReducedMotion } = useMood();
  const hydratedRef = useRef(false);

  const userId = user?.id ?? null;

  useEffect(() => {
    let active = true;
    hydratedRef.current = false;

    if (!userId) {
      setData(createEmptyWorkspaceData());
      setLoading(false);
      return;
    }

    setLoading(true);
    repository
      .load(user)
      .then((loaded) => {
        if (!active) return;
        setData(loaded);
        if (loaded.preferences.mood) setMood(loaded.preferences.mood);
        setReducedMotion(Boolean(loaded.preferences.reducedMotion));
        hydratedRef.current = true;
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setData(createEmptyWorkspaceData(user ?? undefined));
        hydratedRef.current = true;
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [repository, user, userId, setMood, setReducedMotion]);

  useEffect(() => {
    if (!data || !hydratedRef.current || !userId) return;
    if (data.preferences.mood !== mood || data.preferences.reducedMotion !== reducedMotion) {
      const nextPrefs: UserPreferences = { ...data.preferences, mood, reducedMotion };
      setData((prev) => (prev ? { ...prev, preferences: nextPrefs } : prev));
      void repository.savePreferences(userId, nextPrefs).catch(() => {
        // Keep UI responsive if remote preferences table is not yet provisioned
      });
    }
  }, [mood, reducedMotion, data, repository, userId]);

  const value: EchoDataContextValue = {
    data,
    loading,
    storageMode: repository.storageMode,
    addState: async (entry) => {
      const created = await repository.addState(userId ?? 'echo-user', entry);
      setData((prev) => (prev ? { ...prev, states: [created, ...prev.states] } : prev));
    },
    addWeather: async (entry) => {
      const created = await repository.addWeather(userId ?? 'echo-user', entry);
      setData((prev) => (prev ? { ...prev, weather: [created, ...prev.weather] } : prev));
    },
    addReflection: async (entry) => {
      const created = await repository.addReflection(userId ?? 'echo-user', entry);
      setData((prev) => (prev ? { ...prev, reflections: [created, ...prev.reflections] } : prev));
    },
    deleteReflection: async (id) => {
      await repository.deleteReflection(userId ?? 'echo-user', id);
      setData((prev) =>
        prev ? { ...prev, reflections: prev.reflections.filter((r) => r.id !== id) } : prev,
      );
    },
    addUncertainty: async (entry) => {
      const created = await repository.addUncertainty(userId ?? 'echo-user', entry);
      setData((prev) =>
        prev ? { ...prev, uncertainties: [created, ...prev.uncertainties] } : prev,
      );
    },
    updateUncertainty: async (id, patch) => {
      await repository.updateUncertainty(userId ?? 'echo-user', id, patch);
      setData((prev) =>
        prev
          ? {
              ...prev,
              uncertainties: prev.uncertainties.map((u) => (u.id === id ? { ...u, ...patch } : u)),
            }
          : prev,
      );
    },
    addVoiceNote: async (entry) => {
      const created = await repository.addVoiceNote(userId ?? 'echo-user', entry);
      setData((prev) => (prev ? { ...prev, voiceNotes: [created, ...prev.voiceNotes] } : prev));
    },
    addPattern: async (entry) => {
      const created = await repository.addPattern(userId ?? 'echo-user', entry);
      setData((prev) => (prev ? { ...prev, patterns: [created, ...prev.patterns] } : prev));
    },
    deletePattern: async (id) => {
      await repository.deletePattern(userId ?? 'echo-user', id);
      setData((prev) =>
        prev ? { ...prev, patterns: prev.patterns.filter((p) => p.id !== id) } : prev,
      );
    },
    addExpectation: async (entry) => {
      const created = await repository.addExpectation(userId ?? 'echo-user', entry);
      setData((prev) =>
        prev ? { ...prev, expectations: [created, ...prev.expectations] } : prev,
      );
    },
    updateExpectation: async (id, patch) => {
      await repository.updateExpectation(userId ?? 'echo-user', id, patch);
      setData((prev) =>
        prev
          ? {
              ...prev,
              expectations: prev.expectations.map((e) => (e.id === id ? { ...e, ...patch } : e)),
            }
          : prev,
      );
    },
    addTinyChange: async (entry) => {
      const created = await repository.addTinyChange(userId ?? 'echo-user', entry);
      setData((prev) =>
        prev ? { ...prev, tinyChanges: [created, ...prev.tinyChanges] } : prev,
      );
    },
    addTinyChangeCheckIn: async (experimentId, checkIn) => {
      const created = await repository.addTinyChangeCheckIn(
        userId ?? 'echo-user',
        experimentId,
        checkIn,
      );
      setData((prev) =>
        prev
          ? {
              ...prev,
              tinyChanges: prev.tinyChanges.map((tc) =>
                tc.id === experimentId ? { ...tc, checkIns: [created, ...tc.checkIns] } : tc,
              ),
            }
          : prev,
      );
    },
    addCapsule: async (entry) => {
      const created = await repository.addCapsule(userId ?? 'echo-user', entry);
      setData((prev) => (prev ? { ...prev, capsules: [created, ...prev.capsules] } : prev));
    },
    openCapsule: async (id, reflectionAfterOpening) => {
      await repository.openCapsule(userId ?? 'echo-user', id, reflectionAfterOpening);
      setData((prev) =>
        prev
          ? {
              ...prev,
              capsules: prev.capsules.map((c) =>
                c.id === id
                  ? {
                      ...c,
                      openedAt: c.openedAt ?? new Date().toISOString(),
                      reflectionAfterOpening:
                        reflectionAfterOpening !== undefined
                          ? reflectionAfterOpening
                          : c.reflectionAfterOpening,
                    }
                  : c,
              ),
            }
          : prev,
      );
    },
    updateProfile: async (patch) => {
      await repository.saveProfile(userId ?? 'echo-user', patch);
      setData((prev) => (prev ? { ...prev, profile: { ...prev.profile, ...patch } } : prev));
    },
    updatePreferences: async (patch) => {
      if (!data) return;
      const nextPrefs: UserPreferences = {
        ...data.preferences,
        ...patch,
        ai: patch.ai ? { ...data.preferences.ai, ...patch.ai } : data.preferences.ai,
      };
      await repository.savePreferences(userId ?? 'echo-user', nextPrefs);
      setData((prev) => (prev ? { ...prev, preferences: nextPrefs } : prev));
    },
    exportWorkspaceJson: () => JSON.stringify(data, null, 2),
    clearAllEntries: async () => {
      await repository.clearAllUserEntries(userId ?? 'echo-user');
      setData((prev) =>
        prev
          ? {
              ...prev,
              states: [],
              weather: [],
              reflections: [],
              uncertainties: [],
              voiceNotes: [],
              patterns: [],
              expectations: [],
              tinyChanges: [],
              capsules: [],
            }
          : prev,
      );
    },
  };

  return <EchoDataContext.Provider value={value}>{children}</EchoDataContext.Provider>;
}

export function useEchoData() {
  const ctx = useContext(EchoDataContext);
  if (!ctx) throw new Error('useEchoData must be used within EchoDataProvider');
  return ctx;
}

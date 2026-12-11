import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { MoodPalette } from '@/types/echo';

interface MoodContextValue {
  mood: MoodPalette;
  setMood: (mood: MoodPalette) => void;
  toggleMood: () => void;
  reducedMotion: boolean;
  setReducedMotion: (value: boolean) => void;
}

const MOOD_STORAGE_KEY = 'echo.mood.palette.v1';
const MOTION_STORAGE_KEY = 'echo.reduced.motion.v1';

const MoodContext = createContext<MoodContextValue | undefined>(undefined);

export function MoodProvider({ children }: { children: React.ReactNode }) {
  const [mood, setMoodState] = useState<MoodPalette>(() => {
    try {
      const saved = localStorage.getItem(MOOD_STORAGE_KEY);
      if (saved === 'dreamy' || saved === 'mystical') return saved;
    } catch {
      // ignore
    }
    return 'dreamy';
  });

  const [reducedMotion, setReducedMotionState] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(MOTION_STORAGE_KEY);
      if (saved === 'true' || saved === 'false') return saved === 'true';
    } catch {
      // ignore
    }
    return false;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-mood', mood);
    try {
      localStorage.setItem(MOOD_STORAGE_KEY, mood);
    } catch {
      // ignore
    }
  }, [mood]);

  useEffect(() => {
    document.documentElement.setAttribute('data-reduced-motion', String(reducedMotion));
    try {
      localStorage.setItem(MOTION_STORAGE_KEY, String(reducedMotion));
    } catch {
      // ignore
    }
  }, [reducedMotion]);

  const setMood = useCallback((next: MoodPalette) => setMoodState(next), []);
  const toggleMood = useCallback(
    () => setMoodState((prev) => (prev === 'dreamy' ? 'mystical' : 'dreamy')),
    [],
  );
  const setReducedMotion = useCallback((val: boolean) => setReducedMotionState(val), []);

  return (
    <MoodContext.Provider value={{ mood, setMood, toggleMood, reducedMotion, setReducedMotion }}>
      {children}
    </MoodContext.Provider>
  );
}

export function useMood() {
  const ctx = useContext(MoodContext);
  if (!ctx) throw new Error('useMood must be used within MoodProvider');
  return ctx;
}

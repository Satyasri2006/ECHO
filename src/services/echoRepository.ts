import { isSupabaseConfigured, supabase } from '@/lib/supabase';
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

const STORAGE_KEY = 'echo.workspace.data.v2';

export function createEmptyWorkspaceData(profile?: Partial<EchoUserProfile>): EchoWorkspaceData {
  let savedMood: 'dreamy' | 'mystical' = 'dreamy';
  let savedReducedMotion = false;
  try {
    const m = localStorage.getItem('echo.mood.palette.v1');
    if (m === 'dreamy' || m === 'mystical') savedMood = m;
    savedReducedMotion = localStorage.getItem('echo.reduced.motion.v1') === 'true';
  } catch {
    // ignore
  }

  return {
    profile: {
      id: profile?.id ?? 'echo-user',
      displayName: profile?.displayName ?? 'Explorer',
      email: profile?.email ?? '',
      pronouns: profile?.pronouns,
      personalIntention:
        profile?.personalIntention ??
        'Notice what feels true today without rushing to explain it.',
      isPrototypeGuest: false,
      createdAt: profile?.createdAt ?? new Date().toISOString(),
    },
    preferences: {
      mood: savedMood,
      reducedMotion: savedReducedMotion,
      showOptionalPrompts: true,
      ai: {
        enabled: false,
        allowGentlePrompts: false,
        allowPatternSummaries: false,
        showFactVsSuggestionBadge: true,
      },
    },
    states: [],
    weather: [],
    reflections: [],
    uncertainties: [],
    voiceNotes: [],
    patterns: [],
    expectations: [],
    tinyChanges: [],
    capsules: [],
  };
}

export interface EchoRepository {
  readonly storageMode: 'supabase' | 'local';
  load(user?: EchoUserProfile | null): Promise<EchoWorkspaceData>;
  saveProfile(userId: string, patch: Partial<EchoUserProfile>): Promise<void>;
  savePreferences(userId: string, prefs: UserPreferences): Promise<void>;
  addState(userId: string, entry: Omit<PersonalStateEntry, 'id' | 'createdAt'>): Promise<PersonalStateEntry>;
  addWeather(userId: string, entry: Omit<EmotionalWeatherEntry, 'id'>): Promise<EmotionalWeatherEntry>;
  addReflection(userId: string, entry: Omit<ReflectionEntry, 'id' | 'createdAt'>): Promise<ReflectionEntry>;
  deleteReflection(userId: string, id: string): Promise<void>;
  addUncertainty(userId: string, entry: Omit<UncertaintyEntry, 'id' | 'createdAt'>): Promise<UncertaintyEntry>;
  updateUncertainty(userId: string, id: string, patch: Partial<UncertaintyEntry>): Promise<void>;
  addVoiceNote(
    userId: string,
    entry: Omit<VoiceNoteEntry, 'id' | 'createdAt'> & { audioBlob?: Blob },
  ): Promise<VoiceNoteEntry>;
  addPattern(userId: string, entry: Omit<PersonalPatternEntry, 'id' | 'createdAt'>): Promise<PersonalPatternEntry>;
  deletePattern(userId: string, id: string): Promise<void>;
  addExpectation(userId: string, entry: Omit<ExpectationExperiment, 'id' | 'createdAt'>): Promise<ExpectationExperiment>;
  updateExpectation(userId: string, id: string, patch: Partial<ExpectationExperiment>): Promise<void>;
  addTinyChange(userId: string, entry: Omit<TinyChangeExperiment, 'id' | 'createdAt' | 'checkIns'>): Promise<TinyChangeExperiment>;
  addTinyChangeCheckIn(
    userId: string,
    experimentId: string,
    checkIn: { kind: 'noticed' | 'skipped-kindly' | 'adjusted'; note?: string },
  ): Promise<TinyChangeExperiment['checkIns'][number]>;
  addCapsule(userId: string, entry: Omit<TimeCapsuleEntry, 'id' | 'createdAt'>): Promise<TimeCapsuleEntry>;
  openCapsule(userId: string, id: string, reflectionAfterOpening?: string): Promise<void>;
  clearAllUserEntries(userId: string): Promise<void>;
}

function uid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

class BrowserEchoRepository implements EchoRepository {
  readonly storageMode = 'local' as const;

  private readAll(user?: EchoUserProfile | null): EchoWorkspaceData {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw) as EchoWorkspaceData;
    } catch {
      // ignore
    }
    const seed = createEmptyWorkspaceData(user ?? undefined);
    this.writeAll(seed);
    return seed;
  }

  private writeAll(data: EchoWorkspaceData): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore
    }
  }

  async load(user?: EchoUserProfile | null): Promise<EchoWorkspaceData> {
    const data = this.readAll(user);
    if (user) {
      data.profile = { ...data.profile, id: user.id, email: user.email || data.profile.email };
    }
    return data;
  }

  async saveProfile(_userId: string, patch: Partial<EchoUserProfile>): Promise<void> {
    const data = this.readAll();
    data.profile = { ...data.profile, ...patch };
    this.writeAll(data);
  }

  async savePreferences(_userId: string, prefs: UserPreferences): Promise<void> {
    const data = this.readAll();
    data.preferences = prefs;
    this.writeAll(data);
  }

  async addState(_userId: string, entry: Omit<PersonalStateEntry, 'id' | 'createdAt'>): Promise<PersonalStateEntry> {
    const data = this.readAll();
    const created: PersonalStateEntry = { ...entry, id: uid('st'), createdAt: new Date().toISOString() };
    data.states = [created, ...data.states];
    this.writeAll(data);
    return created;
  }

  async addWeather(_userId: string, entry: Omit<EmotionalWeatherEntry, 'id'>): Promise<EmotionalWeatherEntry> {
    const data = this.readAll();
    const created: EmotionalWeatherEntry = { ...entry, id: uid('wx') };
    data.weather = [created, ...data.weather];
    this.writeAll(data);
    return created;
  }

  async addReflection(_userId: string, entry: Omit<ReflectionEntry, 'id' | 'createdAt'>): Promise<ReflectionEntry> {
    const data = this.readAll();
    const created: ReflectionEntry = { ...entry, id: uid('ref'), createdAt: new Date().toISOString() };
    data.reflections = [created, ...data.reflections];
    this.writeAll(data);
    return created;
  }

  async deleteReflection(_userId: string, id: string): Promise<void> {
    const data = this.readAll();
    data.reflections = data.reflections.filter((r) => r.id !== id);
    this.writeAll(data);
  }

  async addUncertainty(_userId: string, entry: Omit<UncertaintyEntry, 'id' | 'createdAt'>): Promise<UncertaintyEntry> {
    const data = this.readAll();
    const created: UncertaintyEntry = { ...entry, id: uid('unc'), createdAt: new Date().toISOString() };
    data.uncertainties = [created, ...data.uncertainties];
    this.writeAll(data);
    return created;
  }

  async updateUncertainty(_userId: string, id: string, patch: Partial<UncertaintyEntry>): Promise<void> {
    const data = this.readAll();
    data.uncertainties = data.uncertainties.map((u) => (u.id === id ? { ...u, ...patch } : u));
    this.writeAll(data);
  }

  async addVoiceNote(
    _userId: string,
    entry: Omit<VoiceNoteEntry, 'id' | 'createdAt'> & { audioBlob?: Blob },
  ): Promise<VoiceNoteEntry> {
    const data = this.readAll();
    const { audioBlob: _ignored, ...rest } = entry;
    const created: VoiceNoteEntry = { ...rest, id: uid('vn'), createdAt: new Date().toISOString() };
    data.voiceNotes = [created, ...data.voiceNotes];
    this.writeAll(data);
    return created;
  }

  async addPattern(_userId: string, entry: Omit<PersonalPatternEntry, 'id' | 'createdAt'>): Promise<PersonalPatternEntry> {
    const data = this.readAll();
    const created: PersonalPatternEntry = { ...entry, id: uid('pat'), createdAt: new Date().toISOString() };
    data.patterns = [created, ...data.patterns];
    this.writeAll(data);
    return created;
  }

  async deletePattern(_userId: string, id: string): Promise<void> {
    const data = this.readAll();
    data.patterns = data.patterns.filter((p) => p.id !== id);
    this.writeAll(data);
  }

  async addExpectation(_userId: string, entry: Omit<ExpectationExperiment, 'id' | 'createdAt'>): Promise<ExpectationExperiment> {
    const data = this.readAll();
    const created: ExpectationExperiment = { ...entry, id: uid('exp'), createdAt: new Date().toISOString() };
    data.expectations = [created, ...data.expectations];
    this.writeAll(data);
    return created;
  }

  async updateExpectation(_userId: string, id: string, patch: Partial<ExpectationExperiment>): Promise<void> {
    const data = this.readAll();
    data.expectations = data.expectations.map((e) => (e.id === id ? { ...e, ...patch } : e));
    this.writeAll(data);
  }

  async addTinyChange(_userId: string, entry: Omit<TinyChangeExperiment, 'id' | 'createdAt' | 'checkIns'>): Promise<TinyChangeExperiment> {
    const data = this.readAll();
    const created: TinyChangeExperiment = { ...entry, id: uid('tc'), createdAt: new Date().toISOString(), checkIns: [] };
    data.tinyChanges = [created, ...data.tinyChanges];
    this.writeAll(data);
    return created;
  }

  async addTinyChangeCheckIn(
    _userId: string,
    experimentId: string,
    checkIn: { kind: 'noticed' | 'skipped-kindly' | 'adjusted'; note?: string },
  ) {
    const data = this.readAll();
    const created = { id: uid('ci'), date: new Date().toISOString().slice(0, 10), ...checkIn };
    data.tinyChanges = data.tinyChanges.map((tc) =>
      tc.id === experimentId ? { ...tc, checkIns: [created, ...tc.checkIns] } : tc,
    );
    this.writeAll(data);
    return created;
  }

  async addCapsule(_userId: string, entry: Omit<TimeCapsuleEntry, 'id' | 'createdAt'>): Promise<TimeCapsuleEntry> {
    const data = this.readAll();
    const created: TimeCapsuleEntry = { ...entry, id: uid('cap'), createdAt: new Date().toISOString() };
    data.capsules = [created, ...data.capsules];
    this.writeAll(data);
    return created;
  }

  async openCapsule(_userId: string, id: string, reflectionAfterOpening?: string): Promise<void> {
    const data = this.readAll();
    data.capsules = data.capsules.map((c) =>
      c.id === id
        ? {
            ...c,
            openedAt: c.openedAt ?? new Date().toISOString(),
            reflectionAfterOpening:
              reflectionAfterOpening !== undefined ? reflectionAfterOpening : c.reflectionAfterOpening,
          }
        : c,
    );
    this.writeAll(data);
  }

  async clearAllUserEntries(): Promise<void> {
    const data = this.readAll();
    this.writeAll({
      ...data,
      states: [],
      weather: [],
      reflections: [],
      uncertainties: [],
      voiceNotes: [],
      patterns: [],
      expectations: [],
      tinyChanges: [],
      capsules: [],
    });
  }
}

class SupabaseEchoRepository implements EchoRepository {
  readonly storageMode = 'supabase' as const;

  private client() {
    if (!supabase) throw new Error('Supabase client is not configured');
    return supabase;
  }

  async load(user?: EchoUserProfile | null): Promise<EchoWorkspaceData> {
    const sb = this.client();
    const userId = user?.id;
    if (!userId) return createEmptyWorkspaceData();

    const [
      profileRes,
      prefsRes,
      statesRes,
      weatherRes,
      reflectionsRes,
      uncertaintiesRes,
      voiceRes,
      patternsRes,
      expectationsRes,
      tinyRes,
      checkInsRes,
      capsulesRes,
    ] = await Promise.all([
      sb.from('profiles').select('*').eq('id', userId).maybeSingle(),
      sb.from('user_preferences').select('*').eq('user_id', userId).maybeSingle(),
      sb.from('personal_states').select('*').eq('user_id', userId).order('created_at', { ascending: false }),
      sb.from('emotional_weather').select('*').eq('user_id', userId).order('date', { ascending: false }),
      sb.from('reflections').select('*').eq('user_id', userId).order('created_at', { ascending: false }),
      sb.from('uncertainties').select('*').eq('user_id', userId).order('created_at', { ascending: false }),
      sb.from('voice_notes').select('*').eq('user_id', userId).order('created_at', { ascending: false }),
      sb.from('personal_patterns').select('*').eq('user_id', userId).order('created_at', { ascending: false }),
      sb.from('expectation_experiments').select('*').eq('user_id', userId).order('created_at', { ascending: false }),
      sb.from('tiny_change_experiments').select('*').eq('user_id', userId).order('created_at', { ascending: false }),
      sb.from('tiny_change_check_ins').select('*').eq('user_id', userId).order('created_at', { ascending: false }),
      sb.from('time_capsules').select('*').eq('user_id', userId).order('created_at', { ascending: false }),
    ]);

    const empty = createEmptyWorkspaceData(user);
    const pRow = profileRes.data;
    const prefRow = prefsRes.data;
    const checkInsByExp = new Map<string, TinyChangeExperiment['checkIns']>();
    for (const ci of checkInsRes.data ?? []) {
      const list = checkInsByExp.get(ci.experiment_id) ?? [];
      list.push({ id: ci.id, date: ci.date, kind: ci.kind, note: ci.note ?? undefined });
      checkInsByExp.set(ci.experiment_id, list);
    }

    return {
      profile: pRow
        ? {
            id: pRow.id,
            displayName: pRow.display_name,
            email: pRow.email,
            pronouns: pRow.pronouns ?? undefined,
            personalIntention: pRow.personal_intention ?? undefined,
            isPrototypeGuest: false,
            createdAt: pRow.created_at,
          }
        : empty.profile,
      preferences: prefRow
        ? {
            mood: prefRow.mood,
            reducedMotion: prefRow.reduced_motion,
            showOptionalPrompts: prefRow.show_optional_prompts,
            ai: {
              enabled: prefRow.ai_enabled,
              allowGentlePrompts: prefRow.ai_allow_gentle_prompts,
              allowPatternSummaries: prefRow.ai_allow_pattern_summaries,
              showFactVsSuggestionBadge: prefRow.ai_show_fact_vs_suggestion_badge,
            },
          }
        : empty.preferences,
      states: (statesRes.data ?? []).map((r) => ({
        id: r.id,
        createdAt: r.created_at,
        words: r.words ?? [],
        sensoryTexture: r.sensory_texture ?? undefined,
        energyPace: r.energy_pace ?? undefined,
        claritySense: r.clarity_sense ?? undefined,
        contextTags: r.context_tags ?? [],
        note: r.note ?? undefined,
      })),
      weather: (weatherRes.data ?? []).map((r) => ({
        id: r.id,
        date: r.date,
        weather: r.weather,
        temperatureNote: r.temperature_note ?? undefined,
        caption: r.caption ?? undefined,
        contextTags: r.context_tags ?? [],
      })),
      reflections: (reflectionsRes.data ?? []).map((r) => ({
        id: r.id,
        createdAt: r.created_at,
        updatedAt: r.updated_at ?? undefined,
        title: r.title ?? undefined,
        body: r.body,
        promptUsed: r.prompt_used ?? undefined,
        contextTags: r.context_tags ?? [],
        stateWords: r.state_words ?? [],
        isPrivateLocked: r.is_private_locked,
      })),
      uncertainties: (uncertaintiesRes.data ?? []).map((r) => ({
        id: r.id,
        createdAt: r.created_at,
        question: r.question,
        whatFeelsUnfinished: r.what_feels_unfinished ?? undefined,
        status: r.status,
        contextTags: r.context_tags ?? [],
        revisitNote: r.revisit_note ?? undefined,
      })),
      voiceNotes: await Promise.all(
        (voiceRes.data ?? []).map(async (r) => {
          let signedUrl: string | undefined = r.audio_data_url ?? undefined;
          if (r.audio_path) {
            const { data: signed } = await sb.storage
              .from('voice-notes')
              .createSignedUrl(r.audio_path, 3600);
            if (signed?.signedUrl) signedUrl = signed.signedUrl;
          }
          return {
            id: r.id,
            createdAt: r.created_at,
            title: r.title,
            durationSeconds: r.duration_seconds,
            audioPath: r.audio_path ?? undefined,
            audioDataUrl: signedUrl,
            waveformBars: r.waveform_bars ?? [],
            personalSummary: r.personal_summary ?? undefined,
            contextTags: r.context_tags ?? [],
          };
        }),
      ),
      patterns: (patternsRes.data ?? []).map((r) => ({
        id: r.id,
        createdAt: r.created_at,
        observation: r.observation,
        contextTags: r.context_tags ?? [],
        linkedWords: r.linked_words ?? [],
        confidence: r.confidence,
        personalCaveat: r.personal_caveat ?? undefined,
      })),
      expectations: (expectationsRes.data ?? []).map((r) => ({
        id: r.id,
        createdAt: r.created_at,
        situation: r.situation,
        expectedFeelingOrOutcome: r.expected_feeling_or_outcome,
        actualExperience: r.actual_experience ?? undefined,
        surpriseOrNuance: r.surprise_or_nuance ?? undefined,
        status: r.status,
        contextTags: r.context_tags ?? [],
      })),
      tinyChanges: (tinyRes.data ?? []).map((r) => ({
        id: r.id,
        createdAt: r.created_at,
        title: r.title,
        curiosityQuestion: r.curiosity_question ?? undefined,
        rhythmLabel: r.rhythm_label,
        archived: r.archived,
        checkIns: checkInsByExp.get(r.id) ?? [],
      })),
      capsules: (capsulesRes.data ?? []).map((r) => ({
        id: r.id,
        createdAt: r.created_at,
        unlockDate: r.unlock_date,
        title: r.title,
        letter: r.letter,
        presentWords: r.present_words ?? [],
        openedAt: r.opened_at ?? undefined,
        reflectionAfterOpening: r.reflection_after_opening ?? undefined,
      })),
    };
  }

  async saveProfile(userId: string, patch: Partial<EchoUserProfile>): Promise<void> {
    await this.client().from('profiles').upsert({
      id: userId,
      display_name: patch.displayName,
      pronouns: patch.pronouns ?? null,
      personal_intention: patch.personalIntention ?? null,
    });
  }

  async savePreferences(userId: string, prefs: UserPreferences): Promise<void> {
    await this.client().from('user_preferences').upsert({
      user_id: userId,
      mood: prefs.mood,
      reduced_motion: prefs.reducedMotion,
      show_optional_prompts: prefs.showOptionalPrompts,
      ai_enabled: prefs.ai.enabled,
      ai_allow_gentle_prompts: prefs.ai.allowGentlePrompts,
      ai_allow_pattern_summaries: prefs.ai.allowPatternSummaries,
      ai_show_fact_vs_suggestion_badge: prefs.ai.showFactVsSuggestionBadge,
      updated_at: new Date().toISOString(),
    });
  }

  async addState(userId: string, entry: Omit<PersonalStateEntry, 'id' | 'createdAt'>): Promise<PersonalStateEntry> {
    const { data, error } = await this.client()
      .from('personal_states')
      .insert({
        user_id: userId,
        words: entry.words,
        sensory_texture: entry.sensoryTexture ?? null,
        energy_pace: entry.energyPace ?? null,
        clarity_sense: entry.claritySense ?? null,
        context_tags: entry.contextTags,
        note: entry.note ?? null,
      })
      .select()
      .single();
    if (error) throw error;
    return { ...entry, id: data.id, createdAt: data.created_at };
  }

  async addWeather(userId: string, entry: Omit<EmotionalWeatherEntry, 'id'>): Promise<EmotionalWeatherEntry> {
    const { data, error } = await this.client()
      .from('emotional_weather')
      .insert({
        user_id: userId,
        date: entry.date,
        weather: entry.weather,
        temperature_note: entry.temperatureNote ?? null,
        caption: entry.caption ?? null,
        context_tags: entry.contextTags,
      })
      .select()
      .single();
    if (error) throw error;
    return { ...entry, id: data.id };
  }

  async addReflection(userId: string, entry: Omit<ReflectionEntry, 'id' | 'createdAt'>): Promise<ReflectionEntry> {
    const { data, error } = await this.client()
      .from('reflections')
      .insert({
        user_id: userId,
        title: entry.title ?? null,
        body: entry.body,
        prompt_used: entry.promptUsed ?? null,
        context_tags: entry.contextTags,
        state_words: entry.stateWords,
      })
      .select()
      .single();
    if (error) throw error;
    return { ...entry, id: data.id, createdAt: data.created_at };
  }

  async deleteReflection(userId: string, id: string): Promise<void> {
    await this.client().from('reflections').delete().eq('id', id).eq('user_id', userId);
  }

  async addUncertainty(userId: string, entry: Omit<UncertaintyEntry, 'id' | 'createdAt'>): Promise<UncertaintyEntry> {
    const { data, error } = await this.client()
      .from('uncertainties')
      .insert({
        user_id: userId,
        question: entry.question,
        what_feels_unfinished: entry.whatFeelsUnfinished ?? null,
        status: entry.status,
        context_tags: entry.contextTags,
      })
      .select()
      .single();
    if (error) throw error;
    return { ...entry, id: data.id, createdAt: data.created_at };
  }

  async updateUncertainty(userId: string, id: string, patch: Partial<UncertaintyEntry>): Promise<void> {
    await this.client()
      .from('uncertainties')
      .update({
        status: patch.status,
        revisit_note: patch.revisitNote,
      })
      .eq('id', id)
      .eq('user_id', userId);
  }

  async addVoiceNote(
    userId: string,
    entry: Omit<VoiceNoteEntry, 'id' | 'createdAt'> & { audioBlob?: Blob },
  ): Promise<VoiceNoteEntry> {
    const sb = this.client();
    let audioPath: string | undefined;
    let signedUrl: string | undefined = entry.audioDataUrl;

    if (entry.audioBlob) {
      const filePath = `${userId}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.webm`;
      const { error: uploadError } = await sb.storage
        .from('voice-notes')
        .upload(filePath, entry.audioBlob, { contentType: 'audio/webm', upsert: false });
      if (!uploadError) {
        audioPath = filePath;
        const { data: signed } = await sb.storage.from('voice-notes').createSignedUrl(filePath, 3600);
        if (signed?.signedUrl) signedUrl = signed.signedUrl;
      }
    }

    const { data, error } = await sb
      .from('voice_notes')
      .insert({
        user_id: userId,
        title: entry.title,
        duration_seconds: entry.durationSeconds,
        audio_path: audioPath ?? null,
        audio_data_url: audioPath ? null : (entry.audioDataUrl ?? null),
        waveform_bars: entry.waveformBars,
        personal_summary: entry.personalSummary ?? null,
        context_tags: entry.contextTags,
      })
      .select()
      .single();
    if (error) throw error;
    return {
      id: data.id,
      createdAt: data.created_at,
      title: entry.title,
      durationSeconds: entry.durationSeconds,
      audioPath,
      audioDataUrl: signedUrl,
      waveformBars: entry.waveformBars,
      personalSummary: entry.personalSummary,
      contextTags: entry.contextTags,
    };
  }

  async addPattern(userId: string, entry: Omit<PersonalPatternEntry, 'id' | 'createdAt'>): Promise<PersonalPatternEntry> {
    const { data, error } = await this.client()
      .from('personal_patterns')
      .insert({
        user_id: userId,
        observation: entry.observation,
        context_tags: entry.contextTags,
        linked_words: entry.linkedWords,
        confidence: entry.confidence,
        personal_caveat: entry.personalCaveat ?? null,
      })
      .select()
      .single();
    if (error) throw error;
    return { ...entry, id: data.id, createdAt: data.created_at };
  }

  async deletePattern(userId: string, id: string): Promise<void> {
    await this.client().from('personal_patterns').delete().eq('id', id).eq('user_id', userId);
  }

  async addExpectation(userId: string, entry: Omit<ExpectationExperiment, 'id' | 'createdAt'>): Promise<ExpectationExperiment> {
    const { data, error } = await this.client()
      .from('expectation_experiments')
      .insert({
        user_id: userId,
        situation: entry.situation,
        expected_feeling_or_outcome: entry.expectedFeelingOrOutcome,
        status: entry.status,
        context_tags: entry.contextTags,
      })
      .select()
      .single();
    if (error) throw error;
    return { ...entry, id: data.id, createdAt: data.created_at };
  }

  async updateExpectation(userId: string, id: string, patch: Partial<ExpectationExperiment>): Promise<void> {
    await this.client()
      .from('expectation_experiments')
      .update({
        actual_experience: patch.actualExperience,
        surprise_or_nuance: patch.surpriseOrNuance,
        status: patch.status,
      })
      .eq('id', id)
      .eq('user_id', userId);
  }

  async addTinyChange(userId: string, entry: Omit<TinyChangeExperiment, 'id' | 'createdAt' | 'checkIns'>): Promise<TinyChangeExperiment> {
    const { data, error } = await this.client()
      .from('tiny_change_experiments')
      .insert({
        user_id: userId,
        title: entry.title,
        curiosity_question: entry.curiosityQuestion ?? null,
        rhythm_label: entry.rhythmLabel,
      })
      .select()
      .single();
    if (error) throw error;
    return { ...entry, id: data.id, createdAt: data.created_at, checkIns: [] };
  }

  async addTinyChangeCheckIn(
    userId: string,
    experimentId: string,
    checkIn: { kind: 'noticed' | 'skipped-kindly' | 'adjusted'; note?: string },
  ) {
    const { data, error } = await this.client()
      .from('tiny_change_check_ins')
      .insert({
        user_id: userId,
        experiment_id: experimentId,
        date: new Date().toISOString().slice(0, 10),
        kind: checkIn.kind,
        note: checkIn.note ?? null,
      })
      .select()
      .single();
    if (error) throw error;
    return { id: data.id, date: data.date, kind: data.kind, note: data.note ?? undefined };
  }

  async addCapsule(userId: string, entry: Omit<TimeCapsuleEntry, 'id' | 'createdAt'>): Promise<TimeCapsuleEntry> {
    const { data, error } = await this.client()
      .from('time_capsules')
      .insert({
        user_id: userId,
        unlock_date: entry.unlockDate,
        title: entry.title,
        letter: entry.letter,
        present_words: entry.presentWords,
      })
      .select()
      .single();
    if (error) throw error;
    return { ...entry, id: data.id, createdAt: data.created_at };
  }

  async openCapsule(userId: string, id: string, reflectionAfterOpening?: string): Promise<void> {
    await this.client()
      .from('time_capsules')
      .update({
        opened_at: new Date().toISOString(),
        reflection_after_opening: reflectionAfterOpening ?? null,
      })
      .eq('id', id)
      .eq('user_id', userId);
  }

  async clearAllUserEntries(userId: string): Promise<void> {
    const sb = this.client();
    await Promise.all([
      sb.from('personal_states').delete().eq('user_id', userId),
      sb.from('emotional_weather').delete().eq('user_id', userId),
      sb.from('reflections').delete().eq('user_id', userId),
      sb.from('uncertainties').delete().eq('user_id', userId),
      sb.from('voice_notes').delete().eq('user_id', userId),
      sb.from('personal_patterns').delete().eq('user_id', userId),
      sb.from('expectation_experiments').delete().eq('user_id', userId),
      sb.from('tiny_change_experiments').delete().eq('user_id', userId),
      sb.from('time_capsules').delete().eq('user_id', userId),
    ]);
  }
}

export function createEchoRepository(): EchoRepository {
  if (isSupabaseConfigured && supabase) {
    return new SupabaseEchoRepository();
  }
  return new BrowserEchoRepository();
}

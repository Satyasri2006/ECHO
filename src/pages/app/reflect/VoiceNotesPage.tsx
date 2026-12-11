import React, { useEffect, useRef, useState } from 'react';
import {
  InkMicVoiceIcon,
  InkPauseIcon,
  InkPlayIcon,
  InkStopIcon,
} from '@/components/icons/HandDrawnIcons';
import { EchoBadge } from '@/components/ui/EchoBadge';
import { EchoButton } from '@/components/ui/EchoButton';
import { EchoCard } from '@/components/ui/EchoCard';
import { EchoInput, EchoTextarea, FieldWrapper } from '@/components/ui/EchoInput';
import { EmptyState, FeedbackBanner, LoadingState, PageHeader, TagInput } from '@/components/ui/EchoStates';
import { useEchoData } from '@/context/EchoDataContext';
import { formatDateTime, formatDuration } from '@/utils/formatters';

export function VoiceNotesPage() {
  const { data, loading, addVoiceNote } = useEchoData();
  const [title, setTitle] = useState('');
  const [personalSummary, setPersonalSummary] = useState('');
  const [contextTags, setContextTags] = useState<string[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [recordedUrl, setRecordedUrl] = useState<string | undefined>(undefined);
  const [recordedBlob, setRecordedBlob] = useState<Blob | undefined>(undefined);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (audioRef.current) audioRef.current.pause();
    };
  }, []);

  if (loading || !data) {
    return <LoadingState message="Loading your voice notes..." />;
  }

  const startRecording = async () => {
    setFeedback(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setFeedback('Microphone recording is unavailable in this browser context. You can still save a spoken-note reflection card below.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        setRecordedBlob(blob);
        const url = URL.createObjectURL(blob);
        setRecordedUrl(url);
        stream.getTracks().forEach((t) => t.stop());
      };
      recorder.start();
      mediaRecorderRef.current = recorder;
      setRecordSeconds(0);
      setIsRecording(true);
      timerRef.current = window.setInterval(() => {
        setRecordSeconds((s) => s + 1);
      }, 1000);
    } catch {
      setFeedback('Microphone permission was not granted. You can still log a voice-note summary manually.');
    }
  };

  const stopRecording = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const bars = Array.from({ length: 20 }, () => Math.floor(20 + Math.random() * 55));
    await addVoiceNote({
      title: title.trim() || 'Spoken reflection',
      durationSeconds: recordSeconds > 0 ? recordSeconds : 42,
      audioBlob: recordedBlob,
      audioDataUrl: recordedUrl,
      waveformBars: bars,
      personalSummary: personalSummary.trim() || undefined,
      contextTags,
    });
    setTitle('');
    setPersonalSummary('');
    setContextTags([]);
    setRecordSeconds(0);
    setRecordedUrl(undefined);
    setRecordedBlob(undefined);
    setFeedback('Saved voice note to your space.');
  };

  const togglePlay = (id: string, audioUrl?: string) => {
    if (playingId === id) {
      audioRef.current?.pause();
      setPlayingId(null);
      return;
    }
    if (audioUrl) {
      if (audioRef.current) audioRef.current.pause();
      const audio = new Audio(audioUrl);
      audio.onended = () => setPlayingId(null);
      audioRef.current = audio;
      void audio.play();
      setPlayingId(id);
    } else {
      // Sample entries have no bundled audio file; toggle calm visual playback indicator
      setPlayingId(id);
      setTimeout(() => {
        setPlayingId((curr) => (curr === id ? null : curr));
      }, 3000);
    }
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Reflect"
        title="Reflection Voice Notes"
        description="Sometimes speaking out loud feels lighter than typing. Record a quiet audio note or jot down what you remember saying—no automated transcription or emotion scoring."
      />

      <FeedbackBanner message={feedback} onDismiss={() => setFeedback(null)} />

      <EchoCard padding="lg" className="space-y-6">
        <div
          className="rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          style={{
            backgroundColor: 'var(--echo-surface-alt)',
            border: '1px solid var(--echo-border)',
          }}
        >
          <div className="flex items-center gap-3.5">
            <div
              className={`h-12 w-12 rounded-2xl flex items-center justify-center ${
                isRecording ? 'animate-echo-pulse' : ''
              }`}
              style={{
                backgroundColor: isRecording ? 'var(--echo-accent-3)' : 'var(--echo-pill-bg)',
              }}
            >
              <InkMicVoiceIcon className="h-6 w-6" />
            </div>
            <div>
              <p className="font-medium text-sm">
                {isRecording
                  ? 'Listening quietly...'
                  : recordedUrl
                    ? 'Recording captured for this session'
                    : 'Ready to record when you are'}
              </p>
              <p className="text-xs mt-0.5" style={{ color: 'var(--echo-text-muted)' }}>
                Duration: {formatDuration(recordSeconds)}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {!isRecording ? (
              <EchoButton type="button" onClick={startRecording}>
                <InkMicVoiceIcon className="h-4 w-4" />
                Start voice note
              </EchoButton>
            ) : (
              <EchoButton type="button" variant="secondary" onClick={stopRecording}>
                <InkStopIcon className="h-4 w-4" />
                Stop ({formatDuration(recordSeconds)})
              </EchoButton>
            )}
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <FieldWrapper id="vn-title" label="Title" optional>
            <EchoInput
              id="vn-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Walk along the canal before rain"
            />
          </FieldWrapper>

          <FieldWrapper id="vn-summary" label="Your own summary or memory of what you said" optional>
            <EchoTextarea
              id="vn-summary"
              rows={3}
              value={personalSummary}
              onChange={(e) => setPersonalSummary(e.target.value)}
              placeholder="Skip if you only want to keep the recording..."
            />
          </FieldWrapper>

          <FieldWrapper id="vn-context" label="Context" optional>
            <TagInput tags={contextTags} onChange={setContextTags} />
          </FieldWrapper>

          <div className="flex justify-end">
            <EchoButton type="submit">Save voice note</EchoButton>
          </div>
        </form>
      </EchoCard>

      <section className="space-y-4">
        <h2 className="text-2xl font-serif-display">Saved voice notes</h2>
        {data.voiceNotes.length === 0 ? (
          <EmptyState
            icon={<InkMicVoiceIcon className="h-6 w-6" />}
            title="No voice notes recorded yet"
            description="Your spoken reflections will appear here with gentle waveforms."
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {data.voiceNotes.map((vn) => {
              const isPlaying = playingId === vn.id;
              return (
                <EchoCard key={vn.id} padding="md" className="space-y-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-medium">{vn.title}</h3>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--echo-text-muted)' }}>
                        {formatDateTime(vn.createdAt)} · {formatDuration(vn.durationSeconds)}
                      </p>
                    </div>
                    <EchoButton
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => togglePlay(vn.id, vn.audioDataUrl)}
                      aria-label={isPlaying ? `Pause ${vn.title}` : `Play ${vn.title}`}
                    >
                      {isPlaying ? <InkPauseIcon className="h-4 w-4" /> : <InkPlayIcon className="h-4 w-4" />}
                      {isPlaying ? 'Playing' : vn.audioDataUrl ? 'Listen' : 'Preview'}
                    </EchoButton>
                  </div>

                  {/* Calm waveform bars */}
                  <div className="flex items-end gap-1 h-10 px-1" aria-hidden="true">
                    {vn.waveformBars.map((bar, idx) => (
                      <span
                        key={idx}
                        className="flex-1 rounded-full transition-all duration-300"
                        style={{
                          height: `${Math.max(18, bar)}%`,
                          backgroundColor: isPlaying
                            ? 'var(--echo-accent-3)'
                            : 'var(--echo-accent-1)',
                          opacity: isPlaying ? 0.95 : 0.55,
                        }}
                      />
                    ))}
                  </div>

                  {vn.personalSummary && (
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--echo-text-secondary)' }}>
                      {vn.personalSummary}
                    </p>
                  )}

                  {vn.contextTags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {vn.contextTags.map((t) => (
                        <EchoBadge key={t} tone="neutral">
                          {t}
                        </EchoBadge>
                      ))}
                    </div>
                  )}
                </EchoCard>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

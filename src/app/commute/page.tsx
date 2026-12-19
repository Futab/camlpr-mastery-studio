"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Download,
  Headphones,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  ScrollText,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import { COMMUTE_PACKS } from "@/data/commutePacks";
import rawTimings from "@/data/modules/audioTimings.json";
import type { CommutePack } from "@/types/portal";
import { useProgress } from "@/components/ProgressProvider";
import { useAudioPlayer } from "@/components/AudioPlayerProvider";
import { ReadAloudButton } from "@/components/ReadAloudButton";

interface TimingEntry {
  durationSec: number;
  audioUrl?: string;
  chapters: Record<string, number>;
  turns: Record<string, { startSec: number; endSec: number }>;
}

const TIMINGS = rawTimings as Record<string, TimingEntry>;

function applyTiming(pack: CommutePack): CommutePack {
  const t = TIMINGS[pack.id];
  if (!t) return pack;
  return {
    ...pack,
    audioUrl: t.audioUrl ?? pack.audioUrl,
    audioDurationSec: t.durationSec,
    podcastChapters: pack.podcastChapters.map((ch) => ({
      ...ch,
      startSec: t.chapters[String(ch.index)] ?? ch.startSec,
    })),
    podcastTranscript: pack.podcastTranscript.map((turn) => {
      const span = t.turns[turn.id];
      return span ? { ...turn, startSec: span.startSec, endSec: span.endSec } : turn;
    }),
  };
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export default function CommuteAudioPage() {
  const packs = useMemo(() => COMMUTE_PACKS.map(applyTiming), []);
  const [activeId, setActiveId] = useState<string>(packs[0].id);
  const pack = useMemo(() => packs.find((p) => p.id === activeId) ?? packs[0], [packs, activeId]);

  const { state } = useProgress();
  const audio = useAudioPlayer();
  const [showTranscript, setShowTranscript] = useState(true);
  const [revealedCards, setRevealedCards] = useState<Record<string, boolean>>({});
  const [showPwaGuide, setShowPwaGuide] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installedMsg, setInstalledMsg] = useState(false);

  const thisTrack = useMemo(
    () => ({
      id: pack.id,
      code: pack.badge.split("·")[0].trim(),
      title: pack.title,
      subtitle: pack.subtitle,
      album: "CAMLPR Mastery Studio — Rapid-Fire Commute Drills",
      audioUrl: pack.audioUrl,
      durationSec: pack.audioDurationSec || 720,
      href: "/commute",
    }),
    [pack]
  );

  // Register inline player so GlobalMiniPlayer takes over automatically when she navigates away!
  useEffect(() => {
    audio.setFullPlayerId(pack.id);
    return () => audio.setFullPlayerId(null);
  }, [pack.id, audio.setFullPlayerId]);

  // Capture Android/Desktop native PWA install prompt when available
  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const isCurrent = audio.track?.id === pack.id;
  const playing = isCurrent && audio.playing;
  const duration = isCurrent ? audio.duration : thisTrack.durationSec;
  const savedSec = state.audioProgress[pack.id] || 0;
  const currentTime = isCurrent ? audio.currentTime : savedSec > 5 && savedSec < duration - 5 ? savedSec : 0;
  const rate = audio.rate;

  const handleTogglePlay = () => {
    if (!isCurrent) audio.loadTrack(thisTrack, true);
    else audio.togglePlay();
  };

  const handleSeek = (sec: number) => {
    if (!isCurrent) audio.loadTrack(thisTrack, false, sec);
    else audio.seekTo(sec);
  };

  const handleSkip = (delta: number) => {
    if (!isCurrent) audio.loadTrack(thisTrack, true, Math.max(0, currentTime + delta));
    else audio.skip(delta);
  };

  const handleJumpAndPlay = (sec: number) => {
    if (!isCurrent) audio.loadTrack(thisTrack, true, sec);
    else {
      audio.seekTo(sec);
      if (!audio.playing) audio.togglePlay();
    }
  };

  const activeChapter = useMemo(() => {
    let cur = pack.podcastChapters[0];
    for (const ch of pack.podcastChapters) {
      if (currentTime >= ch.startSec - 0.25) cur = ch;
    }
    return cur;
  }, [pack.podcastChapters, currentTime]);

  const downloadHref = pack.audioUrl.startsWith("http")
    ? `${pack.audioUrl}${pack.audioUrl.includes("?") ? "&" : "?"}download=1`
    : pack.audioUrl;

  const triggerPwaInstall = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const res = await installPrompt.userChoice;
    if (res.outcome === "accepted") {
      setInstalledMsg(true);
      setInstallPrompt(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="warm-card rounded-3xl p-6 md:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2.5 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-200">
            <Headphones className="w-3.5 h-3.5" /> Phone &amp; Work-Break Listening · Keeps Playing Across Pages
          </span>
          <h1 className="font-serif text-3xl font-bold text-[#1F2937] dark:text-[#F3F0EA]">
            Rapid-Fire Commute Audio Packs
          </h1>
          <p className="text-sm text-[#57534E] dark:text-slate-300 leading-relaxed">
            Three high-speed, 11–13 minute conversational rapid-fire drills with <strong>Dr. Maya &amp; Sam</strong> designed for daily work breaks and commutes. Lock-screen controls and 1-click MP3 downloads work right on your phone, with progress synced to your laptop &amp; tablet.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col gap-2 shrink-0">
          {installPrompt && (
            <button
              type="button"
              onClick={triggerPwaInstall}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold shadow-sm"
            >
              <Smartphone className="w-4 h-4" /> Install App on Device
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowPwaGuide((v) => !v)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl warm-subtle hover:bg-[#EAE1D2] text-xs font-bold text-[#1F2937] dark:text-slate-200"
          >
            <Smartphone className="w-4 h-4 text-teal-700" />
            {showPwaGuide ? "Hide Phone Install Guide" : "Add to Phone Home Screen"}
          </button>
        </div>
      </div>

      {/* Collapsible Phone Home-Screen Install Guide */}
      {(showPwaGuide || installedMsg) && (
        <div className="rounded-2xl p-5 bg-teal-50/75 dark:bg-teal-950/35 border border-teal-200 dark:border-teal-900 space-y-3">
          {installedMsg ? (
            <div className="text-sm font-bold text-emerald-800 dark:text-emerald-300">
              ✓ CAMLPR Mastery Studio has been added to your home screen! Open it anytime like a native app.
            </div>
          ) : (
            <>
              <div className="text-xs font-bold uppercase tracking-wider text-teal-900 dark:text-teal-300 flex items-center gap-1.5">
                <Smartphone className="w-4 h-4" /> 1-Minute Setup: Turn CAMLPR Studio into a Full-Screen Phone App
              </div>
              <div className="grid md:grid-cols-2 gap-3 text-xs text-[#1F2937] dark:text-slate-200">
                <div className="rounded-xl p-3.5 bg-white/80 dark:bg-slate-900/70 border border-teal-200/70 space-y-1">
                  <div className="font-bold text-teal-900 dark:text-teal-300">iPhone / iPad (Safari)</div>
                  <p>1. Open this site in <strong>Safari</strong> and tap the <strong>Share</strong> icon (square with upward arrow).</p>
                  <p>2. Scroll down and tap <strong>&ldquo;Add to Home Screen&rdquo;</strong> → tap <strong>Add</strong>.</p>
                </div>
                <div className="rounded-xl p-3.5 bg-white/80 dark:bg-slate-900/70 border border-teal-200/70 space-y-1">
                  <div className="font-bold text-teal-900 dark:text-teal-300">Android / Windows Tablet (Chrome / Edge)</div>
                  <p>1. Tap the <strong>3-dot menu (⋮)</strong> in the browser toolbar.</p>
                  <p>2. Tap <strong>&ldquo;Install app&rdquo;</strong> or <strong>&ldquo;Add to Home screen&rdquo;</strong> for full-screen commute audio.</p>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* Pack Selector Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        {packs.map((p) => {
          const selected = p.id === pack.id;
          const pSaved = state.audioProgress[p.id] || 0;
          const pct = p.audioDurationSec ? Math.min(100, Math.round((pSaved / p.audioDurationSec) * 100)) : 0;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setActiveId(p.id)}
              className={`text-left rounded-2xl p-5 transition-all flex flex-col justify-between gap-3 border-2 ${
                selected
                  ? "bg-teal-50/70 dark:bg-teal-950/30 border-teal-700 shadow-sm"
                  : "warm-card border-transparent hover:border-teal-600/50"
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900">
                    {p.badge}
                  </span>
                  <span className="text-xs font-bold text-teal-800 dark:text-teal-300">
                    ~{Math.round((p.audioDurationSec || 720) / 60)} min
                  </span>
                </div>
                <h2 className="font-serif text-base font-bold text-[#1F2937] dark:text-[#F3F0EA]">
                  {p.title}
                </h2>
                <p className="text-xs text-[#57534E] dark:text-slate-300 leading-relaxed">
                  {p.subtitle}
                </p>
              </div>
              <div className="space-y-1">
                <div className="h-1.5 rounded-full bg-[#E6DDD0] dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-teal-700 rounded-full" style={{ width: `${pct}%` }} />
                </div>
                <div className="flex justify-between text-[11px] text-[#57534E]">
                  <span>{p.flashcards.length} quick flashcards</span>
                  <span>{pct > 0 ? `${pct}% listened` : "Ready to play"}</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Audio Player (powered by Global AudioPlayerProvider) */}
      <div className="warm-card rounded-3xl p-5 md:p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
              <Zap className="w-3.5 h-3.5" /> {pack.badge}
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#1F2937] dark:text-[#F3F0EA] mt-0.5">
              {pack.title}
            </h2>
            <p className="text-xs text-[#57534E] mt-1">
              Now in Chapter {(activeChapter?.index ?? 0) + 1}: <strong>{activeChapter?.title}</strong>
            </p>
          </div>
          <a
            href={downloadHref}
            download={`${pack.id}.mp3`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl warm-subtle hover:bg-[#EAE1D2] text-xs font-bold text-[#1F2937] dark:text-slate-200"
          >
            <Download className="w-3.5 h-3.5 text-teal-700" /> Download MP3 for Offline Phone
          </a>
        </div>

        {/* Scrubber */}
        <div className="space-y-1.5">
          <input
            type="range"
            min={0}
            max={Math.max(1, duration)}
            step={0.5}
            value={Math.min(currentTime, duration)}
            onChange={(e) => handleSeek(Number(e.target.value))}
            className="w-full studio-range cursor-pointer"
          />
          <div className="flex justify-between text-xs font-mono text-[#57534E]">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleSkip(-15)}
              className="px-3 py-2 rounded-xl warm-subtle hover:bg-[#EAE1D2] text-xs font-bold inline-flex items-center gap-1"
            >
              <RotateCcw className="w-4 h-4" /> 15s
            </button>
            <button
              type="button"
              onClick={handleTogglePlay}
              className="px-5 py-2.5 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-bold inline-flex items-center gap-2 shadow-sm"
            >
              {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {playing ? "Pause Drill" : "Play Commute Drill"}
            </button>
            <button
              type="button"
              onClick={() => handleSkip(15)}
              className="px-3 py-2 rounded-xl warm-subtle hover:bg-[#EAE1D2] text-xs font-bold inline-flex items-center gap-1"
            >
              15s <RotateCw className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            {[0.85, 1.0, 1.15, 1.25, 1.5].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => audio.setPlaybackRate(r)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                  rate === r ? "bg-teal-700 text-white" : "warm-subtle text-[#57534E]"
                }`}
              >
                {r}x
              </button>
            ))}
          </div>
        </div>

        {/* Chapter Jump Pills */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-2 border-t border-[#E6DDD0] dark:border-slate-800">
          {pack.podcastChapters.map((ch) => {
            const isCur = activeChapter?.index === ch.index;
            return (
              <button
                key={ch.index}
                type="button"
                onClick={() => handleJumpAndPlay(ch.startSec)}
                className={`text-left p-3 rounded-xl border transition-colors ${
                  isCur
                    ? "bg-teal-50 dark:bg-teal-950/40 border-teal-600"
                    : "bg-[#FAF7F2] dark:bg-slate-900 border-[#E6DDD0] dark:border-slate-800 hover:border-teal-500"
                }`}
              >
                <div className="flex justify-between text-[11px] font-bold text-teal-800 dark:text-teal-300">
                  <span>Ch. {ch.index + 1}</span>
                  <span>{formatTime(ch.startSec)}</span>
                </div>
                <div className="text-xs font-bold text-[#1F2937] dark:text-[#F3F0EA] mt-0.5 line-clamp-2">
                  {ch.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Quick-Glance Flashcards */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-serif text-xl font-bold text-[#1F2937] dark:text-[#F3F0EA] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-700" /> Quick-Glance Rapid-Fire Flashcards ({pack.flashcards.length})
            </h2>
            <p className="text-xs text-[#57534E]">
              Tap any card to reveal the Canadian 2026 answer &amp; exam trap, or tap Listen for instant voice read-aloud.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              const allShown = pack.flashcards.every((_, i) => revealedCards[`${pack.id}-${i}`]);
              const next: Record<string, boolean> = {};
              pack.flashcards.forEach((_, i) => {
                next[`${pack.id}-${i}`] = !allShown;
              });
              setRevealedCards((prev) => ({ ...prev, ...next }));
            }}
            className="px-3 py-1.5 rounded-xl warm-subtle hover:bg-[#EAE1D2] text-xs font-bold"
          >
            Toggle All Answers
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-3.5">
          {pack.flashcards.map((fc, idx) => {
            const key = `${pack.id}-${idx}`;
            const shown = !!revealedCards[key];
            return (
              <div key={key} className="warm-card rounded-2xl p-4 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setRevealedCards((prev) => ({ ...prev, [key]: !prev[key] }))}
                    className="text-left flex-1"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
                      Card #{idx + 1} · Tap to {shown ? "hide" : "reveal"}
                    </div>
                    <div className="font-serif text-sm font-bold text-[#1F2937] dark:text-[#F3F0EA] mt-0.5">
                      {fc.prompt}
                    </div>
                  </button>
                  <ReadAloudButton
                    text={`${fc.prompt}. Answer: ${fc.answer}. ${fc.trap ? `Exam trap: ${fc.trap}` : ""}`}
                    compact
                  />
                </div>
                {shown && (
                  <div className="space-y-1.5 pt-2 border-t border-[#E6DDD0] dark:border-slate-800 text-xs">
                    <div className="font-semibold text-emerald-900 dark:text-emerald-300 bg-emerald-50/80 dark:bg-emerald-950/30 rounded-xl p-2.5">
                      {fc.answer}
                    </div>
                    {fc.trap && (
                      <div className="text-rose-900 dark:text-rose-300 bg-rose-50/70 dark:bg-rose-950/25 rounded-xl p-2.5">
                        <strong>Exam Trap:</strong> {fc.trap}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Synced Transcript */}
      <div className="warm-card rounded-2xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-lg font-bold flex items-center gap-2">
            <ScrollText className="w-5 h-5 text-teal-700" /> Synced Dialogue Transcript ({pack.podcastTranscript.length} Turns)
          </h3>
          <button
            type="button"
            onClick={() => setShowTranscript((v) => !v)}
            className="px-3 py-1 rounded-lg warm-subtle text-xs font-bold"
          >
            {showTranscript ? "Hide Transcript" : "Show Transcript"}
          </button>
        </div>

        {showTranscript && (
          <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
            {pack.podcastTranscript.map((turn) => {
              const isActive =
                turn.startSec !== undefined &&
                turn.endSec !== undefined &&
                currentTime >= turn.startSec &&
                currentTime < turn.endSec;
              return (
                <button
                  key={turn.id}
                  type="button"
                  onClick={() => turn.startSec !== undefined && handleJumpAndPlay(turn.startSec)}
                  className={`w-full text-left p-3 rounded-xl border transition-colors text-xs leading-relaxed ${
                    isActive
                      ? "bg-teal-50 dark:bg-teal-950/40 border-teal-600"
                      : "bg-[#FAF7F2]/60 dark:bg-slate-900/50 border-transparent hover:border-[#E6DDD0]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className={`font-bold ${
                        turn.speaker === "Dr. Maya" ? "text-teal-800 dark:text-teal-300" : "text-amber-800 dark:text-amber-300"
                      }`}
                    >
                      {turn.speaker}
                    </span>
                    {turn.startSec !== undefined && (
                      <span className="font-mono text-[10px] text-[#57534E]">{formatTime(turn.startSec)}</span>
                    )}
                  </div>
                  <p className="text-[#1F2937] dark:text-slate-200">{turn.text}</p>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Back to Exams Shortcut */}
      <div className="warm-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs text-[#57534E]">
          Finished your break listen? Jump straight into a full-length 60-Q CAMLPR simulation or your midnight modules.
        </div>
        <Link
          href="/exams"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold"
        >
          Open CAMLPR Mock Center <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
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
  Sparkles,
  Zap,
} from "lucide-react";
import { COMMUTE_PACKS } from "@/data/commutePacks";
import rawTimings from "@/data/modules/audioTimings.json";
import type { CommutePack } from "@/types/portal";
import { useProgress } from "@/components/ProgressProvider";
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

export default function CommuteAudioPage() {
  const packs = useMemo(() => COMMUTE_PACKS.map(applyTiming), []);
  const [activeId, setActiveId] = useState<string>(packs[0].id);
  const pack = useMemo(() => packs.find((p) => p.id === activeId) ?? packs[0], [packs, activeId]);

  const { state, saveAudioPosition, logStudyMinutes } = useProgress();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lastSavedRef = useRef(0);

  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(pack.audioDurationSec || 720);
  const [rate, setRate] = useState(1.0);
  const [showTranscript, setShowTranscript] = useState(true);
  const [revealedCards, setRevealedCards] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setPlaying(false);
    setDuration(pack.audioDurationSec || 720);
    const saved = state.audioProgress[pack.id] || 0;
    setCurrentTime(saved);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.load();
      audioRef.current.playbackRate = rate;
      if (saved > 5) {
        audioRef.current.currentTime = saved;
      }
    }
  }, [pack.id, pack.audioDurationSec]);

  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: pack.title,
      artist: "Dr. Maya & Sam · CAMLPR Commute Drill",
      album: "CAMLPR Mastery Studio — Rapid-Fire Audio",
    });
    navigator.mediaSession.setActionHandler("play", () => audioRef.current?.play());
    navigator.mediaSession.setActionHandler("pause", () => audioRef.current?.pause());
    navigator.mediaSession.setActionHandler("seekbackward", () => {
      if (audioRef.current) audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 15);
    });
    navigator.mediaSession.setActionHandler("seekforward", () => {
      if (audioRef.current) audioRef.current.currentTime = Math.min(duration, audioRef.current.currentTime + 15);
    });
  }, [pack.title, duration]);

  const togglePlay = () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      el.playbackRate = rate;
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  };

  const seekTo = (sec: number) => {
    const el = audioRef.current;
    const clamped = Math.max(0, Math.min(duration, sec));
    if (el) {
      el.currentTime = clamped;
      setCurrentTime(clamped);
    }
  };

  const changeRate = (next: number) => {
    setRate(next);
    if (audioRef.current) audioRef.current.playbackRate = next;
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

  return (
    <div className="space-y-6">
      <div className="warm-card rounded-3xl p-6 md:p-7 space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-200">
          <Headphones className="w-3.5 h-3.5" /> Phone &amp; Work-Break Listening · Full-US-Duo Audio
        </span>
        <h1 className="font-serif text-3xl font-bold text-[#1F2937] dark:text-[#F3F0EA]">
          Rapid-Fire Commute Audio Packs
        </h1>
        <p className="text-sm text-[#57534E] dark:text-slate-300 max-w-3xl leading-relaxed">
          Three high-speed, 11–13 minute conversational rapid-fire drills with <strong>Dr. Maya &amp; Sam</strong> designed for daily work breaks and commutes. Lock-screen controls and 1-click MP3 downloads work right on your phone, with progress synced to your laptop &amp; tablet.
        </p>
      </div>

      {/* Pack Selector Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        {packs.map((p) => {
          const selected = p.id === pack.id;
          const savedSec = state.audioProgress[p.id] || 0;
          const pct = p.audioDurationSec ? Math.min(100, Math.round((savedSec / p.audioDurationSec) * 100)) : 0;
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

      {/* Active Audio Player */}
      <div className="warm-card rounded-3xl p-5 md:p-6 space-y-5">
        <audio
          ref={audioRef}
          src={pack.audioUrl}
          preload="metadata"
          onLoadedMetadata={(e) => {
            const d = e.currentTarget.duration;
            if (Number.isFinite(d) && d > 10) setDuration(d);
            const saved = state.audioProgress[pack.id];
            if (saved && saved > 5 && saved < d - 5) {
              e.currentTarget.currentTime = saved;
              setCurrentTime(saved);
            }
          }}
          onTimeUpdate={(e) => {
            const t = e.currentTarget.currentTime;
            setCurrentTime(t);
            if (Math.abs(t - lastSavedRef.current) >= 10) {
              lastSavedRef.current = t;
              saveAudioPosition(pack.id, Math.floor(t));
            }
          }}
          onPlay={() => setPlaying(true)}
          onPause={() => {
            setPlaying(false);
            if (audioRef.current) {
              saveAudioPosition(pack.id, Math.floor(audioRef.current.currentTime));
              logStudyMinutes(1);
            }
          }}
          onEnded={() => {
            setPlaying(false);
            saveAudioPosition(pack.id, Math.floor(duration));
            logStudyMinutes(Math.max(5, Math.round(duration / 60)));
          }}
        />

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
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl warm-subtle hover:bg-[#EAE1D2] text-xs font-bold text-[#1F2937]"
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
            onChange={(e) => seekTo(Number(e.target.value))}
            className="w-full accent-teal-700 cursor-pointer"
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
              onClick={() => seekTo(currentTime - 15)}
              className="px-3 py-2 rounded-xl warm-subtle hover:bg-[#EAE1D2] text-xs font-bold inline-flex items-center gap-1"
            >
              <RotateCcw className="w-4 h-4" /> 15s
            </button>
            <button
              type="button"
              onClick={togglePlay}
              className="px-5 py-2.5 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-bold inline-flex items-center gap-2 shadow-sm"
            >
              {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {playing ? "Pause Drill" : "Play Commute Drill"}
            </button>
            <button
              type="button"
              onClick={() => seekTo(currentTime + 15)}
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
                onClick={() => changeRate(r)}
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
                onClick={() => seekTo(ch.startSec)}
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
                  onClick={() => turn.startSec !== undefined && seekTo(turn.startSec)}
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

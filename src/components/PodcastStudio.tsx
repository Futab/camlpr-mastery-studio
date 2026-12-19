"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Download,
  Headphones,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  ScrollText,
  Sparkles,
} from "lucide-react";
import type { StudyModule } from "@/types/portal";
import { useProgress } from "./ProgressProvider";
import { AnalogyCardView } from "./AnalogyDiagram";
import { ReadAloudButton } from "./ReadAloudButton";

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function PodcastStudio({ studyModule }: { studyModule: StudyModule }) {
  const { state, saveAudioPosition, logStudyMinutes } = useProgress();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(studyModule.audioDurationSec || 1200);
  const [rate, setRate] = useState(1.0);
  const [showTranscript, setShowTranscript] = useState(true);
  const lastSavedSecRef = useRef(0);

  // Restore saved playback position
  useEffect(() => {
    const saved = state.audioProgress[studyModule.id];
    if (saved && audioRef.current && saved > 5) {
      audioRef.current.currentTime = saved;
      setCurrentTime(saved);
    }
  }, [studyModule.id, state.audioProgress]);

  // Set up phone lock-screen MediaSession controls for commute listening
  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: `${studyModule.code}: ${studyModule.title}`,
      artist: "Dr. Maya & Sam · CAMLPR Studio Podcast",
      album: `CAMLPR ${studyModule.discipline.toUpperCase()}`,
    });
    navigator.mediaSession.setActionHandler("play", () => audioRef.current?.play());
    navigator.mediaSession.setActionHandler("pause", () => audioRef.current?.pause());
    navigator.mediaSession.setActionHandler("seekbackward", () => {
      if (audioRef.current) audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 15);
    });
    navigator.mediaSession.setActionHandler("seekforward", () => {
      if (audioRef.current) audioRef.current.currentTime = Math.min(duration, audioRef.current.currentTime + 15);
    });
  }, [studyModule, duration]);

  const togglePlay = () => {
    const el = audioRef.current;
    if (!el) return;
    if (playing) {
      el.pause();
    } else {
      el.play().catch(() => {});
    }
  };

  const skip = (delta: number) => {
    const el = audioRef.current;
    if (!el) return;
    const next = Math.max(0, Math.min(duration || 9999, el.currentTime + delta));
    el.currentTime = next;
    setCurrentTime(next);
  };

  const jumpTo = (sec: number) => {
    const el = audioRef.current;
    if (!el) return;
    el.currentTime = sec;
    setCurrentTime(sec);
    el.play().catch(() => {});
  };

  const changeRate = (nextRate: number) => {
    setRate(nextRate);
    if (audioRef.current) audioRef.current.playbackRate = nextRate;
  };

  const activeChapter = useMemo(() => {
    const chapters = studyModule.podcastChapters;
    if (!chapters.length) return null;
    let found = chapters[0];
    for (const ch of chapters) {
      if (currentTime >= ch.startSec - 1) found = ch;
    }
    return found;
  }, [studyModule.podcastChapters, currentTime]);

  const syncedAnalogy = useMemo(() => {
    if (!activeChapter?.analogyId) return studyModule.analogies[0] || null;
    return (
      studyModule.analogies.find((a) => a.id === activeChapter.analogyId) ||
      studyModule.analogies[0] ||
      null
    );
  }, [activeChapter, studyModule.analogies]);

  return (
    <div className="space-y-5">
      {/* Main Sticky Player Card */}
      <div className="warm-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-teal-700 text-white flex items-center justify-center shadow-sm shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                Full US Two-Host Podcast · Dr. Maya &amp; Sam
              </div>
              <h2 className="font-serif text-lg font-bold text-[#1F2937] dark:text-[#F3F0EA]">
                {studyModule.code} — {studyModule.title}
              </h2>
            </div>
          </div>

          {studyModule.audioUrl && (
            <a
              href={
                studyModule.audioUrl.startsWith("http")
                  ? `${studyModule.audioUrl}${studyModule.audioUrl.includes("?") ? "&" : "?"}download=1`
                  : studyModule.audioUrl
              }
              download={`${studyModule.code}-${studyModule.id}.mp3`}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 dark:bg-amber-900/40 text-amber-950 dark:text-amber-200 text-xs font-bold transition-colors border border-amber-200 dark:border-amber-800"
            >
              <Download className="w-4 h-4" />
              Download MP3 for Phone Commute
            </a>
          )}
        </div>

        <audio
          ref={audioRef}
          src={studyModule.audioUrl}
          preload="metadata"
          onLoadedMetadata={(e) => {
            const d = e.currentTarget.duration;
            if (Number.isFinite(d) && d > 0) setDuration(d);
            e.currentTarget.playbackRate = rate;
          }}
          onPlay={() => setPlaying(true)}
          onPause={() => {
            setPlaying(false);
            if (audioRef.current) saveAudioPosition(studyModule.id, audioRef.current.currentTime);
          }}
          onTimeUpdate={(e) => {
            const t = e.currentTarget.currentTime;
            setCurrentTime(t);
            if (Math.abs(t - lastSavedSecRef.current) >= 20) {
              lastSavedSecRef.current = t;
              saveAudioPosition(studyModule.id, t);
              logStudyMinutes(1, studyModule.id);
            }
          }}
          onEnded={() => {
            setPlaying(false);
            saveAudioPosition(studyModule.id, 0);
          }}
        />

        {/* Scrubber & Controls */}
        <div className="space-y-2">
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={Math.min(currentTime, duration || 100)}
            onChange={(e) => {
              const v = Number(e.target.value);
              if (audioRef.current) audioRef.current.currentTime = v;
              setCurrentTime(v);
            }}
            className="w-full studio-range cursor-pointer"
          />
          <div className="flex justify-between text-xs font-mono text-[#57534E] dark:text-slate-400">
            <span>{formatTime(currentTime)}</span>
            <span>{activeChapter ? `Now: ${activeChapter.title}` : "Ready to play"}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => skip(-15)}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl warm-subtle text-xs font-semibold hover:bg-[#EAE1D2] dark:hover:bg-slate-700"
            >
              <RotateCcw className="w-3.5 h-3.5" /> 15s
            </button>
            <button
              type="button"
              onClick={togglePlay}
              disabled={!studyModule.audioUrl}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:opacity-50 text-white font-semibold text-sm shadow-sm transition-colors"
            >
              {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
              {playing ? "Pause Episode" : currentTime > 5 ? "Resume Episode" : "Play Full Lecture"}
            </button>
            <button
              type="button"
              onClick={() => skip(15)}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl warm-subtle text-xs font-semibold hover:bg-[#EAE1D2] dark:hover:bg-slate-700"
            >
              15s <RotateCw className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            {[0.85, 1, 1.15, 1.3, 1.5].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => changeRate(r)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                  rate === r
                    ? "bg-teal-700 text-white border-teal-700"
                    : "bg-[#FAF7F2] dark:bg-slate-800 text-[#57534E] dark:text-slate-300 border-[#E6DDD0] dark:border-slate-700"
                }`}
              >
                {r}x
              </button>
            ))}
          </div>
        </div>

        {/* Chapter Jump Pills */}
        {studyModule.podcastChapters.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2 border-t border-[#E6DDD0] dark:border-slate-800">
            {studyModule.podcastChapters.map((ch) => {
              const isActive = activeChapter?.index === ch.index;
              return (
                <button
                  key={ch.index}
                  type="button"
                  onClick={() => jumpTo(ch.startSec)}
                  className={`text-left px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                    isActive
                      ? "bg-teal-50 dark:bg-teal-950/40 text-teal-900 dark:text-teal-200 border-teal-600 font-semibold shadow-sm"
                      : "bg-[#FAF7F2] dark:bg-slate-800/60 text-[#57534E] dark:text-slate-300 border-[#E6DDD0] dark:border-slate-700 hover:border-teal-500"
                  }`}
                >
                  <span className="font-mono text-[11px] opacity-75 mr-1.5">
                    {formatTime(ch.startSec)}
                  </span>
                  {ch.title}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Synced Split View: Visual Analogy + Interactive Transcript */}
      <div className="grid lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-400">
            <Sparkles className="w-4 h-4" />
            Synced Visual Companion — Updates Automatically as Dr. Maya &amp; Sam Speak
          </div>
          {syncedAnalogy && <AnalogyCardView card={syncedAnalogy} highlighted={playing} />}
        </div>

        <div className="lg:col-span-5 warm-card rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-sm font-bold text-[#1F2937] dark:text-[#F3F0EA]">
              <ScrollText className="w-4 h-4 text-teal-700" />
              Interactive Podcast Script
            </div>
            <button
              type="button"
              onClick={() => setShowTranscript((v) => !v)}
              className="text-xs font-semibold text-teal-700 hover:underline"
            >
              {showTranscript ? "Collapse" : "Show"}
            </button>
          </div>
          {showTranscript && (
            <div className="max-h-[540px] overflow-y-auto space-y-2.5 pr-1">
              {studyModule.podcastTranscript.map((turn) => {
                const isActive =
                  turn.startSec !== undefined &&
                  turn.endSec !== undefined &&
                  currentTime >= turn.startSec &&
                  currentTime < turn.endSec;
                const isMaya = turn.speaker === "Dr. Maya";
                return (
                  <div
                    key={turn.id}
                    onClick={() => turn.startSec !== undefined && jumpTo(turn.startSec)}
                    className={`rounded-xl p-3 text-sm border cursor-pointer transition-all ${
                      isActive
                        ? "bg-teal-50 dark:bg-teal-950/50 border-teal-600 shadow-sm"
                        : "bg-[#FAF7F2]/80 dark:bg-slate-800/50 border-[#E6DDD0] dark:border-slate-700 hover:border-teal-400"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span
                        className={`text-xs font-bold ${
                          isMaya
                            ? "text-teal-800 dark:text-teal-300"
                            : "text-amber-800 dark:text-amber-300"
                        }`}
                      >
                        {turn.speaker}
                        {turn.startSec !== undefined && (
                          <span className="ml-2 font-mono text-[10px] opacity-70">
                            {formatTime(turn.startSec)}
                          </span>
                        )}
                      </span>
                      <ReadAloudButton text={`${turn.speaker} says: ${turn.text}`} label="Read" compact />
                    </div>
                    <p className="text-[#1F2937] dark:text-slate-200 leading-relaxed text-[13.5px]">
                      {turn.text}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

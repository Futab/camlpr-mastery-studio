"use client";

import React from "react";
import Link from "next/link";
import { Headphones, Pause, Play, RotateCcw, RotateCw, X } from "lucide-react";
import { useAudioPlayer } from "./AudioPlayerProvider";

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function GlobalMiniPlayer() {
  const {
    track,
    playing,
    currentTime,
    duration,
    rate,
    dockVisible,
    fullPlayerId,
    togglePlay,
    skip,
    seekTo,
    setPlaybackRate,
    dismissDock,
  } = useAudioPlayer();

  if (!track || !dockVisible) return null;

  // Hide mini-player when the full inline player for this exact episode is currently on screen
  if (fullPlayerId === track.id) return null;

  const pct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const nextRate = rate === 1 ? 1.15 : rate === 1.15 ? 1.25 : rate === 1.25 ? 1.5 : rate === 1.5 ? 0.85 : 1;

  return (
    <div className="fixed bottom-16 md:bottom-4 inset-x-3 md:inset-x-auto md:right-5 md:left-auto md:w-[440px] z-40">
      <div className="warm-card rounded-2xl shadow-lg border-2 border-teal-700/35 overflow-hidden backdrop-blur-md">
        {/* Progress bar at top edge */}
        <div
          className="h-1.5 w-full bg-[#E6DDD0] dark:bg-slate-800 cursor-pointer"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            seekTo(ratio * duration);
          }}
        >
          <div className="h-full bg-teal-700 transition-all" style={{ width: `${pct}%` }} />
        </div>

        <div className="px-3.5 py-2.5 flex items-center justify-between gap-2.5">
          <Link href={track.href} className="flex items-center gap-2.5 min-w-0 flex-1 group">
            <div className="w-9 h-9 rounded-xl bg-teal-700 text-white flex items-center justify-center shrink-0">
              <Headphones className={`w-4 h-4 ${playing ? "animate-pulse" : ""}`} />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-teal-800 dark:text-teal-300 truncate">
                {track.code} · {playing ? "Playing" : "Paused"} ({formatTime(currentTime)} / {formatTime(duration)})
              </div>
              <div className="text-xs font-serif font-bold text-[#1F2937] dark:text-[#F3F0EA] truncate group-hover:text-teal-700">
                {track.title}
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => skip(-15)}
              title="Rewind 15s"
              className="p-1.5 rounded-lg warm-subtle hover:bg-[#EAE1D2] text-[#1F2937] dark:text-slate-200"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={togglePlay}
              title={playing ? "Pause" : "Play"}
              className="w-8 h-8 rounded-xl bg-teal-700 hover:bg-teal-800 text-white flex items-center justify-center shadow-sm"
            >
              {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>
            <button
              type="button"
              onClick={() => skip(15)}
              title="Forward 15s"
              className="p-1.5 rounded-lg warm-subtle hover:bg-[#EAE1D2] text-[#1F2937] dark:text-slate-200"
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setPlaybackRate(nextRate)}
              title="Change playback speed"
              className="px-1.5 py-1 rounded-lg warm-subtle text-[10px] font-bold text-[#57534E] dark:text-slate-300"
            >
              {rate}x
            </button>
            <button
              type="button"
              onClick={dismissDock}
              title="Close mini-player"
              className="p-1.5 rounded-lg text-[#57534E] hover:bg-[#F3EDE2] dark:hover:bg-slate-800"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

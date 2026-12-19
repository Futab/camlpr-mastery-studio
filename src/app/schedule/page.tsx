"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Calendar, Coffee, Headphones, Pause, Play, RotateCcw } from "lucide-react";
import { DAILY_ROTATION_SCHEDULE, getDaysUntilExam } from "@/lib/schedule";
import { DISCIPLINES } from "@/data/disciplines";
import { getModuleById } from "@/data/modules";

const SESSION_PHASES = [
  { label: "Warm-Up Recall", mins: 10 },
  { label: "Discipline Block 1", mins: 100 },
  { label: "Mandatory Fatigue Reset (Water & Stretch)", mins: 10 },
  { label: "Discipline Block 2", mins: 105 },
  { label: "Flag & Queue Commute MP3s", mins: 15 },
];

export default function SchedulePage() {
  const daysLeft = getDaysUntilExam();
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [secLeft, setSecLeft] = useState(SESSION_PHASES[0].mins * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setSecLeft((s) => {
        if (s <= 1) {
          setRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [running]);

  const selectPhase = (i: number) => {
    setPhaseIdx(i);
    setSecLeft(SESSION_PHASES[i].mins * 60);
    setRunning(false);
  };

  const mins = Math.floor(secLeft / 60);
  const secs = secLeft % 60;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-[#1F2937] dark:text-[#F3F0EA]">
          37-Day Daily Rotation Roadmap
        </h1>
        <p className="text-sm text-[#57534E] dark:text-slate-300 mt-1">
          {daysLeft} days until <strong>January 25</strong> · 4-hour weekday midnight rotations + longer Saturday/Sunday mock exam blocks.
        </p>
      </div>

      {/* 4-Hour Midnight Session Timer */}
      <section className="warm-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <Coffee className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-amber-800">
                4-Hour Midnight Session Pacer
              </div>
              <div className="font-serif font-bold text-base">
                {SESSION_PHASES[phaseIdx].label}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-2xl font-extrabold text-teal-800 dark:text-teal-300">
              {mins.toString().padStart(2, "0")}:{secs.toString().padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold"
            >
              {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {running ? "Pause" : "Start"}
            </button>
            <button
              type="button"
              onClick={() => selectPhase(phaseIdx)}
              className="p-2 rounded-xl warm-subtle"
              title="Reset block timer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {SESSION_PHASES.map((p, idx) => (
            <button
              key={p.label}
              type="button"
              onClick={() => selectPhase(idx)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                phaseIdx === idx
                  ? "bg-teal-700 text-white border-teal-700"
                  : "warm-subtle text-[#57534E]"
              }`}
            >
              {idx + 1}. {p.label} ({p.mins}m)
            </button>
          ))}
        </div>
      </section>

      {/* Calendar Timeline */}
      <section className="space-y-4">
        {DAILY_ROTATION_SCHEDULE.map((day) => (
          <div key={day.dayNumber} className="warm-card rounded-2xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-800 border border-teal-200">
                  <Calendar className="w-3.5 h-3.5" /> {day.dateLabel}
                </span>
                <h2 className="font-serif text-lg font-bold text-[#1F2937] dark:text-[#F3F0EA]">
                  {day.title}
                </h2>
              </div>
              <span className="text-xs font-semibold text-[#57534E] uppercase tracking-wider">
                {day.dayType === "weekend-mock"
                  ? "Weekend Deep / Mock"
                  : day.dayType === "taper"
                  ? "Final Readiness & Taper"
                  : "4-Hr Weekday Rotation"}
              </span>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
              {day.blocks.map((b, i) => {
                const mod = b.moduleId ? getModuleById(b.moduleId) : undefined;
                const isLiveMod = mod?.status === "ready";
                const disc = b.discipline ? DISCIPLINES[b.discipline] : undefined;
                return (
                  <div
                    key={i}
                    className="rounded-xl p-3.5 bg-[#FAF7F2] dark:bg-slate-900/60 border border-[#E6DDD0] dark:border-slate-700 flex flex-col justify-between gap-2"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px] font-bold">
                        <span style={{ color: disc?.color || "#0F766E" }}>{b.label}</span>
                        <span className="text-[#57534E]">{b.durationLabel}</span>
                      </div>
                      <p className="text-xs text-[#1F2937] dark:text-slate-200 leading-relaxed">
                        {b.description}
                      </p>
                    </div>
                    {isLiveMod && b.moduleId && (
                      <Link
                        href={`/modules/${b.moduleId}`}
                        className="text-xs font-bold text-teal-700 hover:underline"
                      >
                        Open Live Module →
                      </Link>
                    )}
                    {b.mockId && (
                      <Link
                        href={`/exams?start=${b.mockId}`}
                        className="text-xs font-bold text-teal-700 hover:underline"
                      >
                        Launch Mock →
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-2 text-xs text-amber-900 dark:text-amber-300 bg-amber-50/75 dark:bg-amber-950/30 rounded-xl px-3.5 py-2 border border-amber-200/70">
              <Headphones className="w-3.5 h-3.5 shrink-0" />
              <span>
                <strong>Break / Commute Audio Tip:</strong> {day.commuteTip}
              </span>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

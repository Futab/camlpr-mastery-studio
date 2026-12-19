"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  FlaskConical,
  Headphones,
  Heart,
  Sparkles,
} from "lucide-react";
import { useProgress } from "@/components/ProgressProvider";
import { DISCIPLINE_LIST } from "@/data/disciplines";
import { ALL_MODULES, READY_MODULES } from "@/data/modules";
import { getAllVerifiedQuestions } from "@/data/questions";
import { getDaysUntilExam } from "@/lib/schedule";
import { ReadAloudButton } from "@/components/ReadAloudButton";
import type { DisciplineId } from "@/types/portal";

export default function HomeDashboard() {
  const { state, role } = useProgress();
  const [discTab, setDiscTab] = useState<DisciplineId | "all">("all");
  const daysLeft = getDaysUntilExam();
  const latestNote = state.coachNotes[0];

  const visibleModules =
    discTab === "all" ? READY_MODULES : READY_MODULES.filter((m) => m.discipline === discTab);

  const allQuestions = getAllVerifiedQuestions();
  const uniqueQuestionsMap = new Map(allQuestions.map((q) => [q.id, q]));
  const flaggedCount = Object.values(state.answeredQuestions).filter((a) => a.flagged || !a.correct).length;
  const totalAnswered = Object.keys(state.answeredQuestions).length;
  const totalCorrect = Object.values(state.answeredQuestions).filter((a) => a.correct).length;
  const overallAcc = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : null;

  return (
    <div className="space-y-6">
      {/* Warm Hero Banner */}
      <section className="warm-card rounded-3xl p-6 md:p-8 relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-52 h-52 rounded-full bg-amber-200/35 dark:bg-amber-900/20 blur-2xl pointer-events-none" />
        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-200">
              <Sparkles className="w-3.5 h-3.5" />
              {daysLeft} Days to January 25 · Core Lab &amp; Clinical Microbiology
            </div>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#1F2937] dark:text-[#F3F0EA] leading-tight">
              Tonight&rsquo;s Study Studio
            </h1>
            <p className="text-sm md:text-base text-[#57534E] dark:text-slate-300 leading-relaxed">
              Four disciplines rebuilt calmly from the ground up — listen to <strong>Dr. Maya &amp; Sam</strong> while following everyday-life visual analogies, test yourself on step-by-step decision trees, and lock in Canadian 2026 CAMLPR bench habits.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/exams?start=diagnostic-40"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm shadow-sm transition-colors"
            >
              <ClipboardCheck className="w-4 h-4" />
              Start 40-Q Diagnostic
            </Link>
            <Link
              href="/commute"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl warm-subtle hover:bg-[#EAE1D2] dark:hover:bg-slate-700 font-semibold text-sm transition-colors"
            >
              <Headphones className="w-4 h-4 text-teal-700" />
              Commute Rapid-Fire Audio
            </Link>
          </div>
        </div>
      </section>

      {/* Supporter / Coach Encouragement Pin */}
      {latestNote && (
        <section className="rounded-2xl p-5 bg-gradient-to-r from-amber-50 to-[#FFFDF9] dark:from-amber-950/30 dark:to-slate-900 border border-amber-200/90 dark:border-amber-900/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              <Heart className="w-4 h-4 fill-amber-500 text-amber-600" />
              Note From Your Support Team
              {latestNote.pinnedFocus && (
                <span className="px-2 py-0.5 rounded-full bg-amber-200/70 text-amber-950 normal-case">
                  Focus: {latestNote.pinnedFocus}
                </span>
              )}
            </div>
            <p className="text-sm text-[#1F2937] dark:text-slate-200 leading-relaxed">
              {latestNote.message}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <ReadAloudButton text={latestNote.message} label="Listen" compact />
            {latestNote.pinnedModuleId && (
              <Link
                href={`/modules/${latestNote.pinnedModuleId}`}
                className="px-3.5 py-2 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold"
              >
                Open Pinned Module →
              </Link>
            )}
          </div>
        </section>
      )}

      {/* Quick Stats Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="warm-card rounded-2xl p-4">
          <div className="text-xs font-semibold text-[#57534E]">Modules Completed</div>
          <div className="mt-1 text-2xl font-extrabold text-teal-800 dark:text-teal-300">
            {state.completedModules.length}
            <span className="text-sm font-medium text-[#57534E]"> / {ALL_MODULES.length}</span>
          </div>
          <div className="text-[11px] text-[#57534E] mt-0.5">100% live · All {READY_MODULES.length} modules ready!</div>
        </div>
        <div className="warm-card rounded-2xl p-4">
          <div className="text-xs font-semibold text-[#57534E]">Verified Questions Mastered</div>
          <div className="mt-1 text-2xl font-extrabold text-[#1F2937] dark:text-white">
            {overallAcc !== null ? `${overallAcc}%` : "Ready"}
          </div>
          <div className="text-[11px] text-[#57534E] mt-0.5">
            {totalAnswered} answered · {uniqueQuestionsMap.size} live in bank
          </div>
        </div>
        <div className="warm-card rounded-2xl p-4">
          <div className="text-xs font-semibold text-[#57534E]">Mock Exams Logged</div>
          <div className="mt-1 text-2xl font-extrabold text-amber-800 dark:text-amber-300">
            {state.mockAttempts.length}
          </div>
          <div className="text-[11px] text-[#57534E] mt-0.5">
            {state.mockAttempts[0] ? `Latest: ${state.mockAttempts[0].percent}%` : "40-Q Diagnostic waiting"}
          </div>
        </div>
        <div className="warm-card rounded-2xl p-4">
          <div className="text-xs font-semibold text-[#57534E]">Spaced Review Queue</div>
          <div className="mt-1 text-2xl font-extrabold text-rose-800 dark:text-rose-300">
            {flaggedCount}
          </div>
          <div className="text-[11px] text-[#57534E] mt-0.5">
            <Link href="/exams?tab=errors" className="underline hover:text-teal-700">
              Open Error Vault →
            </Link>
          </div>
        </div>
      </section>

      {/* Complete 34-Module Curriculum Live! */}
      <section className="space-y-3">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <h2 className="font-serif text-xl font-bold text-[#1F2937] dark:text-[#F3F0EA]">
              All {READY_MODULES.length} Modules Complete — Full CAMLPR Curriculum Live
            </h2>
            <p className="text-xs text-[#57534E]">
              Every module across all 4 disciplines is live with Full-US-Duo podcasts, 68 interactive decision trees, Bench Labs, 3 Rapid-Fire Commute Drills &amp; 8 Full-Length Timed Mocks!
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setDiscTab("all")}
              className={`px-3 py-1 rounded-xl text-xs font-bold border transition-colors ${
                discTab === "all" ? "bg-teal-700 text-white border-teal-700" : "warm-card text-[#57534E]"
              }`}
            >
              All ({READY_MODULES.length})
            </button>
            {DISCIPLINE_LIST.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDiscTab(d.id)}
                className={`px-3 py-1 rounded-xl text-xs font-bold border transition-colors ${
                  discTab === d.id ? "bg-teal-700 text-white border-teal-700" : "warm-card text-[#57534E]"
                }`}
              >
                {d.shortName} ({d.moduleCount})
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {visibleModules.map((mod) => {
            const done = state.completedModules.includes(mod.id);
            const disc = DISCIPLINE_LIST.find((d) => d.id === mod.discipline)!;
            const modAnswered = mod.questions.filter((q) => state.answeredQuestions[q.id]).length;
            const modCorrect = mod.questions.filter((q) => state.answeredQuestions[q.id]?.correct).length;
            return (
              <Link
                key={mod.id}
                href={`/modules/${mod.id}`}
                className="warm-card rounded-2xl p-5 hover:border-teal-600 transition-all group flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="px-2.5 py-0.5 rounded-full text-xs font-bold border"
                      style={{
                        backgroundColor: disc.softBg,
                        color: disc.color,
                        borderColor: disc.borderColor,
                      }}
                    >
                      {mod.code} · {disc.shortName}
                    </span>
                    {done ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                        <CheckCircle2 className="w-4 h-4" /> Completed
                      </span>
                    ) : (
                      <span className="text-xs font-semibold text-[#57534E]">
                        ~{Math.round((mod.audioDurationSec || 1200) / 60)} min Podcast + Lab
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#1F2937] dark:text-[#F3F0EA] group-hover:text-teal-700 transition-colors">
                    {mod.title}
                  </h3>
                  <p className="text-xs text-[#57534E] dark:text-slate-300 leading-relaxed">
                    {mod.subtitle}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#E6DDD0] dark:border-slate-800 text-xs">
                  <div className="flex items-center gap-3 text-[#57534E]">
                    <span className="inline-flex items-center gap-1">
                      <Headphones className="w-3.5 h-3.5 text-teal-700" /> Two-Host MP3
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-amber-700" /> {mod.questions.length} MCQs
                      {modAnswered > 0 && ` (${modCorrect}/${modAnswered})`}
                    </span>
                  </div>
                  <span className="font-bold text-teal-700 group-hover:translate-x-0.5 transition-transform">
                    Open Studio →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Four-Discipline Readiness Overview */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-bold text-[#1F2937] dark:text-[#F3F0EA]">
            4-Discipline CAMLPR Bundle Progress
          </h2>
          {role === "coach" && (
            <Link href="/coach" className="text-xs font-bold text-amber-800 hover:underline">
              Open Full Coach Heatmap →
            </Link>
          )}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {DISCIPLINE_LIST.map((d) => {
            const discQs = Array.from(uniqueQuestionsMap.values()).filter((q) => q.discipline === d.id);
            const answered = discQs.filter((q) => state.answeredQuestions[q.id]);
            const correct = answered.filter((q) => state.answeredQuestions[q.id]?.correct);
            const pct = answered.length ? Math.round((correct.length / answered.length) * 100) : 0;
            const modsDone = ALL_MODULES.filter(
              (m) => m.discipline === d.id && state.completedModules.includes(m.id)
            ).length;
            return (
              <div key={d.id} className="warm-card rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold" style={{ color: d.color }}>
                    {d.shortName}
                  </span>
                  <span className="text-[11px] font-semibold text-[#57534E]">
                    {d.dacumCount} DACUMs
                  </span>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#57534E]">Quiz Accuracy</span>
                    <span className="font-bold">{answered.length ? `${pct}%` : "Not started"}</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#F3EDE2] dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${pct}%`, backgroundColor: d.color }}
                    />
                  </div>
                </div>
                <div className="text-[11px] text-[#57534E] flex justify-between">
                  <span>
                    {modsDone}/{d.moduleCount} modules
                  </span>
                  <span>{answered.length} Qs done</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Shortcuts */}
      <section className="grid sm:grid-cols-2 gap-4">
        <Link
          href="/commute"
          className="warm-card rounded-2xl p-5 flex items-center justify-between hover:border-teal-600 transition-colors"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-indigo-100 text-indigo-800 flex items-center justify-center shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-sm">Rapid-Fire Commute Audio Packs (3 Drills)</div>
              <div className="text-xs text-[#57534E]">
                Canadian SI Math, WHMIS/PHAC/CSA Z902 Safety &amp; Top 25 Exam Traps for phone breaks
              </div>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-teal-700 shrink-0" />
        </Link>

        <Link
          href="/labs"
          className="warm-card rounded-2xl p-5 flex items-center justify-between hover:border-teal-600 transition-colors"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-rose-100 text-rose-800 flex items-center justify-center shrink-0">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-sm">Interactive Bench Labs</div>
              <div className="text-xs text-[#57534E]">
                Clickable 11-cell Antibody Panel Trainer + Westgard &amp; SI Math Sandbox
              </div>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-teal-700 shrink-0" />
        </Link>

        <Link
          href="/schedule"
          className="warm-card rounded-2xl p-5 flex items-center justify-between hover:border-teal-600 transition-colors"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-sm">37-Day Daily Rotation &amp; 4-Hr Midnight Timer</div>
              <div className="text-xs text-[#57534E]">
                Built-in 10-min fatigue reset alerts + weekend mock calendar
              </div>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-teal-700 shrink-0" />
        </Link>

        <Link
          href="/exams"
          className="warm-card rounded-2xl p-5 flex items-center justify-between hover:border-teal-600 transition-colors"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-sm">8 Full-Length Mocks &amp; {uniqueQuestionsMap.size}-Q Vault</div>
              <div className="text-xs text-[#57534E]">
                4 Field Mocks + 4 Integrated 4-Discipline Capstone Dress Rehearsals (No-Backtrack)
              </div>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-teal-700 shrink-0" />
        </Link>
      </section>
    </div>
  );
}

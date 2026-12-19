"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Award,
  ClipboardCheck,
  Clock,
  Flag,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { DIAGNOSTIC_QUESTIONS } from "@/data/questions/diagnostic";
import {
  CAPSTONE_INTEGRATED_MOCKS,
  DISCIPLINE_CHECKPOINT_MOCKS,
  FULL_FIELD_MOCKS,
  getAllVerifiedQuestions,
} from "@/data/questions";
import { DISCIPLINE_LIST, DISCIPLINES } from "@/data/disciplines";
import type { DisciplineId, Question } from "@/types/portal";
import { ExamSimulator } from "@/components/ExamSimulator";
import { useProgress } from "@/components/ProgressProvider";

function ExamCenterContent() {
  const searchParams = useSearchParams();
  const initialStart = searchParams.get("start");
  const initialTab = searchParams.get("tab");
  const { state } = useProgress();

  const allBank = useMemo(() => getAllVerifiedQuestions(), []);

  const errorVaultQuestions = useMemo(() => {
    return allBank.filter((q) => {
      const rec = state.answeredQuestions[q.id];
      return rec && (!rec.correct || rec.flagged);
    });
  }, [allBank, state.answeredQuestions]);

  const [activeSession, setActiveSession] = useState<{
    mockId: string;
    title: string;
    questions: Question[];
    defaultMode: "tutor" | "timed" | "camlpr-strict";
    minutesAllowed?: number;
  } | null>(() => {
    if (initialStart === "diagnostic-40") {
      return {
        mockId: "diagnostic-40",
        title: "Day 1 Gentle Diagnostic Baseline (All 4 Disciplines)",
        questions: DIAGNOSTIC_QUESTIONS,
        defaultMode: "timed",
        minutesAllowed: 45,
      };
    }
    const matchedCheckpoint = [
      ...CAPSTONE_INTEGRATED_MOCKS,
      ...FULL_FIELD_MOCKS,
      ...DISCIPLINE_CHECKPOINT_MOCKS,
    ].find((c) => c.id === initialStart);
    if (matchedCheckpoint) {
      return {
        mockId: matchedCheckpoint.id,
        title: matchedCheckpoint.title,
        questions: matchedCheckpoint.questions,
        defaultMode: "camlpr-strict",
        minutesAllowed: matchedCheckpoint.minutesAllowed,
      };
    }
    if (initialTab === "errors" && errorVaultQuestions.length > 0) {
      return {
        mockId: "error-vault",
        title: "Spaced-Repetition Error & Flagged Vault",
        questions: errorVaultQuestions,
        defaultMode: "tutor",
      };
    }
    return null;
  });

  const [discFilter, setDiscFilter] = useState<DisciplineId | "all">("all");

  if (activeSession) {
    return (
      <ExamSimulator
        mockId={activeSession.mockId}
        title={activeSession.title}
        questions={activeSession.questions}
        defaultMode={activeSession.defaultMode}
        minutesAllowed={activeSession.minutesAllowed}
        onExit={() => setActiveSession(null)}
      />
    );
  }

  const startDisciplineRun = (disc: DisciplineId | "all", mode: "tutor" | "camlpr-strict") => {
    const qs = disc === "all" ? allBank : allBank.filter((q) => q.discipline === disc);
    const label =
      disc === "all"
        ? "All 4 Disciplines Mixed CAMLPR Run"
        : `${DISCIPLINE_LIST.find((d) => d.id === disc)?.name} Practice Block`;
    setActiveSession({
      mockId: `custom-${disc}-${mode}`,
      title: label,
      questions: qs.slice(0, 60),
      defaultMode: mode,
      minutesAllowed: Math.min(60, qs.length),
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-[#1F2937] dark:text-[#F3F0EA]">
          CAMLPR Exam &amp; Mock Center
        </h1>
        <p className="text-sm text-[#57534E] dark:text-slate-300 mt-1">
          <strong>{allBank.length} verified Canadian SI questions</strong> — Histotechnology-free, mapped to all 8 Feb 2025 CAMLPR DACUM domains, with everyday-life analogies &amp; authentic Prometric No-Backtrack testing.
        </p>
      </div>

      {/* Top Row: Diagnostic + Authentic Sim + Error Vault */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="warm-card rounded-2xl p-5 flex flex-col justify-between gap-4 border-2 border-teal-600/40">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-50 text-teal-800 border border-teal-200">
              <Sparkles className="w-3.5 h-3.5" /> Recommended Day 1 Start
            </span>
            <h2 className="font-serif text-lg font-bold">40-Q Gentle Diagnostic Mock</h2>
            <p className="text-xs text-[#57534E] leading-relaxed">
              10 balanced questions from each of the 4 disciplines. Maps your baseline across all 8 CAMLPR DACUM domains straight to the Coach Dashboard.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setActiveSession({
                mockId: "diagnostic-40",
                title: "Day 1 Gentle Diagnostic Baseline (All 4 Disciplines)",
                questions: DIAGNOSTIC_QUESTIONS,
                defaultMode: "timed",
                minutesAllowed: 45,
              })
            }
            className="w-full py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-bold"
          >
            Launch 40-Q Diagnostic →
          </button>
        </div>

        <div className="warm-card rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-50 text-rose-800 border border-rose-200">
              <Lock className="w-3.5 h-3.5" /> Real Prometric Rules
            </span>
            <h2 className="font-serif text-lg font-bold">Authentic 60-Q CAMLPR No-Backtrack</h2>
            <p className="text-xs text-[#57534E] leading-relaxed">
              Simulates the real Jan 25 CAMLPR test interface: 60 minutes, one question at a time, NO returning to previous items once submitted.
            </p>
          </div>
          <button
            type="button"
            onClick={() => startDisciplineRun("all", "camlpr-strict")}
            className="w-full py-2.5 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-sm font-bold"
          >
            Start Authentic 60-Q Simulation →
          </button>
        </div>

        <div className="warm-card rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-900 border border-amber-200">
              <Flag className="w-3.5 h-3.5" /> Spaced Repetition
            </span>
            <h2 className="font-serif text-lg font-bold">
              Error &amp; Flagged Vault ({errorVaultQuestions.length})
            </h2>
            <p className="text-xs text-[#57534E] leading-relaxed">
              Every missed or flagged question lands here automatically so you can clear weak spots during midnight warm-ups.
            </p>
          </div>
          <button
            type="button"
            disabled={errorVaultQuestions.length === 0}
            onClick={() =>
              setActiveSession({
                mockId: "error-vault",
                title: "Spaced-Repetition Error & Flagged Vault",
                questions: errorVaultQuestions,
                defaultMode: "tutor",
              })
            }
            className="w-full py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 disabled:opacity-40 text-white text-sm font-bold"
          >
            {errorVaultQuestions.length > 0
              ? `Drill ${errorVaultQuestions.length} Saved Questions →`
              : "No Missed Questions Yet ✓"}
          </button>
        </div>
      </div>

      {/* Phase 5 FINAL CAPSTONE SUITE: 4 Integrated 4-Discipline 60-Q / 60-min Dress Rehearsals */}
      <div className="space-y-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400">
            <Award className="w-4 h-4" /> Phase 5 Final Suite · 240 Non-Overlapping Capstone Questions (15×4 per Block)
          </span>
          <h2 className="font-serif text-2xl font-bold text-[#1F2937] dark:text-[#F3F0EA]">
            4 Integrated 4-Discipline CAMLPR Capstone Mocks (#5–#8 · 60 Qs / 60 min)
          </h2>
          <p className="text-xs text-[#57534E]">
            Weekend dress rehearsals mixing 15 Chemistry + 15 Hematology + 15 Microbiology + 15 Transfusion questions per timed Prometric No-Backtrack block across all 34 modules &amp; 2026 Canadian updates.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {CAPSTONE_INTEGRATED_MOCKS.map((cm) => {
            const best = state.mockAttempts
              .filter((a) => a.mockId === cm.id)
              .sort((a, b) => b.percent - a.percent)[0];
            return (
              <div
                key={cm.id}
                className="warm-card rounded-2xl p-5 flex flex-col justify-between gap-4 border-2 border-amber-300/80 dark:border-amber-800/70"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold border bg-amber-50 text-amber-900 border-amber-200">
                      {cm.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#57534E]">
                      <Clock className="w-3.5 h-3.5" /> {cm.minutesAllowed} min
                      {best && (
                        <span className="ml-1.5 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-bold">
                          Best: {best.percent}%
                        </span>
                      )}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#1F2937] dark:text-[#F3F0EA]">
                    {cm.title}
                  </h3>
                  <p className="text-xs text-[#57534E] dark:text-slate-300 leading-relaxed">
                    {cm.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-[#E6DDD0] dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSession({
                        mockId: cm.id,
                        title: cm.title,
                        questions: cm.questions,
                        defaultMode: "camlpr-strict",
                        minutesAllowed: cm.minutesAllowed,
                      })
                    }
                    className="flex-1 py-2.5 px-3 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
                  >
                    <Lock className="w-3.5 h-3.5" /> Launch Authentic 60-Min Capstone
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSession({
                        mockId: cm.id,
                        title: cm.title,
                        questions: cm.questions,
                        defaultMode: "tutor",
                        minutesAllowed: cm.minutesAllowed,
                      })
                    }
                    className="py-2.5 px-3.5 rounded-xl warm-subtle hover:bg-[#EAE1D2] text-xs font-bold"
                  >
                    Tutor Mode
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Phase 3 & 4 LIVE: All 4 Full-Length 60-Q / 60-min Authentic CAMLPR Field Mocks */}
      <div className="space-y-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-400">
            <Lock className="w-4 h-4" /> All 4 Disciplines Live · Official 60-Q / 60-min CAMLPR Field Simulations
          </span>
          <h2 className="font-serif text-2xl font-bold text-[#1F2937] dark:text-[#F3F0EA]">
            Full-Length Timed CAMLPR Field Mocks #1–#4 (60 Questions · 60 Minutes Each)
          </h2>
          <p className="text-xs text-[#57534E]">
            Built to exact 2026 CAMLPR Prometric proportions (~60% theory, ~40% operational/safety/QA, one question at a time, no backtracking) for Chemistry, Microbiology, Hematology &amp; Transfusion Medicine.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {FULL_FIELD_MOCKS.map((fm) => {
            const disc = DISCIPLINES[fm.discipline as DisciplineId];
            const best = state.mockAttempts
              .filter((a) => a.mockId === fm.id)
              .sort((a, b) => b.percent - a.percent)[0];
            return (
              <div
                key={fm.id}
                className="warm-card rounded-2xl p-5 flex flex-col justify-between gap-4 border-2 border-rose-200/80 dark:border-rose-900/60"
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
                      {fm.badge || `${disc.name} · ${fm.questions.length} Qs`}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#57534E]">
                      <Clock className="w-3.5 h-3.5" /> {fm.minutesAllowed} min
                      {best && (
                        <span className="ml-1.5 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-bold">
                          Best: {best.percent}%
                        </span>
                      )}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#1F2937] dark:text-[#F3F0EA]">
                    {fm.title}
                  </h3>
                  <p className="text-xs text-[#57534E] dark:text-slate-300 leading-relaxed">
                    {fm.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-[#E6DDD0] dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSession({
                        mockId: fm.id,
                        title: fm.title,
                        questions: fm.questions,
                        defaultMode: "camlpr-strict",
                        minutesAllowed: fm.minutesAllowed,
                      })
                    }
                    className="flex-1 py-2.5 px-3 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
                  >
                    <Lock className="w-3.5 h-3.5" /> Launch Authentic 60-Min Exam
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSession({
                        mockId: fm.id,
                        title: fm.title,
                        questions: fm.questions,
                        defaultMode: "tutor",
                        minutesAllowed: fm.minutesAllowed,
                      })
                    }
                    className="py-2.5 px-3.5 rounded-xl warm-subtle hover:bg-[#EAE1D2] text-xs font-bold"
                  >
                    Tutor Mode
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Phase 2: 4 Discipline Checkpoint Mini-Mocks (50 Qs each) */}
      <div className="space-y-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-400">
            <Award className="w-4 h-4" /> Phase 2 Live · Weekend Checkpoint Suite
          </span>
          <h2 className="font-serif text-2xl font-bold text-[#1F2937] dark:text-[#F3F0EA]">
            4 Discipline Checkpoint Mini-Mocks (50 Questions Each)
          </h2>
          <p className="text-xs text-[#57534E]">
            Complete Modules 1 &amp; 2 in each discipline, then test your true exam readiness in Timed Review or Authentic CAMLPR No-Backtrack Mode (50 Qs / 50 min).
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {DISCIPLINE_CHECKPOINT_MOCKS.map((cp) => {
            const disc = DISCIPLINES[cp.discipline as DisciplineId];
            const best = state.mockAttempts
              .filter((a) => a.mockId === cp.id)
              .sort((a, b) => b.percent - a.percent)[0];
            return (
              <div
                key={cp.id}
                className="warm-card rounded-2xl p-5 flex flex-col justify-between gap-4"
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
                      {disc.name} · {cp.questions.length} Qs
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#57534E]">
                      <Clock className="w-3.5 h-3.5" /> {cp.minutesAllowed} min
                      {best && (
                        <span className="ml-1.5 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-bold">
                          Best: {best.percent}%
                        </span>
                      )}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#1F2937] dark:text-[#F3F0EA]">
                    {cp.title}
                  </h3>
                  <p className="text-xs text-[#57534E] dark:text-slate-300 leading-relaxed">
                    {cp.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-[#E6DDD0] dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSession({
                        mockId: cp.id,
                        title: cp.title,
                        questions: cp.questions,
                        defaultMode: "camlpr-strict",
                        minutesAllowed: cp.minutesAllowed,
                      })
                    }
                    className="flex-1 py-2 px-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
                  >
                    <Lock className="w-3.5 h-3.5" /> No-Backtrack Sim
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSession({
                        mockId: cp.id,
                        title: cp.title,
                        questions: cp.questions,
                        defaultMode: "tutor",
                        minutesAllowed: cp.minutesAllowed,
                      })
                    }
                    className="py-2 px-3.5 rounded-xl warm-subtle hover:bg-[#EAE1D2] text-xs font-bold"
                  >
                    Tutor Mode
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Verified Canadian Recall Vault */}
      <div className="warm-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700">
              <ShieldCheck className="w-4 h-4" />
              OCR + Verified Canadian Question Bank ({allBank.length} Live Questions)
            </div>
            <h2 className="font-serif text-xl font-bold mt-0.5">Custom Discipline Drill</h2>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setDiscFilter("all")}
              className={`px-3 py-1 rounded-lg text-xs font-bold ${
                discFilter === "all" ? "bg-teal-700 text-white" : "warm-subtle text-[#57534E]"
              }`}
            >
              All ({allBank.length})
            </button>
            {DISCIPLINE_LIST.map((d) => {
              const cnt = allBank.filter((q) => q.discipline === d.id).length;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDiscFilter(d.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold ${
                    discFilter === d.id ? "bg-teal-700 text-white" : "warm-subtle text-[#57534E]"
                  }`}
                >
                  {d.shortName} ({cnt})
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => startDisciplineRun(discFilter, "tutor")}
            className="px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold inline-flex items-center gap-2"
          >
            <ClipboardCheck className="w-4 h-4" />
            Launch Tutor Mode ({discFilter === "all" ? "All 4" : discFilter})
          </button>
          <button
            type="button"
            onClick={() => startDisciplineRun(discFilter, "camlpr-strict")}
            className="px-4 py-2.5 rounded-xl warm-subtle hover:bg-[#EAE1D2] text-sm font-semibold inline-flex items-center gap-2"
          >
            <Lock className="w-4 h-4 text-rose-700" />
            Launch Timed No-Backtrack ({discFilter === "all" ? "All 4" : discFilter})
          </button>
        </div>
      </div>

      {/* Past Mock Attempts */}
      {state.mockAttempts.length > 0 && (
        <div className="warm-card rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2 font-serif text-lg font-bold">
            <Award className="w-5 h-5 text-amber-700" />
            Completed Mock Exam History
          </div>
          <div className="divide-y divide-[#E6DDD0] dark:divide-slate-800">
            {state.mockAttempts.slice(0, 12).map((att) => (
              <div key={att.id} className="py-3 flex flex-wrap items-center justify-between gap-2 text-sm">
                <div>
                  <div className="font-semibold">{att.mockTitle}</div>
                  <div className="text-xs text-[#57534E]">
                    {new Date(att.completedAt).toLocaleString()} · Mode: {att.mode} ·{" "}
                    {Math.ceil(att.durationSec / 60)} min
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                    att.percent >= 80
                      ? "bg-emerald-100 text-emerald-900"
                      : att.percent >= 65
                      ? "bg-amber-100 text-amber-900"
                      : "bg-rose-100 text-rose-900"
                  }`}
                >
                  {att.percent}% ({att.score}/{att.total})
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ExamsPage() {
  return (
    <Suspense fallback={<div className="warm-card rounded-2xl p-8 text-center text-sm">Loading Exam Center...</div>}>
      <ExamCenterContent />
    </Suspense>
  );
}

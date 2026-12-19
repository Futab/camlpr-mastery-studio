"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Flag,
  Lock,
  ShieldAlert,
  Sparkles,
  X,
  XCircle,
} from "lucide-react";
import type { DacumDomainCode, DisciplineId, MockAttempt, Question } from "@/types/portal";
import { DACUM_DOMAINS, DISCIPLINES } from "@/data/disciplines";
import { CANADIAN_SI_REFERENCES } from "@/lib/siReference";
import { useProgress } from "./ProgressProvider";
import { ReadAloudButton } from "./ReadAloudButton";

interface ExamSimulatorProps {
  mockId: string;
  title: string;
  questions: Question[];
  defaultMode?: "tutor" | "timed" | "camlpr-strict";
  minutesAllowed?: number;
  onExit?: () => void;
}

export function ExamSimulator({
  mockId,
  title,
  questions,
  defaultMode = "tutor",
  minutesAllowed,
  onExit,
}: ExamSimulatorProps) {
  const { recordQuestionAnswer, toggleQuestionFlag, recordMockAttempt, state } = useProgress();
  const [mode, setMode] = useState<"tutor" | "timed" | "camlpr-strict">(defaultMode);
  const [started, setStarted] = useState(defaultMode === "tutor");
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [struck, setStruck] = useState<Record<string, number[]>>({});
  const [secondsLeft, setSecondsLeft] = useState((minutesAllowed || questions.length) * 60);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [finished, setFinished] = useState(false);
  const [showRefModal, setShowRefModal] = useState(false);
  const [confirmLock, setConfirmLock] = useState(false);

  const q = questions[idx];

  // Timer tick
  useEffect(() => {
    if (!started || finished) return;
    const t = setInterval(() => {
      setElapsedSec((s) => s + 1);
      if (mode !== "tutor") {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            setFinished(true);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => clearInterval(t);
  }, [started, finished, mode]);

  const finishExam = (finalAnswers: Record<string, number>) => {
    setFinished(true);
    const domainBreakdown = {} as Record<DacumDomainCode, { correct: number; total: number }>;
    for (const d of DACUM_DOMAINS) domainBreakdown[d.code] = { correct: 0, total: 0 };
    const disciplineBreakdown: Record<DisciplineId, { correct: number; total: number }> = {
      chemistry: { correct: 0, total: 0 },
      hematology: { correct: 0, total: 0 },
      microbiology: { correct: 0, total: 0 },
      transfusion: { correct: 0, total: 0 },
    };
    const missedQuestionIds: string[] = [];
    let score = 0;

    for (const item of questions) {
      const chosen = finalAnswers[item.id];
      const isRight = chosen === item.correctIndex;
      if (isRight) score++;
      else missedQuestionIds.push(item.id);

      domainBreakdown[item.dacumDomain].total++;
      if (isRight) domainBreakdown[item.dacumDomain].correct++;

      disciplineBreakdown[item.discipline].total++;
      if (isRight) disciplineBreakdown[item.discipline].correct++;

      if (chosen !== undefined) {
        recordQuestionAnswer(item.id, isRight);
      }
    }

    const attempt: MockAttempt = {
      id: `attempt-${Date.now()}`,
      mockId,
      mockTitle: title,
      mode,
      disciplines: Array.from(new Set(questions.map((x) => x.discipline))),
      completedAt: new Date().toISOString(),
      durationSec: Math.max(10, elapsedSec),
      score,
      total: questions.length,
      percent: Math.round((score / Math.max(1, questions.length)) * 100),
      domainBreakdown,
      disciplineBreakdown,
      missedQuestionIds,
    };
    recordMockAttempt(attempt);
  };

  const selectOption = (optIdx: number) => {
    if (!q) return;
    if (mode === "tutor" && revealed[q.id]) return;
    const nextAnswers = { ...answers, [q.id]: optIdx };
    setAnswers(nextAnswers);
    setConfirmLock(false);
    if (mode === "tutor") {
      setRevealed((r) => ({ ...r, [q.id]: true }));
      recordQuestionAnswer(q.id, optIdx === q.correctIndex);
    }
  };

  const toggleStrike = (e: React.MouseEvent, optIdx: number) => {
    e.stopPropagation();
    if (!q) return;
    const prev = struck[q.id] || [];
    const next = prev.includes(optIdx) ? prev.filter((x) => x !== optIdx) : [...prev, optIdx];
    setStruck({ ...struck, [q.id]: next });
  };

  const handleNext = () => {
    if (mode === "camlpr-strict" && !confirmLock) {
      setConfirmLock(true);
      return;
    }
    setConfirmLock(false);
    if (idx + 1 < questions.length) {
      setIdx(idx + 1);
    } else {
      finishExam(answers);
    }
  };

  // Real Prometric keyboard shortcuts (A-D / 1-4 to pick, R for SI sheet, Enter to advance)
  useEffect(() => {
    if (!started || finished || !q) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const k = e.key.toLowerCase();
      if (k === "r") {
        e.preventDefault();
        setShowRefModal((v) => !v);
        return;
      }
      if (k === "escape" && showRefModal) {
        setShowRefModal(false);
        return;
      }
      if (showRefModal) return;

      const idxMap: Record<string, number> = { "1": 0, a: 0, "2": 1, b: 1, "3": 2, c: 2, "4": 3, d: 3 };
      if (k in idxMap) {
        e.preventDefault();
        selectOption(idxMap[k]);
        return;
      }
      if (k === "enter" && answers[q.id] !== undefined) {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const resultsSummary = useMemo(() => {
    if (!finished) return null;
    let score = 0;
    const byDomain = {} as Record<DacumDomainCode, { correct: number; total: number }>;
    for (const d of DACUM_DOMAINS) byDomain[d.code] = { correct: 0, total: 0 };
    const byDisc: Record<DisciplineId, { correct: number; total: number }> = {
      chemistry: { correct: 0, total: 0 },
      hematology: { correct: 0, total: 0 },
      microbiology: { correct: 0, total: 0 },
      transfusion: { correct: 0, total: 0 },
    };
    for (const item of questions) {
      const ok = answers[item.id] === item.correctIndex;
      if (ok) score++;
      byDomain[item.dacumDomain].total++;
      if (ok) byDomain[item.dacumDomain].correct++;
      byDisc[item.discipline].total++;
      if (ok) byDisc[item.discipline].correct++;
    }
    return {
      score,
      total: questions.length,
      percent: Math.round((score / Math.max(1, questions.length)) * 100),
      byDomain,
      byDisc,
    };
  }, [finished, questions, answers]);

  if (!questions.length) {
    return (
      <div className="warm-card rounded-2xl p-6 text-center text-sm text-[#57534E]">
        No questions loaded for this set yet.
      </div>
    );
  }

  // Mode Selector Pre-Flight Screen (when not started)
  if (!started) {
    return (
      <div className="warm-card rounded-2xl p-6 space-y-5 max-w-3xl mx-auto">
        <div>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-800 border border-teal-200 mb-2">
            {questions.length} Verified Questions · Canadian SI Units
          </span>
          <h2 className="font-serif text-2xl font-bold text-[#1F2937] dark:text-[#F3F0EA]">{title}</h2>
          <p className="text-sm text-[#57534E] dark:text-slate-300 mt-1">
            Choose how you want to run this session. On the real Jan 25 CAMLPR exam, Prometric presents one question at a time with no backtracking (~1 min/question).
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-3">
          {[
            {
              id: "tutor" as const,
              name: "Tutor Mode",
              desc: "Immediate analogy explanation, source citations, and Read-Aloud after every question.",
            },
            {
              id: "timed" as const,
              name: "Timed Review Mode",
              desc: "Countdown timer + free navigation + full DACUM scorecard at the end.",
            },
            {
              id: "camlpr-strict" as const,
              name: "Authentic CAMLPR Mode",
              desc: "Real Prometric feel: 1 min/Q timer, ONE question at a time, NO going back once submitted!",
            },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setMode(opt.id)}
              className={`text-left p-4 rounded-2xl border-2 transition-all space-y-1.5 ${
                mode === opt.id
                  ? "border-teal-700 bg-teal-50/70 dark:bg-teal-950/40"
                  : "border-[#E6DDD0] dark:border-slate-700 bg-[#FFFDF9] dark:bg-slate-800"
              }`}
            >
              <div className="font-bold text-sm text-[#1F2937] dark:text-white flex items-center gap-1.5">
                {opt.id === "camlpr-strict" && <Lock className="w-3.5 h-3.5 text-rose-700" />}
                {opt.name}
              </div>
              <p className="text-xs text-[#57534E] dark:text-slate-300 leading-relaxed">{opt.desc}</p>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between pt-2">
          {onExit && (
            <button type="button" onClick={onExit} className="text-sm font-semibold text-[#57534E] hover:underline">
              ← Back
            </button>
          )}
          <button
            type="button"
            onClick={() => setStarted(true)}
            className="ml-auto px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm shadow-sm"
          >
            Begin Session ({questions.length} Questions)
          </button>
        </div>
      </div>
    );
  }

  // Post-Exam 8-Domain CAMLPR Scorecard
  if (finished && resultsSummary) {
    return (
      <div className="space-y-6">
        <div className="warm-card rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-teal-700 text-white flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-teal-700">
                  CAMLPR Readiness Scorecard · {mode === "camlpr-strict" ? "Authentic No-Backtrack" : mode}
                </div>
                <h2 className="font-serif text-2xl font-bold text-[#1F2937] dark:text-white">{title}</h2>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-extrabold text-teal-800 dark:text-teal-300">
                {resultsSummary.percent}%
              </div>
              <div className="text-xs text-[#57534E]">
                {resultsSummary.score} / {resultsSummary.total} correct · {Math.ceil(elapsedSec / 60)} min
              </div>
            </div>
          </div>

          {/* By Discipline */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {(Object.keys(resultsSummary.byDisc) as DisciplineId[]).map((discId) => {
              const d = resultsSummary.byDisc[discId];
              if (d.total === 0) return null;
              const pct = Math.round((d.correct / d.total) * 100);
              const meta = DISCIPLINES[discId];
              return (
                <div key={discId} className="rounded-xl p-3.5 warm-subtle space-y-1">
                  <div className="text-xs font-bold" style={{ color: meta.color }}>
                    {meta.shortName}
                  </div>
                  <div className="text-xl font-extrabold text-[#1F2937] dark:text-white">{pct}%</div>
                  <div className="text-[11px] text-[#57534E]">
                    {d.correct} / {d.total} correct
                  </div>
                </div>
              );
            })}
          </div>

          {/* 8 CAMLPR DACUM Domains */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#57534E] mb-2.5">
              8-Domain CAMLPR DACUM Breakdown (Synced to Coach Dashboard)
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {DACUM_DOMAINS.map((dom) => {
                const stat = resultsSummary.byDomain[dom.code];
                if (!stat.total) return null;
                const pct = Math.round((stat.correct / stat.total) * 100);
                const pill =
                  pct >= 80
                    ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                    : pct >= 60
                    ? "bg-amber-50 border-amber-200 text-amber-900"
                    : "bg-rose-50 border-rose-200 text-rose-900";
                return (
                  <div key={dom.code} className={`rounded-xl p-3 border text-xs ${pill}`}>
                    <div className="font-bold">
                      {dom.code} · {dom.shortName}
                    </div>
                    <div className="mt-1 font-extrabold text-sm">
                      {pct}% ({stat.correct}/{stat.total})
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setFinished(false);
                setIdx(0);
                setAnswers({});
                setRevealed({});
                setElapsedSec(0);
                setSecondsLeft((minutesAllowed || questions.length) * 60);
              }}
              className="px-4 py-2.5 rounded-xl bg-teal-700 text-white text-sm font-semibold"
            >
              Retake Session
            </button>
            {onExit && (
              <button
                type="button"
                onClick={onExit}
                className="px-4 py-2.5 rounded-xl warm-subtle text-sm font-semibold"
              >
                Return to Exam Center
              </button>
            )}
          </div>
        </div>

        {/* Full Question-by-Question Analogy Review */}
        <div className="space-y-4">
          <h3 className="font-serif text-lg font-bold text-[#1F2937] dark:text-white">
            Full Analogy-Backed Answer Review
          </h3>
          {questions.map((item, i) => {
            const chosen = answers[item.id];
            const ok = chosen === item.correctIndex;
            return (
              <div key={item.id} className="warm-card rounded-2xl p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold">
                    {ok ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-600" />
                    )}
                    <span>Q{i + 1}</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#F3EDE2] text-[#57534E]">
                      {DISCIPLINES[item.discipline].shortName} · {item.dacumDomain}
                    </span>
                    {item.is2026Update && (
                      <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800">
                        2026 Canada Update
                      </span>
                    )}
                  </div>
                  <ReadAloudButton
                    text={`Question ${i + 1}: ${item.stem}. Correct answer: ${item.options[item.correctIndex]}. Explanation: ${item.analogyRationale}`}
                    compact
                  />
                </div>
                <p className="text-sm font-semibold text-[#1F2937] dark:text-slate-100">{item.stem}</p>
                <div className="text-xs space-y-1">
                  <div className="text-emerald-800 dark:text-emerald-300 font-bold">
                    ✓ Correct: {item.options[item.correctIndex]}
                  </div>
                  {!ok && chosen !== undefined && (
                    <div className="text-rose-700 font-medium">
                      ✗ Your choice: {item.options[chosen]}
                    </div>
                  )}
                </div>
                <div className="rounded-xl p-3.5 bg-amber-50/75 dark:bg-amber-950/25 border border-amber-200 text-xs leading-relaxed text-[#1F2937] dark:text-slate-200">
                  <strong>Analogy &amp; Bench Logic:</strong> {item.analogyRationale}
                </div>
                <div className="text-[11px] text-[#57534E] flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" /> {item.sourceCitation}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Active Question Runner
  const chosen = answers[q.id];
  const isRevealed = mode === "tutor" && revealed[q.id];
  const isFlagged = state.answeredQuestions[q.id]?.flagged ?? false;
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  return (
    <div className="space-y-4">
      {/* Exam Top Bar */}
      <div className="warm-card rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs font-bold">
          <span className="px-2.5 py-1 rounded-lg bg-teal-700 text-white">
            Q {idx + 1} / {questions.length}
          </span>
          <span className="px-2.5 py-1 rounded-lg warm-subtle text-[#1F2937] dark:text-slate-200">
            {DISCIPLINES[q.discipline].shortName} · {q.dacumDomain}
          </span>
          {mode === "camlpr-strict" && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-100 text-rose-800">
              <Lock className="w-3 h-3" /> No-Backtrack Mode
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {mode !== "tutor" && (
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg font-mono text-xs font-bold ${
                secondsLeft < 300 ? "bg-rose-100 text-rose-800" : "bg-amber-100 text-amber-900"
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              {mins}:{secs.toString().padStart(2, "0")}
            </span>
          )}
          <button
            type="button"
            onClick={() => setShowRefModal(true)}
            className="px-3 py-1.5 rounded-lg warm-subtle text-xs font-semibold hover:bg-[#EAE1D2]"
          >
            SI Reference Sheet
          </button>
          <button
            type="button"
            onClick={() => toggleQuestionFlag(q.id)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border ${
              isFlagged
                ? "bg-amber-100 text-amber-900 border-amber-300"
                : "warm-subtle text-[#57534E]"
            }`}
          >
            <Flag className="w-3.5 h-3.5" /> {isFlagged ? "Flagged" : "Flag"}
          </button>
        </div>
      </div>

      {/* Question Card */}
      <div className="warm-card rounded-2xl p-6 space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-2">
            {q.is2026Update && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800">
                <ShieldAlert className="w-3 h-3" /> 2026 Canada Update Tested
              </span>
            )}
            <p className="text-base md:text-lg font-semibold text-[#1F2937] dark:text-[#F3F0EA] leading-relaxed">
              {q.stem}
            </p>
          </div>
          <ReadAloudButton
            text={`${q.stem}. Option A: ${q.options[0]}. Option B: ${q.options[1]}. Option C: ${q.options[2]}. Option D: ${q.options[3]}.`}
            compact
          />
        </div>

        <div className="space-y-2.5">
          {q.options.map((opt, optIdx) => {
            const letter = ["A", "B", "C", "D"][optIdx];
            const isSelected = chosen === optIdx;
            const isCorrect = optIdx === q.correctIndex;
            const isStruck = (struck[q.id] || []).includes(optIdx);

            let cardStyle =
              "border-[#E6DDD0] dark:border-slate-700 bg-[#FFFDF9] dark:bg-slate-800/80 hover:border-teal-600";
            if (isRevealed) {
              if (isCorrect)
                cardStyle = "border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40";
              else if (isSelected && !isCorrect)
                cardStyle = "border-rose-500 bg-rose-50/80 dark:bg-rose-950/40";
            } else if (isSelected) {
              cardStyle = "border-teal-700 bg-teal-50/70 dark:bg-teal-950/40 ring-1 ring-teal-700";
            }

            return (
              <div
                key={optIdx}
                onClick={() => selectOption(optIdx)}
                onContextMenu={(e) => {
                  e.preventDefault();
                  toggleStrike(e, optIdx);
                }}
                className={`flex items-center justify-between gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${cardStyle}`}
              >
                <div className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-lg bg-[#F3EDE2] dark:bg-slate-700 text-xs font-bold flex items-center justify-center shrink-0">
                    {letter}
                  </span>
                  <span
                    className={`text-sm leading-relaxed ${
                      isStruck ? "line-through opacity-50" : "text-[#1F2937] dark:text-slate-100"
                    }`}
                  >
                    {opt}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={(e) => toggleStrike(e, optIdx)}
                  title="Strike out distractor (or right-click option)"
                  className="text-[11px] font-semibold text-[#57534E] hover:text-rose-700 px-2 py-1 rounded-md shrink-0"
                >
                  {isStruck ? "Undo" : "Strike"}
                </button>
              </div>
            );
          })}
        </div>

        <div className="hidden sm:flex items-center justify-between text-[11px] text-[#57534E] dark:text-slate-400 px-1">
          <span>
            <strong>Prometric Keys:</strong> <kbd className="px-1.5 py-0.5 rounded bg-[#F3EDE2] dark:bg-slate-800 font-mono">A–D</kbd> / <kbd className="px-1.5 py-0.5 rounded bg-[#F3EDE2] dark:bg-slate-800 font-mono">1–4</kbd> pick · <strong>Right-click</strong> strikeout · <kbd className="px-1.5 py-0.5 rounded bg-[#F3EDE2] dark:bg-slate-800 font-mono">R</kbd> SI Sheet · <kbd className="px-1.5 py-0.5 rounded bg-[#F3EDE2] dark:bg-slate-800 font-mono">Enter</kbd> next
          </span>
        </div>

        {/* Immediate Tutor Rationale */}
        {isRevealed && (
          <div className="rounded-2xl p-4 bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300">
                <Sparkles className="w-4 h-4" />
                {chosen === q.correctIndex ? "Spot On! Why It Works" : "Let's Lock This In With an Analogy"}
              </div>
              <ReadAloudButton text={q.analogyRationale} label="Listen Rationale" compact />
            </div>
            <p className="text-sm text-[#1F2937] dark:text-slate-100 leading-relaxed">
              {q.analogyRationale}
            </p>
            {q.distractorNotes.length > 0 && (
              <ul className="text-xs text-[#57534E] dark:text-slate-300 space-y-1 pt-1">
                {q.distractorNotes.map((d, i) => (
                  <li key={i}>• {d}</li>
                ))}
              </ul>
            )}
            {q.canadaUpdateNote && (
              <div className="text-xs font-semibold text-rose-800 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/40 rounded-lg p-2.5 border border-rose-200">
                2026 Canada Note: {q.canadaUpdateNote}
              </div>
            )}
            <div className="text-[11px] text-[#57534E] flex items-center gap-1.5 pt-1">
              <BookOpen className="w-3.5 h-3.5" /> {q.sourceCitation}
            </div>
          </div>
        )}

        {/* Strict No-Backtrack Confirmation Banner */}
        {confirmLock && mode === "camlpr-strict" && (
          <div className="rounded-xl p-3 bg-rose-50 border border-rose-200 flex items-center justify-between gap-3 text-xs text-rose-900">
            <span className="flex items-center gap-1.5 font-semibold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              Authentic CAMLPR Rule: Once you advance, you cannot return to Question {idx + 1}. Ready to lock in?
            </span>
            <button
              type="button"
              onClick={handleNext}
              className="px-3.5 py-1.5 rounded-lg bg-rose-700 text-white font-bold shrink-0"
            >
              Confirm &amp; Advance →
            </button>
          </div>
        )}

        {/* Navigation Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-[#E6DDD0] dark:border-slate-800">
          {mode !== "camlpr-strict" ? (
            <button
              type="button"
              disabled={idx === 0}
              onClick={() => setIdx((i) => Math.max(0, i - 1))}
              className="px-4 py-2 rounded-xl warm-subtle text-sm font-semibold disabled:opacity-40"
            >
              ← Previous
            </button>
          ) : (
            <span className="text-xs text-[#57534E] italic">Backtracking locked (Prometric simulation)</span>
          )}

          <button
            type="button"
            disabled={chosen === undefined}
            onClick={handleNext}
            className="px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:opacity-40 text-white font-semibold text-sm shadow-sm"
          >
            {idx + 1 === questions.length
              ? "Finish & View DACUM Scorecard"
              : mode === "camlpr-strict"
              ? "Lock Answer & Next →"
              : "Next Question →"}
          </button>
        </div>
      </div>

      {/* Canadian SI Reference Popup Modal */}
      {showRefModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="warm-card rounded-2xl max-w-3xl w-full max-h-[82vh] overflow-y-auto p-6 space-y-4">
            <div className="flex items-center justify-between sticky top-0 bg-[#FFFDF9] dark:bg-[#1B222D] pb-2 border-b border-[#E6DDD0]">
              <h3 className="font-serif text-lg font-bold">Canadian SI Reference Values &amp; 2026 Quick Sheet</h3>
              <button
                type="button"
                onClick={() => setShowRefModal(false)}
                className="p-1.5 rounded-lg hover:bg-[#F3EDE2]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {Object.entries(CANADIAN_SI_REFERENCES).map(([group, rows]) => (
              <div key={group} className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800">{group}</h4>
                <div className="divide-y divide-[#E6DDD0] dark:divide-slate-700 rounded-xl border border-[#E6DDD0] dark:border-slate-700 overflow-hidden text-xs">
                  {rows.map((r) => (
                    <div key={r.analyte} className="p-2.5 grid sm:grid-cols-3 gap-2 bg-white/60 dark:bg-slate-900/40">
                      <div className="font-semibold">{r.analyte}</div>
                      <div className="font-mono text-teal-800 dark:text-teal-300">{r.siRange}</div>
                      <div className="text-[#57534E] dark:text-slate-400">
                        {r.critical ? `Critical: ${r.critical}` : r.note || ""}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import React, { Suspense, use, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  GitBranch,
  Headphones,
  NotebookPen,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { ALL_MODULES, getModuleById } from "@/data/modules";
import { DISCIPLINES } from "@/data/disciplines";
import { PodcastStudio } from "@/components/PodcastStudio";
import { AnalogyCardView } from "@/components/AnalogyDiagram";
import { DecisionTreeLab } from "@/components/DecisionTreeLab";
import { ExamSimulator } from "@/components/ExamSimulator";
import { ReadAloudButton } from "@/components/ReadAloudButton";
import { useProgress } from "@/components/ProgressProvider";

type StudioTab = "podcast" | "analogies" | "trees" | "cheatsheet" | "quiz";
const VALID_TABS: StudioTab[] = ["podcast", "analogies", "trees", "cheatsheet", "quiz"];

function ModuleStudioInner({ id }: { id: string }) {
  const searchParams = useSearchParams();
  const studyModule = getModuleById(id);
  const { state, toggleModuleComplete, saveModuleNote, toggleBookmark } = useProgress();

  const initialTab = useMemo<StudioTab>(() => {
    const q = searchParams.get("tab") as StudioTab | null;
    return q && VALID_TABS.includes(q) ? q : "podcast";
  }, [searchParams]);

  const [tab, setTab] = useState<StudioTab>(initialTab);
  const [notesOpen, setNotesOpen] = useState(false);
  const [noteDraft, setNoteDraft] = useState("");
  const [noteSavedFlag, setNoteSavedFlag] = useState(false);
  const noteTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const q = searchParams.get("tab") as StudioTab | null;
    if (q && VALID_TABS.includes(q)) setTab(q);
  }, [searchParams]);

  useEffect(() => {
    if (!studyModule) return;
    setNoteDraft(state.moduleNotes?.[studyModule.id] ?? "");
  }, [studyModule?.id, state.moduleNotes]);

  if (!studyModule || studyModule.status !== "ready") {
    return (
      <div className="warm-card rounded-2xl p-8 text-center space-y-4">
        <h1 className="font-serif text-2xl font-bold">Module Not Found</h1>
        <p className="text-sm text-[#57534E]">
          Head back to view all 34 live modules ready across Clinical Chemistry, Hematology, Microbiology &amp; Transfusion.
        </p>
        <Link href="/modules" className="inline-block px-5 py-2.5 rounded-xl bg-teal-700 text-white text-sm font-semibold">
          ← Back to Modules
        </Link>
      </div>
    );
  }

  const disc = DISCIPLINES[studyModule.discipline];
  const isDone = state.completedModules.includes(studyModule.id);

  // Per-module step completion metrics
  const audioSec = state.audioProgress[studyModule.id] || 0;
  const audioPct = studyModule.audioDurationSec
    ? Math.min(100, Math.round((audioSec / studyModule.audioDurationSec) * 100))
    : 0;
  const treesDone = studyModule.decisionTrees.filter((t) => state.completedTrees.includes(t.id)).length;
  const quizAnswered = studyModule.questions.filter((q) => state.answeredQuestions[q.id]).length;
  const quizCorrect = studyModule.questions.filter((q) => state.answeredQuestions[q.id]?.correct).length;

  // Discipline Prev / Next module links
  const disciplineMods = ALL_MODULES.filter((m) => m.discipline === studyModule.discipline).sort(
    (a, b) => a.order - b.order
  );
  const curIdx = disciplineMods.findIndex((m) => m.id === studyModule.id);
  const prevMod = curIdx > 0 ? disciplineMods[curIdx - 1] : null;
  const nextMod = curIdx >= 0 && curIdx < disciplineMods.length - 1 ? disciplineMods[curIdx + 1] : null;

  const handleNoteChange = (val: string) => {
    setNoteDraft(val);
    setNoteSavedFlag(false);
    if (noteTimerRef.current) clearTimeout(noteTimerRef.current);
    noteTimerRef.current = setTimeout(() => {
      saveModuleNote(studyModule.id, val);
      setNoteSavedFlag(true);
    }, 650);
  };

  const tabs: { id: StudioTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "podcast", label: `1. Podcast${audioPct > 0 ? ` (${audioPct}%)` : ""}`, icon: Headphones },
    { id: "analogies", label: `2. Analogies (${studyModule.analogies.length})`, icon: Sparkles },
    {
      id: "trees",
      label: `3. Trees (${treesDone}/${studyModule.decisionTrees.length})`,
      icon: GitBranch,
    },
    { id: "cheatsheet", label: `4. Bench Traps (${studyModule.cheatSheet.length})`, icon: BookOpen },
    {
      id: "quiz",
      label: `5. Quiz (${quizAnswered}/${studyModule.questions.length})`,
      icon: ClipboardCheck,
    },
  ];

  const nextTabOrder: Record<StudioTab, { next: StudioTab; label: string } | null> = {
    podcast: { next: "analogies", label: "Review Full Analogy Deck →" },
    analogies: { next: "trees", label: "Practice Interactive Decision Trees →" },
    trees: { next: "cheatsheet", label: "Scan Canadian Bench Traps →" },
    cheatsheet: { next: "quiz", label: "Take 15-Q Mastery Quiz →" },
    quiz: null,
  };

  const nextStep = nextTabOrder[tab];
  const hasSavedNote = Boolean(noteDraft.trim());

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="warm-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <Link href="/modules" className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:underline">
            <ArrowLeft className="w-3.5 h-3.5" /> All 34 Modules
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setNotesOpen((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                notesOpen || hasSavedNote
                  ? "bg-amber-50 text-amber-900 border-amber-300 dark:bg-amber-950/40 dark:text-amber-200"
                  : "warm-subtle hover:border-amber-400"
              }`}
            >
              <NotebookPen className="w-3.5 h-3.5" />
              {hasSavedNote ? "My Notes ✓" : "My Quick Notes"}
            </button>

            <button
              type="button"
              onClick={() => toggleModuleComplete(studyModule.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border transition-colors ${
                isDone
                  ? "bg-emerald-600 text-white border-emerald-600"
                  : "warm-subtle hover:bg-emerald-50 hover:text-emerald-800 hover:border-emerald-300"
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isDone ? "Module Completed ✓" : "Mark Module Complete"}
            </button>
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span
              className="px-2.5 py-0.5 rounded-full text-xs font-bold border"
              style={{ backgroundColor: disc.softBg, color: disc.color, borderColor: disc.borderColor }}
            >
              {studyModule.code} · {disc.name}
            </span>
            <span className="text-xs text-[#57534E] font-medium">
              DACUM: {studyModule.dacumSummary}
            </span>
            {quizAnswered > 0 && (
              <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-teal-50 text-teal-800 border border-teal-200">
                Quiz: {quizCorrect}/{quizAnswered}
              </span>
            )}
          </div>
          <h1 className="font-serif text-2xl md:text-3xl font-bold text-[#1F2937] dark:text-[#F3F0EA]">
            {studyModule.title}
          </h1>
          <p className="text-sm text-[#57534E] dark:text-slate-300 mt-1">{studyModule.subtitle}</p>
        </div>

        {/* Collapsible Personal Cloud-Synced Scratchpad */}
        {notesOpen && (
          <div className="rounded-2xl p-4 bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/90 dark:border-amber-900 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300 inline-flex items-center gap-1.5">
                <NotebookPen className="w-3.5 h-3.5" /> Personal {studyModule.code} Study Notes (Synced Across Devices)
              </span>
              <span className="text-[11px] text-[#57534E]">
                {noteSavedFlag ? "Saved to cloud ✓" : "Auto-saves as you type"}
              </span>
            </div>
            <textarea
              rows={3}
              value={noteDraft}
              onChange={(e) => handleNoteChange(e.target.value)}
              placeholder={`Jot down your own memory hooks, tough formulas, or questions to revisit for ${studyModule.code}...`}
              className="w-full rounded-xl p-3 text-sm bg-white dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500 text-[#1F2937] dark:text-slate-100"
            />
          </div>
        )}

        {/* Guided 5-Step Flow Tab Bar */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-[#E6DDD0] dark:border-slate-800">
          {tabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                  tab === t.id
                    ? "bg-teal-700 text-white shadow-sm"
                    : "warm-subtle text-[#57534E] dark:text-slate-300 hover:bg-[#EAE1D2]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      {tab === "podcast" && <PodcastStudio studyModule={studyModule} />}

      {tab === "analogies" && (
        <div className="space-y-5">
          {studyModule.analogies.map((card) => (
            <AnalogyCardView
              key={card.id}
              card={card}
              bookmarkKey={`analogy:${studyModule.id}:${card.id}`}
            />
          ))}
        </div>
      )}

      {tab === "trees" && (
        <div className="space-y-5">
          {studyModule.decisionTrees.map((tree) => (
            <DecisionTreeLab key={tree.id} tree={tree} />
          ))}
        </div>
      )}

      {tab === "cheatsheet" && (
        <div className="warm-card rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-serif text-xl font-bold">Canadian Bench &amp; Exam Traps Cheat-Sheet</h2>
              <p className="text-xs text-[#57534E]">
                High-yield SI values, safety rules, and 2026 CAMLPR operational traps for {studyModule.code}
              </p>
            </div>
            <ReadAloudButton
              text={studyModule.cheatSheet.map((c) => `${c.category}: ${c.rule}. Exam trap: ${c.examTrap}`).join(". ")}
              label="Read All Traps"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-3.5">
            {studyModule.cheatSheet.map((item, i) => {
              const bKey = `cheat:${studyModule.id}:${i}`;
              const pinned = (state.bookmarks ?? []).includes(bKey);
              return (
                <div
                  key={i}
                  className="rounded-xl p-4 bg-[#FAF7F2] dark:bg-slate-900/60 border border-[#E6DDD0] dark:border-slate-700 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
                      {item.category}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {item.is2026Update && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800">
                          <ShieldAlert className="w-3 h-3" /> 2026 Canada
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => toggleBookmark(bKey)}
                        title={pinned ? "Unpin trap card" : "Pin trap card to Home Studio"}
                        className={`p-1 rounded-lg border transition-colors ${
                          pinned
                            ? "bg-amber-100 border-amber-300 text-amber-800"
                            : "border-transparent hover:bg-[#EAE1D2] text-[#57534E]"
                        }`}
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${pinned ? "fill-amber-500 text-amber-600" : ""}`} />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-[#1F2937] dark:text-slate-100">{item.rule}</p>
                  {item.siValue && (
                    <div className="text-xs font-mono bg-white dark:bg-slate-800 px-2.5 py-1 rounded-lg border border-[#E6DDD0] dark:border-slate-700 inline-block">
                      SI: {item.siValue}
                    </div>
                  )}
                  <p className="text-xs text-amber-900 dark:text-amber-300 bg-amber-50/80 dark:bg-amber-950/30 rounded-lg p-2.5 border border-amber-200/80">
                    <strong>Exam Trap:</strong> {item.examTrap}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="text-xs text-[#57534E] pt-2 border-t border-[#E6DDD0]">
            <strong>Verified Workspace Sources:</strong> {studyModule.sources.join(" · ")}
          </div>
        </div>
      )}

      {tab === "quiz" && (
        <ExamSimulator
          mockId={`module-${studyModule.id}`}
          title={`${studyModule.code} Mastery Quiz — ${studyModule.title}`}
          questions={studyModule.questions}
          defaultMode="tutor"
        />
      )}

      {/* Guided Bottom Flow Bar: Next Step + Prev/Next Discipline Module */}
      <div className="warm-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {prevMod ? (
            <Link
              href={`/modules/${prevMod.id}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl warm-subtle hover:bg-[#EAE1D2] text-xs font-bold"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> {prevMod.code}
            </Link>
          ) : (
            <Link
              href="/modules"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl warm-subtle hover:bg-[#EAE1D2] text-xs font-bold"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Curriculum
            </Link>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {nextStep ? (
            <button
              type="button"
              onClick={() => {
                setTab(nextStep.next);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold shadow-sm"
            >
              {nextStep.label}
            </button>
          ) : !isDone ? (
            <button
              type="button"
              onClick={() => toggleModuleComplete(studyModule.id)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm"
            >
              <CheckCircle2 className="w-4 h-4" /> Mark {studyModule.code} Complete!
            </button>
          ) : null}

          {nextMod && (
            <Link
              href={`/modules/${nextMod.id}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-200 text-xs font-bold"
            >
              Next: {nextMod.code} <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ModuleStudioPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return (
    <Suspense fallback={<div className="warm-card rounded-2xl p-8 text-center text-sm">Loading Module Studio...</div>}>
      <ModuleStudioInner id={id} />
    </Suspense>
  );
}

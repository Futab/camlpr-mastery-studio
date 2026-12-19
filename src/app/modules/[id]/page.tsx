"use client";

import React, { use, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  GitBranch,
  Headphones,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { getModuleById } from "@/data/modules";
import { DISCIPLINES } from "@/data/disciplines";
import { PodcastStudio } from "@/components/PodcastStudio";
import { AnalogyCardView } from "@/components/AnalogyDiagram";
import { DecisionTreeLab } from "@/components/DecisionTreeLab";
import { ExamSimulator } from "@/components/ExamSimulator";
import { ReadAloudButton } from "@/components/ReadAloudButton";
import { useProgress } from "@/components/ProgressProvider";

type StudioTab = "podcast" | "analogies" | "trees" | "cheatsheet" | "quiz";

export default function ModuleStudioPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const studyModule = getModuleById(id);
  const { state, toggleModuleComplete } = useProgress();
  const [tab, setTab] = useState<StudioTab>("podcast");

  if (!studyModule || studyModule.status !== "ready") {
    return (
      <div className="warm-card rounded-2xl p-8 text-center space-y-4">
        <h1 className="font-serif text-2xl font-bold">Module Scheduled in Upcoming Phase Drop</h1>
        <p className="text-sm text-[#57534E]">
          This module is part of our 8-day rolling production calendar. Head back to view all live modules ready today.
        </p>
        <Link href="/modules" className="inline-block px-5 py-2.5 rounded-xl bg-teal-700 text-white text-sm font-semibold">
          ← Back to Modules
        </Link>
      </div>
    );
  }

  const disc = DISCIPLINES[studyModule.discipline];
  const isDone = state.completedModules.includes(studyModule.id);

  const tabs: { id: StudioTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "podcast", label: "Synced Podcast & Visuals", icon: Headphones },
    { id: "analogies", label: `Analogy Deck (${studyModule.analogies.length})`, icon: Sparkles },
    { id: "trees", label: `Decision Trees (${studyModule.decisionTrees.length})`, icon: GitBranch },
    { id: "cheatsheet", label: "Canadian Bench Traps", icon: BookOpen },
    { id: "quiz", label: `Mastery Quiz (${studyModule.questions.length})`, icon: ClipboardCheck },
  ];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="warm-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/modules" className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:underline">
            <ArrowLeft className="w-3.5 h-3.5" /> All Modules
          </Link>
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
          </div>
          <h1 className="font-serif text-2xl md:text-3xl font-bold text-[#1F2937] dark:text-[#F3F0EA]">
            {studyModule.title}
          </h1>
          <p className="text-sm text-[#57534E] dark:text-slate-300 mt-1">{studyModule.subtitle}</p>
        </div>

        {/* Tab Bar */}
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
            <AnalogyCardView key={card.id} card={card} />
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
          <div className="flex items-center justify-between gap-2">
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
            {studyModule.cheatSheet.map((item, i) => (
              <div
                key={i}
                className="rounded-xl p-4 bg-[#FAF7F2] dark:bg-slate-900/60 border border-[#E6DDD0] dark:border-slate-700 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
                    {item.category}
                  </span>
                  {item.is2026Update && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800">
                      <ShieldAlert className="w-3 h-3" /> 2026 Canada Update
                    </span>
                  )}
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
            ))}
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
    </div>
  );
}

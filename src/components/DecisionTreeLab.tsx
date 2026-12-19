"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  GitBranch,
  Lightbulb,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { DecisionTree } from "@/types/portal";
import { useProgress } from "./ProgressProvider";
import { ReadAloudButton } from "./ReadAloudButton";

export function DecisionTreeLab({ tree }: { tree: DecisionTree }) {
  const { state, markTreeComplete } = useProgress();
  const [mode, setMode] = useState<"guided" | "test">("guided");
  const [trail, setTrail] = useState<string[]>([tree.startNodeId]);
  const [lastFeedback, setLastFeedback] = useState<{ text: string; good: boolean } | null>(null);

  const currentId = trail[trail.length - 1];
  const node = tree.nodes[currentId];
  const isCompleted = state.completedTrees.includes(tree.id);

  const handleChoose = (opt: {
    label: string;
    nextId: string;
    isBestPractice?: boolean;
    feedback?: string;
  }) => {
    setLastFeedback(
      opt.feedback ? { text: opt.feedback, good: opt.isBestPractice !== false } : null
    );
    const nextNode = tree.nodes[opt.nextId];
    setTrail((prev) => [...prev, opt.nextId]);
    if (nextNode?.isTerminal) {
      markTreeComplete(tree.id);
    }
  };

  const reset = () => {
    setTrail([tree.startNodeId]);
    setLastFeedback(null);
  };

  const stepBack = () => {
    if (trail.length <= 1) return;
    setTrail((prev) => prev.slice(0, -1));
    setLastFeedback(null);
  };

  if (!node) return null;

  const speechText = node.isTerminal
    ? `${node.outcomeTitle}. ${node.outcomeAction}. ${node.canadaRule || ""}`
    : `${node.prompt}. ${mode === "guided" && node.analogyHint ? `Hint: ${node.analogyHint}` : ""}`;

  return (
    <div className="warm-card rounded-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-400">
            <GitBranch className="w-4 h-4" />
            Interactive Step-by-Step Decision Tree
            {isCompleted && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                <CheckCircle2 className="w-3 h-3" /> Mastered
              </span>
            )}
          </div>
          <h3 className="font-serif text-lg font-bold text-[#1F2937] dark:text-[#F3F0EA] mt-0.5">
            {tree.title}
          </h3>
          <p className="text-xs text-[#57534E] dark:text-slate-400">{tree.subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-xl p-1 bg-[#F3EDE2] dark:bg-slate-800 border border-[#E6DDD0] dark:border-slate-700 text-xs font-semibold">
            <button
              type="button"
              onClick={() => {
                setMode("guided");
                reset();
              }}
              className={`px-3 py-1 rounded-lg transition-colors ${
                mode === "guided" ? "bg-white dark:bg-slate-700 text-teal-800 dark:text-white shadow-sm" : "text-[#57534E]"
              }`}
            >
              Guided Hints
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("test");
                reset();
              }}
              className={`px-3 py-1 rounded-lg transition-colors ${
                mode === "test" ? "bg-amber-600 text-white shadow-sm" : "text-[#57534E]"
              }`}
            >
              Test Me
            </button>
          </div>
          <ReadAloudButton text={speechText} compact />
        </div>
      </div>

      {/* Breadcrumb Trail */}
      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        {trail.map((id, idx) => (
          <span
            key={`${id}-${idx}`}
            className={`px-2.5 py-1 rounded-full font-semibold ${
              idx === trail.length - 1
                ? "bg-teal-700 text-white"
                : "bg-[#F3EDE2] dark:bg-slate-800 text-[#57534E] dark:text-slate-300"
            }`}
          >
            Step {idx + 1}
          </span>
        ))}
        <span className="ml-auto text-[11px] font-medium text-[#57534E] dark:text-slate-400">
          DACUM: {tree.dacumCodes.join(", ")}
        </span>
      </div>

      {lastFeedback && (
        <div
          className={`rounded-xl px-4 py-2.5 text-xs font-medium border ${
            lastFeedback.good
              ? "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 text-emerald-900 dark:text-emerald-200"
              : "bg-amber-50 dark:bg-amber-950/30 border-amber-200 text-amber-950 dark:text-amber-200"
          }`}
        >
          {lastFeedback.text}
        </div>
      )}

      {/* Active Node */}
      {!node.isTerminal ? (
        <div className="rounded-2xl p-5 bg-[#FAF7F2] dark:bg-slate-900/70 border border-[#E6DDD0] dark:border-slate-700 space-y-4">
          <p className="text-base font-semibold text-[#1F2937] dark:text-[#F3F0EA] leading-relaxed">
            {node.prompt}
          </p>

          {mode === "guided" && node.analogyHint && (
            <div className="flex items-start gap-2 rounded-xl p-3 bg-amber-50/90 dark:bg-amber-950/30 border border-amber-200/80 text-xs text-amber-950 dark:text-amber-200">
              <Lightbulb className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
              <span>
                <strong>Analogy Clue:</strong> {node.analogyHint}
              </span>
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-3">
            {node.options?.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleChoose(opt)}
                className="text-left p-4 rounded-xl bg-[#FFFDF9] dark:bg-slate-800 border-2 border-[#E6DDD0] dark:border-slate-700 hover:border-teal-600 hover:shadow-sm transition-all space-y-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#1F2937] dark:text-slate-100">
                    {opt.label}
                  </span>
                  {mode === "guided" && opt.isBestPractice && (
                    <Sparkles className="w-4 h-4 text-teal-600 shrink-0" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="rounded-2xl p-5 bg-emerald-50/80 dark:bg-emerald-950/30 border-2 border-emerald-300 dark:border-emerald-800 space-y-3">
          <div className="flex items-center gap-2 text-emerald-900 dark:text-emerald-200 font-bold text-base">
            <ShieldCheck className="w-5 h-5" />
            {node.outcomeTitle}
          </div>
          <p className="text-sm text-[#1F2937] dark:text-slate-100 leading-relaxed">
            {node.outcomeAction}
          </p>
          {node.canadaRule && (
            <div className="text-xs font-semibold text-teal-900 dark:text-teal-200 bg-white/80 dark:bg-slate-900/60 rounded-xl p-3 border border-emerald-200">
              Canadian CAMLPR Rule: {node.canadaRule}
            </div>
          )}
        </div>
      )}

      <div className="flex items-center justify-between pt-1">
        <button
          type="button"
          onClick={stepBack}
          disabled={trail.length <= 1}
          className="text-xs font-semibold text-[#57534E] hover:text-[#1F2937] disabled:opacity-40"
        >
          ← Previous Step
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:underline"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Restart Tree
        </button>
      </div>
    </div>
  );
}

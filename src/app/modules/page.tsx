"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, Headphones, Lock } from "lucide-react";
import { ALL_MODULES } from "@/data/modules";
import { DISCIPLINE_LIST, DISCIPLINES } from "@/data/disciplines";
import type { DisciplineId } from "@/types/portal";
import { useProgress } from "@/components/ProgressProvider";

export default function ModulesPage() {
  const { state } = useProgress();
  const [filter, setFilter] = useState<DisciplineId | "all">("all");

  const filtered =
    filter === "all" ? ALL_MODULES : ALL_MODULES.filter((m) => m.discipline === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#1F2937] dark:text-[#F3F0EA]">
            34-Module CAMLPR Curriculum
          </h1>
          <p className="text-sm text-[#57534E] dark:text-slate-300 mt-1">
            Mapped 100% to all four Feb 2025 CAMLPR DACUM profiles + clearly badged 2026 Canada updates.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
              filter === "all"
                ? "bg-teal-700 text-white border-teal-700"
                : "warm-card text-[#57534E]"
            }`}
          >
            All 4 ({ALL_MODULES.length})
          </button>
          {DISCIPLINE_LIST.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setFilter(d.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                filter === d.id
                  ? "bg-teal-700 text-white border-teal-700"
                  : "warm-card text-[#57534E]"
              }`}
            >
              {d.shortName} ({d.moduleCount})
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((mod) => {
          const disc = DISCIPLINES[mod.discipline];
          const done = state.completedModules.includes(mod.id);
          const isReady = mod.status === "ready";

          const content = (
            <div
              className={`warm-card rounded-2xl p-5 h-full flex flex-col justify-between gap-3 transition-all ${
                isReady ? "hover:border-teal-600 cursor-pointer" : "opacity-75"
              }`}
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
                  ) : isReady ? (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">
                      Live Now
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#57534E]">
                      <Lock className="w-3 h-3" /> Phase {mod.releasePhase} Drop
                    </span>
                  )}
                </div>

                <h2 className="font-serif text-lg font-bold text-[#1F2937] dark:text-[#F3F0EA]">
                  {mod.title}
                </h2>
                <p className="text-xs text-[#57534E] dark:text-slate-300 leading-relaxed">
                  {mod.subtitle}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E6DDD0] dark:border-slate-800 flex items-center justify-between text-xs text-[#57534E]">
                <span className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5" /> {mod.estimatedMinutes} min
                  {isReady && (
                    <span className="inline-flex items-center gap-1 text-teal-700 font-semibold">
                      <Headphones className="w-3.5 h-3.5" /> Podcast Ready
                    </span>
                  )}
                </span>
                <span className="font-mono text-[11px]">{mod.dacumDomains.join(" · ")}</span>
              </div>
            </div>
          );

          return isReady ? (
            <Link key={mod.id} href={`/modules/${mod.id}`}>
              {content}
            </Link>
          ) : (
            <div key={mod.id}>{content}</div>
          );
        })}
      </div>
    </div>
  );
}

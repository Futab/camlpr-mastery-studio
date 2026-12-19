"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  FlaskConical,
  GitBranch,
  Headphones,
  Search,
  ShieldAlert,
  Sparkles,
  X,
} from "lucide-react";
import { READY_MODULES } from "@/data/modules";
import { COMMUTE_PACKS } from "@/data/commutePacks";
import { CANADIAN_SI_REFERENCES } from "@/lib/siReference";
import { DISCIPLINES } from "@/data/disciplines";

interface SearchEntry {
  id: string;
  kind: "si" | "module" | "analogy" | "trap" | "tree" | "commute";
  badge: string;
  title: string;
  snippet: string;
  href: string;
  searchBlob: string;
}

const KIND_META: Record<
  SearchEntry["kind"],
  { label: string; icon: React.ComponentType<{ className?: string }>; pill: string }
> = {
  si: { label: "Canadian SI", icon: FlaskConical, pill: "bg-teal-100 text-teal-900" },
  module: { label: "Module", icon: BookOpen, pill: "bg-indigo-100 text-indigo-900" },
  analogy: { label: "Analogy", icon: Sparkles, pill: "bg-amber-100 text-amber-900" },
  trap: { label: "Bench Trap", icon: ShieldAlert, pill: "bg-rose-100 text-rose-900" },
  tree: { label: "Decision Tree", icon: GitBranch, pill: "bg-emerald-100 text-emerald-900" },
  commute: { label: "Commute Card", icon: Headphones, pill: "bg-purple-100 text-purple-900" },
};

const SUGGESTED_QUERIES = [
  "Daratumumab",
  "14 days",
  "Friedewald",
  "Candida auris",
  "Westgard",
  "Kidd",
  "DOAC",
  "Malaria",
];

export function GlobalSearchModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);

  const index = useMemo<SearchEntry[]>(() => {
    const out: SearchEntry[] = [];

    for (const [category, items] of Object.entries(CANADIAN_SI_REFERENCES)) {
      for (const item of items) {
        const snippetParts = [
          item.critical ? `Critical: ${item.critical}` : "",
          item.note || "",
        ].filter(Boolean);
        out.push({
          id: `si-${category}-${item.analyte}`,
          kind: "si",
          badge: category,
          title: `${item.analyte}: ${item.siRange}`,
          snippet: snippetParts.join(" · ") || "Canadian SI Reference Range",
          href: "/labs",
          searchBlob: `${category} ${item.analyte} ${item.siRange} ${item.critical || ""} ${item.note || ""}`.toLowerCase(),
        });
      }
    }

    for (const mod of READY_MODULES) {
      const disc = DISCIPLINES[mod.discipline];
      out.push({
        id: `mod-${mod.id}`,
        kind: "module",
        badge: `${mod.code} · ${disc.shortName}`,
        title: mod.title,
        snippet: mod.subtitle,
        href: `/modules/${mod.id}`,
        searchBlob: `${mod.code} ${disc.name} ${mod.title} ${mod.subtitle} ${mod.dacumSummary}`.toLowerCase(),
      });

      for (const a of mod.analogies) {
        out.push({
          id: `an-${mod.id}-${a.id}`,
          kind: "analogy",
          badge: `${mod.code} Analogy`,
          title: `${a.title} (${a.metaphorTitle})`,
          snippet: a.canadaUpdate2026 ? `2026 Canada: ${a.canadaUpdate2026.modernRule}` : a.labReality,
          href: `/modules/${mod.id}?tab=analogies`,
          searchBlob: `${mod.code} ${a.title} ${a.metaphorTitle} ${a.labReality} ${a.everydayParallel} ${a.keyTakeaways.join(" ")} ${a.canadaUpdate2026?.modernRule || ""}`.toLowerCase(),
        });
      }

      for (const t of mod.decisionTrees) {
        out.push({
          id: `tr-${mod.id}-${t.id}`,
          kind: "tree",
          badge: `${mod.code} Tree`,
          title: t.title,
          snippet: t.subtitle,
          href: `/modules/${mod.id}?tab=trees`,
          searchBlob: `${mod.code} ${t.title} ${t.subtitle}`.toLowerCase(),
        });
      }

      mod.cheatSheet.forEach((c, i) => {
        out.push({
          id: `ch-${mod.id}-${i}`,
          kind: "trap",
          badge: `${mod.code} · ${c.category}`,
          title: c.rule,
          snippet: `${c.siValue ? `[${c.siValue}] ` : ""}Trap: ${c.examTrap}`,
          href: `/modules/${mod.id}?tab=cheatsheet`,
          searchBlob: `${mod.code} ${c.category} ${c.rule} ${c.siValue || ""} ${c.examTrap}`.toLowerCase(),
        });
      });
    }

    for (const cp of COMMUTE_PACKS) {
      cp.flashcards.forEach((fc, i) => {
        out.push({
          id: `cm-${cp.id}-${i}`,
          kind: "commute",
          badge: cp.badge,
          title: fc.prompt,
          snippet: fc.answer,
          href: "/commute",
          searchBlob: `${cp.title} ${fc.prompt} ${fc.answer} ${fc.trap || ""}`.toLowerCase(),
        });
      });
    }

    return out;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean);
    const scored: { entry: SearchEntry; score: number }[] = [];
    for (const entry of index) {
      if (!tokens.every((t) => entry.searchBlob.includes(t))) continue;
      let score = 0;
      const titleLow = entry.title.toLowerCase();
      if (titleLow.includes(q)) score += 10;
      for (const t of tokens) {
        if (titleLow.includes(t)) score += 4;
      }
      if (entry.kind === "si") score += 2;
      if (entry.kind === "module") score += 2;
      scored.push({ entry, score });
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 18).map((s) => s.entry);
  }, [index, query]);

  useEffect(() => {
    if (open) {
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    } else {
      setQuery("");
    }
  }, [open]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  if (!open) return null;

  const go = (entry: SearchEntry) => {
    onClose();
    router.push(entry.href);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-start justify-center p-4 pt-14 md:pt-20"
      onClick={onClose}
    >
      <div
        className="warm-card rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 px-4 py-3.5 border-b border-[#E6DDD0] dark:border-slate-700">
          <Search className="w-5 h-5 text-teal-700 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") onClose();
              else if (e.key === "ArrowDown" && results.length) {
                e.preventDefault();
                setActiveIdx((i) => (i + 1) % results.length);
              } else if (e.key === "ArrowUp" && results.length) {
                e.preventDefault();
                setActiveIdx((i) => (i - 1 + results.length) % results.length);
              } else if (e.key === "Enter" && results[activeIdx]) {
                e.preventDefault();
                go(results[activeIdx]);
              }
            }}
            placeholder="Search any CAMLPR term, SI range, analogy, trap, or organism..."
            className="flex-1 bg-transparent text-sm md:text-base outline-none text-[#1F2937] dark:text-[#F3F0EA] placeholder:text-[#57534E]/70"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-[#F3EDE2] dark:hover:bg-slate-800 text-[#57534E]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-3 space-y-2">
          {!query.trim() ? (
            <div className="p-3 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#57534E]">
                Quick 2:00 AM Lookups (34 Modules · 272 Bench Traps · 102 Analogies · SI Sheet)
              </div>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_QUERIES.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="px-3 py-1.5 rounded-xl warm-subtle hover:border-teal-600 text-xs font-semibold text-[#1F2937] dark:text-slate-200"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="p-6 text-center text-sm text-[#57534E]">
              No matches for &ldquo;{query}&rdquo;. Try a shorter keyword (e.g., &ldquo;Kidd&rdquo;, &ldquo;Bilirubin&rdquo;, &ldquo;TSI&rdquo;, &ldquo;DOAC&rdquo;).
            </div>
          ) : (
            results.map((entry, idx) => {
              const meta = KIND_META[entry.kind];
              const Icon = meta.icon;
              const selected = idx === activeIdx;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => go(entry)}
                  className={`w-full text-left p-3 rounded-2xl border transition-colors flex items-start gap-3 ${
                    selected
                      ? "bg-teal-50/90 dark:bg-teal-950/50 border-teal-600"
                      : "border-transparent hover:bg-[#FAF7F2] dark:hover:bg-slate-800/60"
                  }`}
                >
                  <div className={`px-2 py-1 rounded-lg text-[10px] font-bold shrink-0 inline-flex items-center gap-1 ${meta.pill}`}>
                    <Icon className="w-3 h-3" />
                    {meta.label}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-semibold text-[#57534E] dark:text-slate-400">
                      {entry.badge}
                    </div>
                    <div className="text-sm font-bold text-[#1F2937] dark:text-[#F3F0EA] line-clamp-1">
                      {entry.title}
                    </div>
                    <div className="text-xs text-[#57534E] dark:text-slate-300 line-clamp-2 mt-0.5">
                      {entry.snippet}
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 border-t border-[#E6DDD0] dark:border-slate-700 text-[11px] text-[#57534E] flex items-center justify-between">
          <span>↑↓ to navigate · Enter to jump · Esc to close</span>
          <span className="font-mono">Ctrl / ⌘ K</span>
        </div>
      </div>
    </div>
  );
}

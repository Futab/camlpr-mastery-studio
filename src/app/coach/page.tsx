"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  Download,
  HeartHandshake,
  RefreshCw,
  Send,
  Trash2,
} from "lucide-react";
import { useProgress } from "@/components/ProgressProvider";
import { DACUM_DOMAINS, DISCIPLINE_LIST, DISCIPLINES } from "@/data/disciplines";
import { ALL_MODULES, READY_MODULES } from "@/data/modules";
import { DIAGNOSTIC_QUESTIONS } from "@/data/questions/diagnostic";
import { RECALL_VAULT_QUESTIONS } from "@/data/questions/recallVault";
import { getDaysUntilExam } from "@/lib/schedule";
import type { DacumDomainCode, Question } from "@/types/portal";

export default function CoachDashboardPage() {
  const {
    state,
    role,
    storageMode,
    addCoachNote,
    deleteCoachNote,
    refreshFromServer,
  } = useProgress();
  const [noteText, setNoteText] = useState("");
  const [pinFocus, setPinFocus] = useState("");
  const [pinModuleId, setPinModuleId] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const allQuestions = useMemo(() => {
    const map = new Map<string, Question>();
    for (const q of [
      ...DIAGNOSTIC_QUESTIONS,
      ...RECALL_VAULT_QUESTIONS,
      ...READY_MODULES.flatMap((m) => m.questions),
    ]) {
      map.set(q.id, q);
    }
    return map;
  }, []);

  if (role !== "coach") {
    return (
      <div className="warm-card rounded-2xl p-8 max-w-lg mx-auto text-center space-y-3">
        <HeartHandshake className="w-10 h-10 text-amber-700 mx-auto" />
        <h1 className="font-serif text-2xl font-bold">Coach / Supporter Access Only</h1>
        <p className="text-sm text-[#57534E]">
          Click the lock/logout icon in the top right and unlock with the Coach PIN (<code>2026</code>) to open the Supporter Monitor View.
        </p>
      </div>
    );
  }

  const domainStats = DACUM_DOMAINS.map((dom) => {
    let correct = 0;
    let total = 0;
    for (const [qid, rec] of Object.entries(state.answeredQuestions)) {
      const q = allQuestions.get(qid);
      if (q && q.dacumDomain === dom.code) {
        total++;
        if (rec.correct) correct++;
      }
    }
    return {
      ...dom,
      correct,
      total,
      pct: total ? Math.round((correct / total) * 100) : null,
    };
  });

  const mostMissed = Object.entries(state.answeredQuestions)
    .filter(([, rec]) => rec.wrongCount > 0 || !rec.correct)
    .sort((a, b) => b[1].wrongCount - a[1].wrongCount)
    .slice(0, 12)
    .map(([qid, rec]) => ({ q: allQuestions.get(qid), rec }))
    .filter((x): x is { q: Question; rec: (typeof state.answeredQuestions)[string] } => Boolean(x.q));

  const totalStudyMins = Object.values(state.dailyLogs).reduce((acc, d) => acc + d.minutesStudied, 0);

  const handlePostNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    addCoachNote(noteText, pinFocus, pinModuleId || undefined);
    setNoteText("");
    setPinFocus("");
    setPinModuleId("");
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `camlpr-progress-snapshot-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-200 mb-1.5">
            <HeartHandshake className="w-3.5 h-3.5" /> Supporter / Coach Monitor · {getDaysUntilExam()} Days to Jan 25
          </span>
          <h1 className="font-serif text-3xl font-bold text-[#1F2937] dark:text-[#F3F0EA]">
            Live Readiness &amp; Support Dashboard
          </h1>
          <p className="text-xs text-[#57534E] mt-1">
            Storage backend: <strong>{storageMode === "cloud-redis" ? "Vercel Cloud Sync (Live Across All Devices)" : "Local Dev Store (Connect Vercel KV / Upstash Redis for Cross-Device Sync)"}</strong>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={async () => {
              setRefreshing(true);
              await refreshFromServer();
              setRefreshing(false);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl warm-card text-xs font-bold hover:border-teal-600"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
            Refresh Live Data
          </button>
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold"
          >
            <Download className="w-3.5 h-3.5" /> Export Progress JSON
          </button>
        </div>
      </div>

      {/* Top KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="warm-card rounded-2xl p-4">
          <div className="text-xs text-[#57534E]">Modules Finished</div>
          <div className="text-2xl font-extrabold text-teal-800 mt-1">
            {state.completedModules.length} / {ALL_MODULES.length}
          </div>
        </div>
        <div className="warm-card rounded-2xl p-4">
          <div className="text-xs text-[#57534E]">Logged Study Time</div>
          <div className="text-2xl font-extrabold text-[#1F2937] dark:text-white mt-1">
            {Math.floor(totalStudyMins / 60)}h {totalStudyMins % 60}m
          </div>
        </div>
        <div className="warm-card rounded-2xl p-4">
          <div className="text-xs text-[#57534E]">Mock Exams Taken</div>
          <div className="text-2xl font-extrabold text-amber-800 mt-1">{state.mockAttempts.length}</div>
        </div>
        <div className="warm-card rounded-2xl p-4">
          <div className="text-xs text-[#57534E]">Questions Needing Review</div>
          <div className="text-2xl font-extrabold text-rose-800 mt-1">{mostMissed.length}</div>
        </div>
      </div>

      {/* Discipline Readiness + 8-Domain DACUM Heatmap */}
      <div className="grid lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 warm-card rounded-2xl p-5 space-y-4">
          <h2 className="font-serif text-lg font-bold">4-Discipline Readiness</h2>
          {DISCIPLINE_LIST.map((d) => {
            const discQs = Array.from(allQuestions.values()).filter((q) => q.discipline === d.id);
            const ans = discQs.filter((q) => state.answeredQuestions[q.id]);
            const corr = ans.filter((q) => state.answeredQuestions[q.id]?.correct);
            const pct = ans.length ? Math.round((corr.length / ans.length) * 100) : 0;
            return (
              <div key={d.id} className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span style={{ color: d.color }}>{d.name}</span>
                  <span>{ans.length ? `${pct}% (${corr.length}/${ans.length})` : "No attempts yet"}</span>
                </div>
                <div className="h-2.5 rounded-full bg-[#F3EDE2] dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${pct}%`, backgroundColor: d.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-7 warm-card rounded-2xl p-5 space-y-3">
          <h2 className="font-serif text-lg font-bold">8-Domain CAMLPR DACUM Struggle Heatmap</h2>
          <p className="text-xs text-[#57534E]">
            Green ≥ 80% (Exam-Ready) · Amber 60–79% (Needs Drill) · Rose &lt; 60% (Priority Support Zone)
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-2.5">
            {domainStats.map((dom) => {
              const style =
                dom.pct === null
                  ? "bg-[#FAF7F2] border-[#E6DDD0] text-[#57534E]"
                  : dom.pct >= 80
                  ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                  : dom.pct >= 60
                  ? "bg-amber-50 border-amber-300 text-amber-900"
                  : "bg-rose-50 border-rose-300 text-rose-900";
              return (
                <div key={dom.code as DacumDomainCode} className={`rounded-xl p-3 border ${style}`}>
                  <div className="text-[11px] font-bold">
                    {dom.code} · {dom.shortName}
                  </div>
                  <div className="text-lg font-extrabold mt-1">
                    {dom.pct !== null ? `${dom.pct}%` : "—"}
                  </div>
                  <div className="text-[10px] opacity-80">
                    {dom.total > 0 ? `${dom.correct}/${dom.total} right` : "Untested"}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Encouragement & Focus Tonight Pinboard */}
      <div className="warm-card rounded-2xl p-5 space-y-4">
        <h2 className="font-serif text-lg font-bold">
          Post Encouragement or Pin &ldquo;Focus Tonight&rdquo; on Her Dashboard
        </h2>
        <form onSubmit={handlePostNote} className="space-y-3">
          <textarea
            rows={3}
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Write a warm encouraging note or quick study tip for tonight's session..."
            className="w-full rounded-xl p-3 text-sm bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-700"
          />
          <div className="grid sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={pinFocus}
              onChange={(e) => setPinFocus(e.target.value)}
              placeholder="Optional short focus badge (e.g. 'Review Order of Draw + WHMIS')"
              className="rounded-xl px-3 py-2 text-xs bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700"
            />
            <select
              value={pinModuleId}
              onChange={(e) => setPinModuleId(e.target.value)}
              className="rounded-xl px-3 py-2 text-xs bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700"
            >
              <option value="">Optional: Pin a Live Module Button</option>
              {READY_MODULES.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.code} — {m.title}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-sm font-bold"
          >
            <Send className="w-4 h-4" /> Publish Note to Learner Home
          </button>
        </form>

        <div className="space-y-2 pt-2 border-t border-[#E6DDD0]">
          {state.coachNotes.map((n) => (
            <div key={n.id} className="rounded-xl p-3 warm-subtle flex items-start justify-between gap-3 text-xs">
              <div>
                <p className="text-[#1F2937] dark:text-slate-200">{n.message}</p>
                <span className="text-[10px] text-[#57534E]">
                  {new Date(n.createdAt).toLocaleString()} {n.pinnedFocus ? `· Focus: ${n.pinnedFocus}` : ""}
                </span>
              </div>
              <button
                type="button"
                onClick={() => deleteCoachNote(n.id)}
                className="text-[#57534E] hover:text-rose-700 p-1"
                title="Remove note"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Struggle Radar: Most Missed Questions */}
      <div className="warm-card rounded-2xl p-5 space-y-3">
        <div className="flex items-center gap-2 font-serif text-lg font-bold">
          <AlertTriangle className="w-5 h-5 text-rose-700" />
          Struggle Radar — Questions Missed Most Often
        </div>
        {mostMissed.length === 0 ? (
          <p className="text-xs text-[#57534E]">
            No missed questions logged yet. Once she completes quizzes or the 40-Q Diagnostic, exact weak spots will appear here so we can build targeted mini-drills!
          </p>
        ) : (
          <div className="divide-y divide-[#E6DDD0] dark:divide-slate-800">
            {mostMissed.map(({ q, rec }) => (
              <div key={q.id} className="py-3 space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                  <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800">
                    Missed {rec.wrongCount}×
                  </span>
                  <span style={{ color: DISCIPLINES[q.discipline].color }}>
                    {DISCIPLINES[q.discipline].shortName} · {q.dacumDomain}
                  </span>
                  <span className="text-[#57534E] font-normal">{q.sourceCitation}</span>
                </div>
                <p className="text-sm font-medium">{q.stem}</p>
                <p className="text-xs text-teal-800 dark:text-teal-300">
                  Correct Answer: {q.options[q.correctIndex]}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

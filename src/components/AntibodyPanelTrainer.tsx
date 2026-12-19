"use client";

import React, { useState } from "react";
import { CheckCircle2, Lightbulb, RotateCcw, Sparkles, XCircle } from "lucide-react";
import { ReadAloudButton } from "./ReadAloudButton";

const ANTIGENS = [
  "D", "C", "E", "c", "e", "K", "k", "Fya", "Fyb", "Jka", "Jkb", "M", "N", "S", "s", "Lea",
] as const;

type AntigenKey = (typeof ANTIGENS)[number];

interface PanelRow {
  cell: number;
  rh: string;
  antigens: Record<AntigenKey, "+" | "0">;
  is: string;
  c37: string;
  ahg: string;
  cc: string;
  ficin: string;
}

interface PanelCase {
  id: string;
  title: string;
  vignette: string;
  autocontrol: string;
  hint: string;
  correctAntibodies: string[];
  candidateChoices: string[];
  explanation: string;
  canadaNote: string;
  rows: PanelRow[];
}

// Realistic 11-cell Canadian reference antigram template
const BASE_ANTIGRAMS: { cell: number; rh: string; antigens: Record<AntigenKey, "+" | "0"> }[] = [
  { cell: 1, rh: "R1wR1", antigens: { D: "+", C: "+", E: "0", c: "0", e: "+", K: "0", k: "+", Fya: "+", Fyb: "0", Jka: "+", Jkb: "0", M: "+", N: "0", S: "+", s: "0", Lea: "0" } },
  { cell: 2, rh: "R1R1",  antigens: { D: "+", C: "+", E: "0", c: "0", e: "+", K: "+", k: "+", Fya: "0", Fyb: "+", Jka: "0", Jkb: "+", M: "+", N: "+", S: "0", s: "+", Lea: "+" } },
  { cell: 3, rh: "R2R2",  antigens: { D: "+", C: "0", E: "+", c: "+", e: "0", K: "0", k: "+", Fya: "+", Fyb: "+", Jka: "+", Jkb: "+", M: "0", N: "+", S: "0", s: "+", Lea: "0" } },
  { cell: 4, rh: "R0r",   antigens: { D: "+", C: "0", E: "0", c: "+", e: "+", K: "0", k: "+", Fya: "0", Fyb: "0", Jka: "+", Jkb: "0", M: "+", N: "0", S: "0", s: "+", Lea: "0" } },
  { cell: 5, rh: "r'r",   antigens: { D: "0", C: "+", E: "0", c: "+", e: "+", K: "0", k: "+", Fya: "0", Fyb: "+", Jka: "0", Jkb: "+", M: "+", N: "+", S: "+", s: "+", Lea: "+" } },
  { cell: 6, rh: "r''r",  antigens: { D: "0", C: "0", E: "+", c: "+", e: "+", K: "0", k: "+", Fya: "+", Fyb: "0", Jka: "0", Jkb: "+", M: "0", N: "+", S: "0", s: "+", Lea: "0" } },
  { cell: 7, rh: "rr",    antigens: { D: "0", C: "0", E: "0", c: "+", e: "+", K: "+", k: "+", Fya: "+", Fyb: "+", Jka: "+", Jkb: "0", M: "+", N: "0", S: "+", s: "0", Lea: "0" } },
  { cell: 8, rh: "rr",    antigens: { D: "0", C: "0", E: "0", c: "+", e: "+", K: "0", k: "+", Fya: "0", Fyb: "+", Jka: "0", Jkb: "+", M: "+", N: "+", S: "0", s: "+", Lea: "+" } },
  { cell: 9, rh: "rr",    antigens: { D: "0", C: "0", E: "0", c: "+", e: "+", K: "0", k: "+", Fya: "+", Fyb: "0", Jka: "+", Jkb: "+", M: "0", N: "+", S: "+", s: "+", Lea: "0" } },
  { cell: 10, rh: "R1R2", antigens: { D: "+", C: "+", E: "+", c: "+", e: "+", K: "+", k: "+", Fya: "0", Fyb: "+", Jka: "0", Jkb: "+", M: "+", N: "0", S: "0", s: "+", Lea: "0" } },
  { cell: 11, rh: "R1R1", antigens: { D: "+", C: "+", E: "0", c: "0", e: "+", K: "0", k: "+", Fya: "+", Fyb: "0", Jka: "+", Jkb: "0", M: "0", N: "+", S: "+", s: "0", Lea: "0" } },
];

function buildRows(
  fn: (a: Record<AntigenKey, "+" | "0">) => { is: string; c37: string; ahg: string; ficin: string }
): PanelRow[] {
  return BASE_ANTIGRAMS.map((b) => {
    const r = fn(b.antigens);
    return { ...b, ...r, cc: r.ahg === "0" ? "2+" : "—" };
  });
}

const PANEL_CASES: PanelCase[] = [
  {
    id: "case-anti-k",
    title: "Case 1 — Single Warm IgG Alloantibody (Pre-Op Screen)",
    vignette:
      "A 32-year-old female with prior transfusion 2 years ago has a positive antibody screen at AHG. Autocontrol is 0. Cross out every antigen present on homozygous 0-reacting cells, then identify the culprit!",
    autocontrol: "0 (Negative)",
    hint: "Start with Cells 1, 3, 4, 5, 6, 8, 9, 11 (all 0 at AHG!). Cross out every antigen positive on those 0 rows (watch for dosage on Fy, Jk, M, N, S, C/c/E/e). Look at which single antigen matches Cells 2, 7, and 10 cleanly — and notice Ficin did NOT destroy it!",
    correctAntibodies: ["Anti-K"],
    candidateChoices: ["Anti-K", "Anti-E", "Anti-Fya", "Anti-Jka", "Anti-c", "Anti-S"],
    explanation:
      "Cells 2, 7, and 10 react 3+ at AHG and remain 3+ with Ficin enzyme! Every other antigen is cleanly ruled out on homozygous 0-reacting cells (e.g., Cell 1 rules out D, C, e, k, Fya, Jka, M, S; Cell 3 rules out E, c, N, s; Cell 5 rules out Fyb, Jkb, Lea). We have 3+ K-positive cells (Cells 2, 7, 10) and 8 K-negative cells → Rule of Three (≥3+ and ≥3−) satisfied for Anti-K!",
    canadaNote:
      "2026 Canadian Blood Services / CSTM standard: Provide K-negative crossmatch-compatible RBCs by AHG (electronic crossmatch is NOT allowed once a clinically significant antibody is identified!). Also remember Kell is destroyed by DTT/AET, NOT by Ficin/Papain.",
    rows: buildRows((a) => ({
      is: "0",
      c37: "0",
      ahg: a.K === "+" ? "3+" : "0",
      ficin: a.K === "+" ? "3+" : "0",
    })),
  },
  {
    id: "case-anti-jka",
    title: "Case 2 — Delayed Hemolytic Transfusion Reaction (Day 8 Post-Op)",
    vignette:
      "An 64-year-old male's hemoglobin dropped 22 g/L eight days after knee replacement transfusion. Pre-transfusion screen was negative, but today's panel reacts weakly (1+ to 2+) at AHG and JUMPS to 3+–4+ with Ficin!",
    autocontrol: "1+ mf (Recent transfusion!)",
    hint: "Notice TWO textbook detective clues: (1) Homozygous Jk(a+b−) cells (1, 4, 7, 11) react stronger (2+) than heterozygous Jk(a+b+) cells (3, 9 = 1+) → classic DOSAGE! (2) Ficin enzyme ENHANCES the reactions to 3+/4+! Which famous DHTR antibody hides in the shadows and loves enzymes?",
    correctAntibodies: ["Anti-Jka"],
    candidateChoices: ["Anti-Jka", "Anti-Jkb", "Anti-Fya", "Anti-K", "Anti-C", "Anti-M"],
    explanation:
      "Anti-Jka is the #1 textbook culprit in Delayed Hemolytic Transfusion Reactions (DHTRs)! Look at the pattern: every Jka+ cell (1, 3, 4, 7, 9, 11) reacts at AHG — stronger on homozygous Jk(a+b−) cells (2+) than heterozygous Jk(a+b+) cells (1+) — and jumps dramatically to 3+/4+ after Ficin treatment! All Jka− cells (2, 5, 6, 8, 10) are 0, cleanly ruling out all other specificities.",
    canadaNote:
      "Canadian CSTM / CSA Z902 rule: Report as a suspected DHTR to the hospital transfusion service & provincial TTISS hemovigilance, update the patient's permanent transfusion alert (even if anti-Jka fades to undetectable again later!), and transfuse Jk(a−) AHG-crossmatched RBCs for life.",
    rows: buildRows((a) => {
      if (a.Jka === "0") return { is: "0", c37: "0", ahg: "0", ficin: "0" };
      const homo = a.Jkb === "0";
      return { is: "0", c37: "0", ahg: homo ? "2+" : "1+", ficin: homo ? "4+" : "3+" };
    }),
  },
  {
    id: "case-anti-fya",
    title: "Case 3 — The Disappearing Enzyme Mystery",
    vignette:
      "A 55-year-old woman's AHG panel reacts 2+ on six cells, yet when you treat the exact same panel cells with Ficin enzyme, EVERY SINGLE REACTION VANISHES TO ZERO!",
    autocontrol: "0 (Negative)",
    hint: "Remember the enzyme mnemonic: 'Duffy and MNS fall off in Ficin/Papain!' Since the reactions occur at 37°C/AHG (warm IgG) and completely vanish to 0 with Ficin, compare the AHG+ pattern (Cells 1, 3, 6, 7, 9, 11) against Fya and S!",
    correctAntibodies: ["Anti-Fya"],
    candidateChoices: ["Anti-Fya", "Anti-Fyb", "Anti-S", "Anti-Jka", "Anti-K", "Anti-E"],
    explanation:
      "Cells 1, 3, 6, 7, 9, and 11 are all Fya+ (reacting 2+ homozygous, 1+ heterozygous on Cell 3 & 7) and ALL vanish completely to 0 after Ficin treatment because protease enzymes cleave Duffy antigens right off the RBC membrane! Cells 2, 4, 5, 8, 10 are Fya− (0 at AHG), satisfying the Rule of Three (6+ and 5−).",
    canadaNote:
      "Anti-Fya is a clinically significant warm IgG antibody capable of causing HTR and HDFN. Issue Fy(a−) RBCs confirmed by AHG crossmatch.",
    rows: buildRows((a) => {
      if (a.Fya === "0") return { is: "0", c37: "0", ahg: "0", ficin: "0" };
      const homo = a.Fyb === "0";
      return { is: "0", c37: "0", ahg: homo ? "2+" : "1+", ficin: "0" };
    }),
  },
  {
    id: "case-dual-e-c",
    title: "Case 4 — Dual Rh Antibodies (Selected Cells Challenge!)",
    vignette:
      "An R1R1 (DCe/DCe) patient who received multiple transfusions has widespread AHG reactions across 8 of 11 cells, with TWO distinct reaction strengths (3+ vs. 1+–2+) and strong Ficin enhancement. Select BOTH antibodies!",
    autocontrol: "0 (Negative)",
    hint: "First look at the ONLY three 0-reacting cells: Cells 1, 2, and 11 — notice all three are R1R1 (E− and c−)! Now compare the remaining 8 cells: Cells 3, 6, 10 are BOTH E+ and c+ (3+!), whereas Cells 4, 5, 7, 8, 9 are E− c+ (1+–2+). That means TWO antibodies are present!",
    correctAntibodies: ["Anti-E", "Anti-c"],
    candidateChoices: ["Anti-E", "Anti-c", "Anti-K", "Anti-Fya", "Anti-Jka", "Anti-D"],
    explanation:
      "Classic R1R1 (DCe/DCe) dual antibody pairing! Because R1R1 patients lack BOTH E and c, they frequently make Anti-E + Anti-c together (check Cell 1, 2, 11 = all R1R1 and all 0!). Notice two distinct reaction strengths: E+c+ cells (3, 6, 10) react 3+ (4+ Ficin), while E−c+ cells (4, 5, 7, 8, 9) react 1+–2+ (3+ Ficin). On the real Canadian bench, we also run selected E+c− (rare RzR1) and E−c+ (R0r/rr) cells to confirm Rule of Three for EACH antibody!",
    canadaNote:
      "When a patient makes Anti-E (especially in an R1R1 patient), Canadian Blood Bank SOPs ALWAYS watch closely for an underlying/developing Anti-c because c is strongly immunogenic (D > c > E > C > e) and frequently co-occurs with Anti-E!",
    rows: buildRows((a) => {
      if (a.E === "0" && a.c === "0") return { is: "0", c37: "0", ahg: "0", ficin: "0" };
      if (a.E === "+" && a.c === "+") return { is: "0", c37: "1+", ahg: "3+", ficin: "4+" };
      const homoC = a.C === "0";
      return { is: "0", c37: "0", ahg: homoC ? "2+" : "1+", ficin: "3+" };
    }),
  },
];

export function AntibodyPanelTrainer() {
  const [caseIdx, setCaseIdx] = useState(0);
  const [crossed, setCrossed] = useState<Record<string, boolean>>({});
  const [selectedAbs, setSelectedAbs] = useState<string[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const activeCase = PANEL_CASES[caseIdx];

  const switchCase = (idx: number) => {
    setCaseIdx(idx);
    setCrossed({});
    setSelectedAbs([]);
    setShowHint(false);
    setSubmitted(false);
  };

  const toggleCross = (ag: AntigenKey) => {
    setCrossed((prev) => ({ ...prev, [ag]: !prev[ag] }));
  };

  const autoCrossSafeHomozygous = () => {
    // Demonstrate proper homozygous rule-out on 0-reacting AHG rows
    const pairs: Partial<Record<AntigenKey, AntigenKey>> = {
      C: "c", c: "C", E: "e", e: "E", Fya: "Fyb", Fyb: "Fya", Jka: "Jkb", Jkb: "Jka", M: "N", N: "M", S: "s", s: "S",
    };
    const next: Record<string, boolean> = {};
    for (const row of activeCase.rows) {
      if (row.ahg !== "0") continue;
      for (const ag of ANTIGENS) {
        if (row.antigens[ag] !== "+") continue;
        const anti = pairs[ag];
        if (!anti || row.antigens[anti] === "0") {
          next[ag] = true;
        }
      }
    }
    setCrossed(next);
  };

  const toggleAb = (ab: string) => {
    if (submitted) return;
    setSelectedAbs((prev) =>
      prev.includes(ab) ? prev.filter((x) => x !== ab) : [...prev, ab]
    );
  };

  const isCorrect =
    submitted &&
    selectedAbs.length === activeCase.correctAntibodies.length &&
    activeCase.correctAntibodies.every((ab) => selectedAbs.includes(ab));

  return (
    <div className="space-y-5">
      {/* Case Switcher */}
      <div className="flex flex-wrap gap-2">
        {PANEL_CASES.map((c, i) => (
          <button
            key={c.id}
            type="button"
            onClick={() => switchCase(i)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
              caseIdx === i
                ? "bg-rose-800 text-white border-rose-800 shadow-sm"
                : "warm-card text-[#57534E] hover:border-rose-400"
            }`}
          >
            {c.title.split("—")[0].trim()}
          </button>
        ))}
      </div>

      {/* Vignette Card */}
      <div className="warm-card rounded-2xl p-5 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-rose-800">
              Interactive 11-Cell Antigram Detective · Click Antigen Headers to Cross Out Rule-Outs!
            </span>
            <h2 className="font-serif text-xl font-bold text-[#1F2937] dark:text-[#F3F0EA] mt-0.5">
              {activeCase.title}
            </h2>
          </div>
          <ReadAloudButton text={`${activeCase.title}. ${activeCase.vignette}`} compact />
        </div>
        <p className="text-sm text-[#1F2937] dark:text-slate-200 leading-relaxed">
          {activeCase.vignette}
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={autoCrossSafeHomozygous}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-50 text-teal-900 border border-teal-200 text-xs font-bold hover:bg-teal-100"
          >
            <Sparkles className="w-3.5 h-3.5" /> Auto-Cross Homozygous 0-Cell Rule-Outs
          </button>
          <button
            type="button"
            onClick={() => setCrossed({})}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl warm-subtle text-xs font-bold"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Clear Cross-Outs
          </button>
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 text-amber-900 border border-amber-200 text-xs font-bold"
          >
            <Lightbulb className="w-3.5 h-3.5" /> {showHint ? "Hide Detective Hint" : "Show Detective Hint"}
          </button>
          <span className="ml-auto text-xs font-semibold text-[#57534E]">
            Autocontrol: <strong className="text-rose-800">{activeCase.autocontrol}</strong>
          </span>
        </div>

        {showHint && (
          <div className="rounded-xl p-3 bg-amber-50 border border-amber-200 text-xs text-amber-950 leading-relaxed">
            <strong>Detective Clue:</strong> {activeCase.hint}
          </div>
        )}
      </div>

      {/* Interactive 11-Cell Antigram Table */}
      <div className="warm-card rounded-2xl p-3 overflow-x-auto">
        <table className="w-full text-center text-xs border-collapse min-w-[780px]">
          <thead>
            <tr className="border-b-2 border-[#E6DDD0] dark:border-slate-700">
              <th className="py-2 px-1.5 font-bold text-[#57534E]">Cell</th>
              <th className="py-2 px-1.5 font-bold text-[#57534E]">Rh</th>
              {ANTIGENS.map((ag) => {
                const isCrossed = Boolean(crossed[ag]);
                return (
                  <th key={ag} className="p-0.5">
                    <button
                      type="button"
                      onClick={() => toggleCross(ag)}
                      title={`Click to cross out / restore ${ag}`}
                      className={`w-full py-1.5 px-1 rounded-lg font-extrabold transition-all ${
                        isCrossed
                          ? "bg-rose-100/80 text-rose-400 line-through opacity-60"
                          : "bg-[#F3EDE2] dark:bg-slate-800 text-[#1F2937] dark:text-slate-100 hover:bg-teal-100"
                      }`}
                    >
                      {ag}
                    </button>
                  </th>
                );
              })}
              <th className="py-2 px-2 font-bold bg-sky-50 dark:bg-sky-950/30 text-sky-900">IS</th>
              <th className="py-2 px-2 font-bold bg-amber-50 dark:bg-amber-950/30 text-amber-900">37°C</th>
              <th className="py-2 px-2 font-bold bg-rose-50 dark:bg-rose-950/30 text-rose-900">AHG</th>
              <th className="py-2 px-2 font-bold bg-emerald-50 dark:bg-emerald-950/30 text-emerald-900">CC</th>
              <th className="py-2 px-2 font-bold bg-indigo-50 dark:bg-indigo-950/30 text-indigo-900">Ficin</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E6DDD0]/80 dark:divide-slate-800 font-mono">
            {activeCase.rows.map((r) => {
              const isZeroRow = r.ahg === "0";
              return (
                <tr
                  key={r.cell}
                  className={isZeroRow ? "bg-emerald-50/25 dark:bg-emerald-950/10" : "bg-rose-50/35 dark:bg-rose-950/15"}
                >
                  <td className="py-2 font-bold">{r.cell}</td>
                  <td className="py-2 text-[11px] font-sans font-semibold text-[#57534E]">{r.rh}</td>
                  {ANTIGENS.map((ag) => {
                    const isCrossed = Boolean(crossed[ag]);
                    const val = r.antigens[ag];
                    return (
                      <td
                        key={ag}
                        onClick={() => toggleCross(ag)}
                        className={`py-2 cursor-pointer transition-opacity ${
                          isCrossed ? "opacity-25 line-through" : val === "+" ? "font-bold text-[#1F2937] dark:text-white" : "text-[#9CA3AF]"
                        }`}
                      >
                        {val}
                      </td>
                    );
                  })}
                  <td className="py-2 bg-sky-50/40">{r.is}</td>
                  <td className="py-2 bg-amber-50/40">{r.c37}</td>
                  <td className={`py-2 font-extrabold bg-rose-50/50 ${r.ahg !== "0" ? "text-rose-800" : "text-[#57534E]"}`}>
                    {r.ahg}
                  </td>
                  <td className="py-2 text-[11px] bg-emerald-50/40 text-emerald-800">{r.cc}</td>
                  <td className={`py-2 font-extrabold bg-indigo-50/50 ${r.ficin !== "0" ? "text-indigo-800" : "text-[#57534E]"}`}>
                    {r.ficin}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Identification Selector */}
      <div className="warm-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-sm font-bold text-[#1F2937] dark:text-white">
            Select the Identified Antibody (or Antibodies for Dual Panels):
          </div>
          <span className="text-xs text-[#57534E]">
            Remaining uncrossed antigens:{" "}
            <strong className="text-teal-800">
              {ANTIGENS.filter((ag) => !crossed[ag]).join(", ") || "None"}
            </strong>
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {activeCase.candidateChoices.map((ab) => {
            const active = selectedAbs.includes(ab);
            return (
              <button
                key={ab}
                type="button"
                onClick={() => toggleAb(ab)}
                className={`px-4 py-2 rounded-xl text-xs font-bold border-2 transition-all ${
                  active
                    ? "bg-teal-700 text-white border-teal-700 shadow-sm"
                    : "bg-[#FAF7F2] dark:bg-slate-800 border-[#E6DDD0] dark:border-slate-700 hover:border-teal-600"
                }`}
              >
                {ab}
              </button>
            );
          })}
        </div>

        {!submitted ? (
          <button
            type="button"
            disabled={selectedAbs.length === 0}
            onClick={() => setSubmitted(true)}
            className="px-6 py-2.5 rounded-xl bg-rose-800 hover:bg-rose-900 disabled:opacity-40 text-white text-sm font-bold"
          >
            Verify My Panel Identification
          </button>
        ) : (
          <div
            className={`rounded-2xl p-4 border-2 space-y-2.5 ${
              isCorrect
                ? "bg-emerald-50 border-emerald-300 text-emerald-950"
                : "bg-amber-50 border-amber-300 text-amber-950"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-bold text-sm">
                {isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-700" />
                )}
                {isCorrect
                  ? `Exact Match! ${activeCase.correctAntibodies.join(" + ")} Confirmed!`
                  : `Answer: ${activeCase.correctAntibodies.join(" + ")} (You selected: ${selectedAbs.join(", ")})`}
              </div>
              <ReadAloudButton text={`${activeCase.explanation} ${activeCase.canadaNote}`} compact />
            </div>
            <p className="text-xs leading-relaxed">{activeCase.explanation}</p>
            <div className="text-xs font-semibold bg-white/80 rounded-xl p-2.5 border border-emerald-200 text-teal-900">
              2026 Canadian Bench Rule: {activeCase.canadaNote}
            </div>
            <button
              type="button"
              onClick={() => switchCase((caseIdx + 1) % PANEL_CASES.length)}
              className="px-4 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold"
            >
              Next Antibody Panel Case →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

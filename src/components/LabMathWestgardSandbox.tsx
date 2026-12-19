"use client";

import React, { useState } from "react";
import { Calculator, CheckCircle2, LineChart, RotateCcw, XCircle } from "lucide-react";
import { ReadAloudButton } from "./ReadAloudButton";

interface WestgardCase {
  id: string;
  title: string;
  analyte: string;
  pointsSD: number[]; // Last 10 points in SD units (-3.5 to +3.5)
  answer: string;
  options: string[];
  errorType: string;
  action: string;
}

const WESTGARD_CASES: WestgardCase[] = [
  {
    id: "wg-1",
    title: "Run 1 — Single Sharp Spike on Morning Glucose QC",
    analyte: "Serum Glucose Level 1 (Mean 5.0 mmol/L, SD 0.15)",
    pointsSD: [0.3, -0.4, 0.2, 0.5, -0.2, 0.1, -0.3, 0.4, -0.1, 3.3],
    answer: "1-3s Rejection (Random Error)",
    options: ["In Control", "1-2s Warning Only", "1-3s Rejection (Random Error)", "10x Rejection (Systematic Shift)"],
    errorType: "Random Error",
    action: "HOLD patient results! Check sample probe for bubbles/fibrin, prepare fresh QC vial, re-run QC. Do not recalibrate blindly for a single random glitch.",
  },
  {
    id: "wg-2",
    title: "Run 2 — Two Consecutive High Potassium Controls",
    analyte: "Serum K+ Level 2 (Mean 6.0 mmol/L, SD 0.10)",
    pointsSD: [-0.2, 0.4, -0.5, 0.1, 0.3, -0.1, 0.2, -0.3, 2.3, 2.5],
    answer: "2-2s Rejection (Systematic Error)",
    options: ["1-2s Warning Only", "R-4s Rejection (Random Error)", "2-2s Rejection (Systematic Error)", "4-1s Rejection (Trend)"],
    errorType: "Systematic Error",
    action: "HOLD patient results! Inspect new ISE electrode/reagent lot, recalibrate analyzer, re-run QC, and perform patient lookback back to last acceptable QC.",
  },
  {
    id: "wg-3",
    title: "Run 3 — Wild Opposite Swing Within Same Run",
    analyte: "Level 1 vs. Level 2 Creatinine QC (Same Analytical Run)",
    pointsSD: [0.2, -0.1, 0.3, -0.2, 0.4, -0.3, 0.1, 0.0, 2.4, -2.2],
    answer: "R-4s Rejection (Random Error)",
    options: ["R-4s Rejection (Random Error)", "2-2s Rejection (Systematic Error)", "10x Rejection (Systematic Shift)", "In Control"],
    errorType: "Random Error (Range > 4 SD across pair: +2.4 to −2.2 = 4.6 SD!)",
    action: "HOLD patient results! Classic severe precision loss — inspect pipettor seals, reagent mixing, bubbles, or dirty cuvette optical path before re-running.",
  },
  {
    id: "wg-4",
    title: "Run 4 — Ten Consecutive Points Above the Mean",
    analyte: "Serum Albumin Level 1 (Mean 40 g/L, SD 1.0)",
    pointsSD: [0.6, 0.8, 0.5, 0.9, 0.7, 1.1, 0.8, 0.6, 0.9, 1.2],
    answer: "10x Rejection (Systematic Shift)",
    options: ["In Control", "1-3s Rejection (Random Error)", "R-4s Rejection (Random Error)", "10x Rejection (Systematic Shift)"],
    errorType: "Systematic Shift (All 10 points sit on the same + side of the mean!)",
    action: "Even though no single point passed ±2s, 10 consecutive values on one side of the mean signals a real calibration/reagent shift — recalibrate and verify before releasing!",
  },
  {
    id: "wg-5",
    title: "Run 5 — Gradual Downward Reagent Drift",
    analyte: "Serum ALT Reagent Pack (Day 18 On-Board)",
    pointsSD: [0.3, 0.1, -0.2, -0.4, -0.6, -0.9, -1.2, -1.4, -1.6, -1.8],
    answer: "4-1s Rejection (Systematic Trend)",
    options: ["1-2s Warning Only", "4-1s Rejection (Systematic Trend)", "1-3s Rejection (Random Error)", "In Control"],
    errorType: "Systematic Trend (4 consecutive points exceed −1 SD on the same side!)",
    action: "Classic deteriorating enzyme reagent! Replace with a fresh reagent pack, recalibrate, re-verify QC, and check recent patient ALT trends.",
  },
];

interface MathDrill {
  id: string;
  discipline: string;
  title: string;
  prompt: string;
  formulaHint: string;
  answerNum: number;
  tolerance: number;
  unit: string;
  walkthrough: string;
}

const SI_MATH_DRILLS: MathDrill[] = [
  {
    id: "m1",
    discipline: "Chemistry · SI Molarity",
    title: "Preparing a Molar NaCl Solution",
    prompt: "How many grams of NaCl (MW = 58.44 g/mol) are required to make 2.0 L of a 1.5 mol/L solution?",
    formulaHint: "Mass (g) = Molarity (mol/L) × MW (g/mol) × Volume (L)",
    answerNum: 175.32,
    tolerance: 0.3,
    unit: "g",
    walkthrough: "1.5 mol/L × 58.44 g/mol × 2.0 L = 175.32 g of NaCl dissolved and brought to 2.0 L final volume.",
  },
  {
    id: "m2",
    discipline: "Chemistry · Dilutions",
    title: "Out-of-Linearity Serum Dilution Factor",
    prompt: "You mix 1.0 mL of high-glucose serum with 4.0 mL of saline. The diluted sample reads 12.4 mmol/L. What is the true patient glucose (mmol/L)?",
    formulaHint: "DF = Total Volume (1 + 4 = 5 mL) ÷ Sample Volume (1 mL) = 5. Multiply reading × DF!",
    answerNum: 62.0,
    tolerance: 0.2,
    unit: "mmol/L",
    walkthrough: "1 mL serum + 4 mL saline = 5 mL total (a 1:5 dilution, NOT 1:4!). Multiply 12.4 × 5 = 62.0 mmol/L (critical hyperglycemia — call immediately!).",
  },
  {
    id: "m3",
    discipline: "Chemistry · SI Osmolal Gap",
    title: "Toxic Alcohol Osmolal Gap (Canadian SI)",
    prompt: "Measured serum osmolality = 322 mmol/kg. Na⁺ = 140 mmol/L, Glucose = 6.0 mmol/L, Urea = 5.0 mmol/L. Calculate the Osmolal Gap (mmol/kg).",
    formulaHint: "Canadian SI Calc Osm = 2(Na) + Glucose + Urea (no division factors!). Gap = Measured − Calculated.",
    answerNum: 31,
    tolerance: 0.5,
    unit: "mmol/kg",
    walkthrough: "Calculated Osm = 2(140) + 6.0 + 5.0 = 291 mmol/kg. Osmolal Gap = 322 − 291 = 31 mmol/kg (>10 mmol/kg screams toxic alcohol such as methanol or ethylene glycol!).",
  },
  {
    id: "m4",
    discipline: "Chemistry · Friedewald SI",
    title: "Canadian SI LDL Cholesterol Calculation",
    prompt: "Total Cholesterol = 6.2 mmol/L, HDL = 1.2 mmol/L, Triglycerides = 2.2 mmol/L. Calculate LDL-C (mmol/L).",
    formulaHint: "Canadian SI Friedewald: LDL = TC − HDL − (TG ÷ 2.2) [valid when TG < 4.5 mmol/L]",
    answerNum: 4.0,
    tolerance: 0.05,
    unit: "mmol/L",
    walkthrough: "LDL = 6.2 − 1.2 − (2.2 ÷ 2.2) = 5.0 − 1.0 = 4.0 mmol/L. Remember Canada divides TG by 2.2 (NOT the US ÷ 5!).",
  },
  {
    id: "m5",
    discipline: "Hematology · nRBC Correction",
    title: "Correcting Automated WBC for Nucleated RBCs",
    prompt: "Automated WBC = 24.0 ×10⁹/L. On the smear differential you count 20 nucleated RBCs per 100 WBCs. What is the Corrected WBC (×10⁹/L)?",
    formulaHint: "Corrected WBC = Uncorrected WBC × 100 ÷ (100 + nRBCs)",
    answerNum: 20.0,
    tolerance: 0.1,
    unit: "×10⁹/L",
    walkthrough: "24.0 × 100 ÷ (100 + 20) = 2400 ÷ 120 = 20.0 ×10⁹/L.",
  },
  {
    id: "m6",
    discipline: "Hematology · Reticulocyte RPI",
    title: "Reticulocyte Production Index (RPI)",
    prompt: "Patient Retic = 9.0%, Hct = 0.25 L/L (Maturation Factor = 2.0 at Hct 0.25). Calculate the RPI.",
    formulaHint: "Corrected Retic = Retic% × (Patient Hct ÷ 0.45). RPI = Corrected Retic ÷ Maturation Factor.",
    answerNum: 2.5,
    tolerance: 0.1,
    unit: "RPI",
    walkthrough: "Corrected Retic = 9.0 × (0.25 ÷ 0.45) = 5.0%. RPI = 5.0 ÷ 2.0 = 2.5 (≥ 2.0–3.0 indicates an adequate bone marrow response to anemia/hemolysis!).",
  },
  {
    id: "m7",
    discipline: "Transfusion · Canadian RhIG Math",
    title: "Kleihauer-Betke 300 µg RhIG Vial Calculation",
    prompt: "A postpartum RhD-negative mother delivers an RhD-positive baby. Kleihauer-Betke shows 1.2% fetal cells. How many standard 300 µg vials of RhIG are required?",
    formulaHint: "1) mL fetal WB = % × 50. 2) Divide by 30 mL/vial. 3) Decimal <0.5 round DOWN + 1; ≥0.5 round UP + 1!",
    answerNum: 3,
    tolerance: 0,
    unit: "vials",
    walkthrough: "1.2 × 50 = 60 mL fetal whole blood. 60 ÷ 30 = 2.0 exact vials. Add +1 mandatory safety margin vial → 3 vials of 300 µg (1500 IU) RhIG within 72 hours!",
  },
  {
    id: "m8",
    discipline: "Microbiology · Canadian SI Urine Count",
    title: "Calibrated 0.001 mL Urine Loop Colony Count",
    prompt: "A midstream urine plated with a 0.001 mL calibrated loop grows 85 colonies of pure E. coli. Report in Canadian SI units (×10⁶ CFU/L).",
    formulaHint: "0.001 mL loop: 1 colony = 1 ×10⁶ CFU/L! (Whereas 0.01 mL loop: 1 colony = 0.1 ×10⁶ CFU/L).",
    answerNum: 85,
    tolerance: 0.1,
    unit: "×10⁶ CFU/L",
    walkthrough: "With a 0.001 mL (1 µL) loop, 85 colonies × 1,000 = 85,000 CFU/mL = 85 ×10⁶ CFU/L (significant bacteriuria is typically ≥ 100 ×10⁶ CFU/L or ≥ 10–100 ×10⁶ depending on site/symptoms).",
  },
];

export function LabMathWestgardSandbox() {
  const [subTab, setSubTab] = useState<"westgard" | "math">("westgard");
  const [wgIdx, setWgIdx] = useState(0);
  const [wgPicked, setWgPicked] = useState<string | null>(null);
  const [mathAnswers, setMathAnswers] = useState<Record<string, string>>({});
  const [mathChecked, setMathChecked] = useState<Record<string, boolean>>({});
  const [showMathHint, setShowMathHint] = useState<Record<string, boolean>>({});

  const wg = WESTGARD_CASES[wgIdx];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSubTab("westgard")}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border ${
            subTab === "westgard" ? "bg-teal-700 text-white border-teal-700" : "warm-card text-[#57534E]"
          }`}
        >
          <LineChart className="w-4 h-4" /> Interactive Westgard Levey-Jennings Spotter (5 Runs)
        </button>
        <button
          type="button"
          onClick={() => setSubTab("math")}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border ${
            subTab === "math" ? "bg-teal-700 text-white border-teal-700" : "warm-card text-[#57534E]"
          }`}
        >
          <Calculator className="w-4 h-4" /> Canadian SI Bench Math Sandbox (8 Drills)
        </button>
      </div>

      {subTab === "westgard" ? (
        <div className="warm-card rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-teal-800">
                QC Run {wgIdx + 1} of {WESTGARD_CASES.length} · {wg.analyte}
              </div>
              <h2 className="font-serif text-xl font-bold text-[#1F2937] dark:text-white mt-0.5">
                {wg.title}
              </h2>
            </div>
            <div className="flex gap-1.5">
              {WESTGARD_CASES.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setWgIdx(i);
                    setWgPicked(null);
                  }}
                  className={`w-8 h-8 rounded-lg text-xs font-bold border ${
                    wgIdx === i ? "bg-teal-700 text-white border-teal-700" : "warm-subtle"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Live Plotted SVG Levey-Jennings Chart */}
          <svg viewBox="0 0 640 200" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
            {[
              { sd: 3, y: 24, col: "#DC2626", lbl: "+3s" },
              { sd: 2, y: 50, col: "#D97706", lbl: "+2s" },
              { sd: 1, y: 76, col: "#94A3B8", lbl: "+1s" },
              { sd: 0, y: 102, col: "#0F766E", lbl: "Mean" },
              { sd: -1, y: 128, col: "#94A3B8", lbl: "−1s" },
              { sd: -2, y: 154, col: "#D97706", lbl: "−2s" },
              { sd: -3, y: 180, col: "#DC2626", lbl: "−3s" },
            ].map((row) => (
              <g key={row.lbl}>
                <line
                  x1="54"
                  y1={row.y}
                  x2="615"
                  y2={row.y}
                  stroke={row.col}
                  strokeWidth={row.sd === 0 ? 2 : 1}
                  strokeDasharray={row.sd === 0 ? undefined : "4 3"}
                />
                <text x="12" y={row.y + 4} fontSize="10" fontWeight="700" fill={row.col}>
                  {row.lbl}
                </text>
              </g>
            ))}

            <polyline
              fill="none"
              stroke="#334155"
              strokeWidth="2.4"
              points={wg.pointsSD
                .map((sd, i) => `${82 + i * 56},${Math.max(12, Math.min(190, 102 - sd * 26))}`)
                .join(" ")}
            />
            {wg.pointsSD.map((sd, i) => {
              const cx = 82 + i * 56;
              const cy = Math.max(16, Math.min(186, 102 - sd * 26));
              const hot = Math.abs(sd) >= 2;
              const labelY = sd < 0 && sd > -2.5 ? cy + 15 : sd >= 2.7 ? cy + 15 : cy - 9;
              return (
                <g key={i}>
                  <circle cx={cx} cy={cy} r="5.5" fill={hot ? "#DC2626" : "#0F766E"} stroke="#FFFDF9" strokeWidth="1.5" />
                  <text x={cx} y={labelY} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#57534E">
                    {sd > 0 ? `+${sd}` : sd}s
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="grid sm:grid-cols-2 gap-2.5">
            {wg.options.map((opt) => {
              const chosen = wgPicked === opt;
              const ok = opt === wg.answer;
              let cls = "border-[#E6DDD0] bg-[#FFFDF9] dark:bg-slate-800 hover:border-teal-600";
              if (wgPicked) {
                if (ok) cls = "border-emerald-500 bg-emerald-50 text-emerald-950";
                else if (chosen) cls = "border-rose-500 bg-rose-50 text-rose-950";
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={Boolean(wgPicked)}
                  onClick={() => setWgPicked(opt)}
                  className={`text-left p-3.5 rounded-xl border-2 text-xs font-bold transition-all ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {wgPicked && (
            <div className="rounded-xl p-4 bg-amber-50 border border-amber-200 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-amber-950">
                  {wgPicked === wg.answer ? "✓ Spot On! " : `Correct Rule: ${wg.answer} · `}
                  {wg.errorType}
                </span>
                <ReadAloudButton text={`${wg.answer}. ${wg.errorType}. ${wg.action}`} compact />
              </div>
              <p className="text-[#1F2937] leading-relaxed">
                <strong>Mandatory Canadian Bench Action:</strong> {wg.action}
              </p>
              <button
                type="button"
                onClick={() => {
                  setWgIdx((i) => (i + 1) % WESTGARD_CASES.length);
                  setWgPicked(null);
                }}
                className="px-3.5 py-1.5 rounded-lg bg-teal-700 text-white font-bold"
              >
                Next QC Run →
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {SI_MATH_DRILLS.map((d) => {
            const raw = mathAnswers[d.id] || "";
            const checked = mathChecked[d.id];
            const parsed = Number(raw);
            const right = checked && Number.isFinite(parsed) && Math.abs(parsed - d.answerNum) <= d.tolerance;
            return (
              <div key={d.id} className="warm-card rounded-2xl p-5 space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-teal-800">
                      {d.discipline}
                    </span>
                    <ReadAloudButton text={`${d.title}. ${d.prompt}`} compact />
                  </div>
                  <h3 className="font-serif text-base font-bold">{d.title}</h3>
                  <p className="text-xs text-[#1F2937] dark:text-slate-200 leading-relaxed">{d.prompt}</p>
                </div>

                <div className="space-y-2.5 pt-2">
                  {showMathHint[d.id] && (
                    <div className="text-[11px] p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-950 font-medium">
                      Formula: {d.formulaHint}
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      step="any"
                      value={raw}
                      onChange={(e) => setMathAnswers((prev) => ({ ...prev, [d.id]: e.target.value }))}
                      placeholder="Enter number..."
                      className="flex-1 px-3 py-2 rounded-xl border border-[#E6DDD0] bg-[#FAF7F2] dark:bg-slate-900 text-sm font-mono font-bold"
                    />
                    <span className="text-xs font-bold text-[#57534E] shrink-0">{d.unit}</span>
                    <button
                      type="button"
                      onClick={() => setMathChecked((prev) => ({ ...prev, [d.id]: true }))}
                      className="px-3.5 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold"
                    >
                      Check
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setShowMathHint((prev) => ({ ...prev, [d.id]: !prev[d.id] }))}
                      className="text-[11px] font-bold text-amber-800 hover:underline"
                    >
                      {showMathHint[d.id] ? "Hide Formula" : "Show Formula Hint"}
                    </button>
                    {checked && (
                      <button
                        type="button"
                        onClick={() => {
                          setMathAnswers((p) => ({ ...p, [d.id]: "" }));
                          setMathChecked((p) => ({ ...p, [d.id]: false }));
                        }}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#57534E]"
                      >
                        <RotateCcw className="w-3 h-3" /> Reset
                      </button>
                    )}
                  </div>

                  {checked && (
                    <div
                      className={`rounded-xl p-3 text-xs border ${
                        right
                          ? "bg-emerald-50 border-emerald-200 text-emerald-950"
                          : "bg-rose-50 border-rose-200 text-rose-950"
                      }`}
                    >
                      <div className="font-bold flex items-center gap-1.5 mb-1">
                        {right ? <CheckCircle2 className="w-4 h-4 text-emerald-700" /> : <XCircle className="w-4 h-4 text-rose-700" />}
                        {right ? "Correct!" : `Exact Answer: ${d.answerNum} ${d.unit}`}
                      </div>
                      <p className="leading-relaxed">{d.walkthrough}</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

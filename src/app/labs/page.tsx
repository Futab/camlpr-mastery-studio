"use client";

import React, { useState } from "react";
import { Calculator, Droplets, FlaskConical } from "lucide-react";
import { AntibodyPanelTrainer } from "@/components/AntibodyPanelTrainer";
import { LabMathWestgardSandbox } from "@/components/LabMathWestgardSandbox";

export default function BenchLabsPage() {
  const [lab, setLab] = useState<"panel" | "westgard-math">("panel");

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-200 mb-1.5">
            <FlaskConical className="w-3.5 h-3.5" /> Hands-On Canadian Bench Practice
          </span>
          <h1 className="font-serif text-3xl font-bold text-[#1F2937] dark:text-[#F3F0EA]">
            Interactive Bench Labs
          </h1>
          <p className="text-sm text-[#57534E] dark:text-slate-300 mt-1">
            Practice the highest-value visual skills for CAMLPR: clickable 11-cell antibody panel rule-outs, live Levey-Jennings Westgard QC spotting, and Canadian SI lab math.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setLab("panel")}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border transition-colors ${
              lab === "panel"
                ? "bg-rose-800 text-white border-rose-800 shadow-sm"
                : "warm-card text-[#57534E]"
            }`}
          >
            <Droplets className="w-4 h-4" /> 11-Cell Antibody Panel Trainer
          </button>
          <button
            type="button"
            onClick={() => setLab("westgard-math")}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border transition-colors ${
              lab === "westgard-math"
                ? "bg-teal-700 text-white border-teal-700 shadow-sm"
                : "warm-card text-[#57534E]"
            }`}
          >
            <Calculator className="w-4 h-4" /> Westgard QC &amp; SI Lab Math
          </button>
        </div>
      </div>

      {lab === "panel" ? <AntibodyPanelTrainer /> : <LabMathWestgardSandbox />}
    </div>
  );
}

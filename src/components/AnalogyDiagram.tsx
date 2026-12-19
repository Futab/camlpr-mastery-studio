"use client";

import React from "react";
import { Sparkles, ShieldAlert, BookOpen } from "lucide-react";
import type { AnalogyCard } from "@/types/portal";
import { ReadAloudButton } from "./ReadAloudButton";

export function AnalogySvg({ type }: { type: AnalogyCard["svgType"] }) {
  switch (type) {
    case "order-of-draw":
      return (
        <svg viewBox="0 0 640 210" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="26" fontSize="13" fontWeight="700" fill="#0F766E">
            Kitchen Spice-Jar Analogy — Never Dip the Spoon in Purple EDTA Before Chemistry!
          </text>
          {[
            { x: 20, color: "#D97706", cap: "#F59E0B", num: "1", name: "Blood Culture", sub: "Sterile first" },
            { x: 120, color: "#0284C7", cap: "#38BDF8", num: "2", name: "Lt. Blue", sub: "Na Citrate (9:1)" },
            { x: 220, color: "#DC2626", cap: "#F87171", num: "3", name: "Red / SST", sub: "Serum / Clot" },
            { x: 320, color: "#15803D", cap: "#4ADE80", num: "4", name: "Green", sub: "Heparin" },
            { x: 420, color: "#7C3AED", cap: "#A78BFA", num: "5", name: "Lavender", sub: "K₂EDTA (↑K ↓Ca)" },
            { x: 520, color: "#4B5563", cap: "#9CA3AF", num: "6", name: "Grey", sub: "NaF / K-Ox" },
          ].map((t, i) => (
            <g key={t.num}>
              <rect x={t.x + 18} y="48" width="44" height="16" rx="4" fill={t.cap} />
              <rect x={t.x + 22} y="64" width="36" height="72" rx="12" fill="#FFFDF9" stroke={t.color} strokeWidth="2.5" />
              <rect x={t.x + 25} y="102" width="30" height="30" rx="8" fill={t.color} fillOpacity="0.22" />
              <text x={t.x + 40} y="88" textAnchor="middle" fontSize="14" fontWeight="800" fill={t.color}>
                {t.num}
              </text>
              <text x={t.x + 40} y="156" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F2937">
                {t.name}
              </text>
              <text x={t.x + 40} y="171" textAnchor="middle" fontSize="9.5" fill="#57534E">
                {t.sub}
              </text>
              {i < 5 && (
                <path d={`M ${t.x + 74} 95 L ${t.x + 92} 95`} stroke="#B45309" strokeWidth="2" markerEnd="url(#arr)" />
              )}
            </g>
          ))}
          <rect x="20" y="182" width="600" height="22" rx="6" fill="#FEF3C7" />
          <text x="320" y="197" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#92400E">
            Exam Trap: Lavender BEFORE Green/Red → False ↑ K⁺ (&gt;7 mmol/L) + False ↓ Ca²⁺ (&lt;1.0 mmol/L) + ↓ ALP/Mg²⁺
          </text>
          <defs>
            <marker id="arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#B45309" />
            </marker>
          </defs>
        </svg>
      );

    case "whmis-safety":
      return (
        <svg viewBox="0 0 640 205" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="24" fontSize="13" fontWeight="700" fill="#0F766E">
            Airport Security Signs — WHMIS 2015 / GHS Red-Diamond Pictograms (Replaces Old A–F Letters!)
          </text>
          {[
            { x: 24, label: "Flame", desc: "Flammables / Ethanol", sym: "🔥" },
            { x: 146, label: "Corrosion", desc: "Strong Acids / Bases", sym: "⚗️" },
            { x: 268, label: "Skull", desc: "Acute Toxicity", sym: "☠️" },
            { x: 390, label: "Health", desc: "Carcinogens / Formalin", sym: "⚠️" },
            { x: 512, label: "Biohazard", desc: "Canada-Only WHMIS", sym: "☣️" },
          ].map((item) => (
            <g key={item.label}>
              <polygon
                points={`${item.x + 50},42 ${item.x + 92},84 ${item.x + 50},126 ${item.x + 8},84`}
                fill="#FFFDF9"
                stroke="#DC2626"
                strokeWidth="3.5"
              />
              <text x={item.x + 50} y="92" textAnchor="middle" fontSize="24">
                {item.sym}
              </text>
              <text x={item.x + 50} y="144" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1F2937">
                {item.label}
              </text>
              <text x={item.x + 50} y="159" textAnchor="middle" fontSize="9.5" fill="#57534E">
                {item.desc}
              </text>
            </g>
          ))}
          <rect x="20" y="172" width="600" height="24" rx="6" fill="#DCFCE7" />
          <text x="320" y="188" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#166534">
            2026 Canada Rule: SDS has 16 standardized sections · Flush eyes ≥ 15 min · NEVER add water to acid (A→W)
          </text>
        </svg>
      );

    case "hematopoiesis-factory":
      return (
        <svg viewBox="0 0 640 215" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="24" fontSize="13" fontWeight="700" fill="#B45309">
            Bone Marrow Factory Assembly Line — One Master Blueprint (HSC) → Two Wing Divisions
          </text>
          <rect x="215" y="38" width="210" height="36" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <text x="320" y="61" textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400E">
            Hematopoietic Stem Cell (CD34+)
          </text>
          <path d="M 270 74 L 170 100" stroke="#B45309" strokeWidth="2" />
          <path d="M 370 74 L 470 100" stroke="#4338CA" strokeWidth="2" />
          <rect x="30" y="100" width="275" height="98" rx="12" fill="#FFFDF9" stroke="#D97706" strokeWidth="2" />
          <text x="167" y="120" textAnchor="middle" fontSize="12" fontWeight="700" fill="#B45309">
            MYELOID WING (Cargo &amp; First Responders)
          </text>
          <text x="45" y="142" fontSize="11" fill="#1F2937">• RBCs (Oxygen Delivery Trucks · 120d)</text>
          <text x="45" y="160" fontSize="11" fill="#1F2937">• Platelets (Megakaryocyte Patch Crew · 7–10d)</text>
          <text x="45" y="178" fontSize="11" fill="#1F2937">• Granulocytes (Neut/Eos/Baso) &amp; Monocytes</text>

          <rect x="335" y="100" width="275" height="98" rx="12" fill="#FFFDF9" stroke="#4338CA" strokeWidth="2" />
          <text x="472" y="120" textAnchor="middle" fontSize="12" fontWeight="700" fill="#4338CA">
            LYMPHOID WING (Special Intelligence)
          </text>
          <text x="350" y="142" fontSize="11" fill="#1F2937">• B Cells → Plasma Cells (Antibody Printers)</text>
          <text x="350" y="160" fontSize="11" fill="#1F2937">• T Cells (Thymus-trained Security Leads)</text>
          <text x="350" y="178" fontSize="11" fill="#1F2937">• NK Cells (Rapid Virus/Tumor Patrol)</text>
        </svg>
      );

    case "cbc-artifacts":
      return (
        <svg viewBox="0 0 640 205" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="24" fontSize="13" fontWeight="700" fill="#B45309">
            Airport Scanner Glitches — Classic CBC Artifacts &amp; Instant Canadian Bench Fixes
          </text>
          {[
            { x: 20, title: "Cold Agglutinins", bug: "↑↑ MCHC (>365 g/L)\n↓↓ RBC · ↑ MCV", fix: "Warm tube 37°C\nfor 15–30 min" },
            { x: 225, title: "EDTA Clumping", bug: "False ↓↓ Platelets\n(Pseudo-thrombocytopenia)", fix: "Check smear edges +\nRedraw in Na Citrate" },
            { x: 430, title: "Lipemia / ↑ WBC", bug: "False ↑ Hemoglobin\n& False ↑ MCHC", fix: "Saline replacement\n(plasma blanking)" },
          ].map((c) => (
            <g key={c.title}>
              <rect x={c.x} y="40" width="190" height="150" rx="12" fill="#FFFDF9" stroke="#D97706" strokeWidth="1.8" />
              <rect x={c.x} y="40" width="190" height="30" rx="12" fill="#FEF3C7" />
              <text x={c.x + 95} y="60" textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400E">
                {c.title}
              </text>
              <text x={c.x + 12} y="90" fontSize="10.5" fontWeight="700" fill="#9F1239">
                Scanner Glitch:
              </text>
              {c.bug.split("\n").map((line, idx) => (
                <text key={idx} x={c.x + 12} y={107 + idx * 14} fontSize="10.5" fill="#1F2937">
                  {line}
                </text>
              ))}
              <text x={c.x + 12} y="146" fontSize="10.5" fontWeight="700" fill="#0F766E">
                Bench Fix:
              </text>
              {c.fix.split("\n").map((line, idx) => (
                <text key={idx} x={c.x + 12} y={163 + idx * 14} fontSize="10.5" fill="#1F2937">
                  {line}
                </text>
              ))}
            </g>
          ))}
        </svg>
      );

    case "bsc-airflow":
      return (
        <svg viewBox="0 0 640 215" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="24" fontSize="13" fontWeight="700" fill="#4338CA">
            Class II Type A2 Biosafety Cabinet — Invisible Air Curtain Protecting You, Sample &amp; Environment
          </text>
          <rect x="60" y="40" width="330" height="155" rx="12" fill="#FFFDF9" stroke="#4338CA" strokeWidth="2.5" />
          <rect x="95" y="48" width="260" height="22" rx="4" fill="#E0E7FF" stroke="#4338CA" />
          <text x="225" y="63" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#312E81">
            HEPA Filter (99.97% of 0.3 µm particles)
          </text>
          <path d="M 150 72 L 150 142" stroke="#0F766E" strokeWidth="2.5" strokeDasharray="5 3" />
          <path d="M 225 72 L 225 142" stroke="#0F766E" strokeWidth="2.5" strokeDasharray="5 3" />
          <path d="M 300 72 L 300 142" stroke="#0F766E" strokeWidth="2.5" strokeDasharray="5 3" />
          <text x="225" y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F766E">
            Sterile Downflow Laminar Air (Protects Culture)
          </text>
          <rect x="76" y="152" width="298" height="18" rx="4" fill="#F3EDE2" stroke="#94A3B8" />
          <text x="225" y="165" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1F2937">
            Front &amp; Rear Grilles — NEVER Block With Arms or Paper!
          </text>
          <rect x="412" y="42" width="208" height="150" rx="12" fill="#EEF2FF" stroke="#C7D2FE" />
          <text x="426" y="64" fontSize="11.5" fontWeight="700" fill="#312E81">
            Type A2 Golden Rules:
          </text>
          <text x="426" y="86" fontSize="10.5" fill="#1F2937">• 70% air recirculated (HEPA)</text>
          <text x="426" y="104" fontSize="10.5" fill="#1F2937">• 30% exhausted via HEPA</text>
          <text x="426" y="122" fontSize="10.5" fill="#1F2937">• Protects Personnel, Product,</text>
          <text x="434" y="136" fontSize="10.5" fill="#1F2937">and Environment</text>
          <text x="426" y="158" fontSize="10.5" fontWeight="700" fill="#9F1239">
            • NO Bunsen burners inside!
          </text>
          <text x="426" y="176" fontSize="10.5" fontWeight="700" fill="#9F1239">
            • NO volatile toxic chemicals
          </text>
        </svg>
      );

    case "biosafety-levels":
      return (
        <svg viewBox="0 0 640 205" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="24" fontSize="13" fontWeight="700" fill="#4338CA">
            Airport Security Clearance — PHAC Canadian Biosafety Standard (3rd Ed.) Risk Groups &amp; TDG
          </text>
          {[
            { x: 20, lvl: "RG1 / CL1", bg: "#DCFCE7", col: "#166534", ex: "E. coli K-12, B. subtilis", rule: "Open bench · Standard SOP" },
            { x: 172, lvl: "RG2 / CL2", bg: "#FEF3C7", col: "#92400E", ex: "S. aureus, Salmonella, HIV*", rule: "Hospital Micro Lab · BSC for aerosols" },
            { x: 324, lvl: "RG3 / CL3", bg: "#FFE4E6", col: "#9F1239", ex: "M. TB, Brucella, Francisella, B. anthracis", rule: "Neg. pressure · Sealed BSC · N95/PAPRs" },
            { x: 476, lvl: "TDG Shipping", bg: "#E0E7FF", col: "#312E81", ex: "Cat A: UN 2814 (Human)\nCat B: UN 3373", rule: "Triple packaging · Absorbent + Rigid" },
          ].map((b) => (
            <g key={b.lvl}>
              <rect x={b.x} y="40" width="144" height="150" rx="10" fill="#FFFDF9" stroke={b.col} strokeWidth="1.8" />
              <rect x={b.x} y="40" width="144" height="28" rx="10" fill={b.bg} />
              <text x={b.x + 72} y="59" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={b.col}>
                {b.lvl}
              </text>
              <text x={b.x + 10} y="88" fontSize="10" fontWeight="700" fill="#1F2937">
                Examples:
              </text>
              {b.ex.split("\n").map((l, i) => (
                <text key={i} x={b.x + 10} y={104 + i * 13} fontSize="9.5" fill="#57534E">
                  {l.slice(0, 26)}
                </text>
              ))}
              <text x={b.x + 10} y="142" fontSize="10" fontWeight="700" fill={b.col}>
                Key Rule:
              </text>
              <text x={b.x + 10} y="158" fontSize="9.5" fill="#1F2937">
                {b.rule.slice(0, 26)}
              </text>
              <text x={b.x + 10} y="172" fontSize="9.5" fill="#1F2937">
                {b.rule.slice(26, 54)}
              </text>
            </g>
          ))}
        </svg>
      );

    case "igg-igm-bridge":
      return (
        <svg viewBox="0 0 640 210" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="24" fontSize="13" fontWeight="700" fill="#9F1239">
            Bridge-Builder Analogy — Why IgM Clumps Directly While IgG Needs an AHG Bridge!
          </text>
          {/* Left: IgM */}
          <rect x="20" y="40" width="288" height="154" rx="12" fill="#FFFDF9" stroke="#0F766E" strokeWidth="2" />
          <text x="164" y="60" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F766E">
            IgM = Giant 5-Star Bridge (Pentamer · 30 nm)
          </text>
          <circle cx="90" cy="112" r="24" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.5" />
          <text x="90" y="116" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991B1B">RBC −</text>
          <circle cx="238" cy="112" r="24" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.5" />
          <text x="238" y="116" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991B1B">RBC −</text>
          <path d="M 114 112 L 214 112" stroke="#0F766E" strokeWidth="4" />
          <circle cx="164" cy="112" r="14" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2" />
          <text x="164" y="116" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0F766E">IgM</text>
          <text x="164" y="160" textAnchor="middle" fontSize="10.5" fill="#1F2937">
            Spans Zeta Potential easily at Room Temp (IS)
          </text>
          <text x="164" y="177" textAnchor="middle" fontSize="10" fill="#57534E">
            ABO, Lewis, P1, I, M, N · Does NOT cross placenta
          </text>

          {/* Right: IgG */}
          <rect x="332" y="40" width="288" height="154" rx="12" fill="#FFFDF9" stroke="#9F1239" strokeWidth="2" />
          <text x="476" y="60" textAnchor="middle" fontSize="12" fontWeight="700" fill="#9F1239">
            IgG = Short Arms (Monomer · 14 nm) → Needs AHG!
          </text>
          <circle cx="395" cy="112" r="24" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.5" />
          <text x="395" y="116" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991B1B">RBC −</text>
          <circle cx="557" cy="112" r="24" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.5" />
          <text x="557" y="116" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991B1B">RBC −</text>
          <path d="M 419 112 L 452 112" stroke="#9F1239" strokeWidth="3.5" />
          <path d="M 500 112 L 533 112" stroke="#9F1239" strokeWidth="3.5" />
          <rect x="452" y="99" width="48" height="26" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <text x="476" y="116" textAnchor="middle" fontSize="10" fontWeight="800" fill="#92400E">AHG</text>
          <text x="476" y="160" textAnchor="middle" fontSize="10.5" fill="#1F2937">
            Reacts at 37°C + AHG (Clinically Significant!)
          </text>
          <text x="476" y="177" textAnchor="middle" fontSize="10" fill="#57534E">
            Rh, Kell, Duffy, Kidd, S, s · CROSSES placenta (HDFN)
          </text>
        </svg>
      );

    case "ahg-coombs":
      return (
        <svg viewBox="0 0 640 205" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="24" fontSize="13" fontWeight="700" fill="#9F1239">
            DAT vs. IAT — &ldquo;Already Coated Inside the Body&rdquo; vs. &ldquo;Free-Floating in Serum&rdquo;
          </text>
          <rect x="20" y="42" width="290" height="148" rx="12" fill="#FFFDF9" stroke="#9F1239" strokeWidth="2" />
          <text x="165" y="64" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#9F1239">
            DAT (Direct Antiglobulin Test)
          </text>
          <text x="36" y="88" fontSize="11" fill="#1F2937">• Tests: Patient RBCs directly (IN VIVO)</text>
          <text x="36" y="108" fontSize="11" fill="#1F2937">• Steps: Wash 3–4× → Add AHG → Spin</text>
          <text x="36" y="128" fontSize="11" fill="#1F2937">• Uses: HDFN, Transfusion Rxn, AIHA, Drug</text>
          <rect x="34" y="144" width="262" height="32" rx="8" fill="#FDECEF" />
          <text x="165" y="164" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#9F1239">
            Remember: D = Direct = Done inside body!
          </text>

          <rect x="330" y="42" width="290" height="148" rx="12" fill="#FFFDF9" stroke="#0F766E" strokeWidth="2" />
          <text x="475" y="64" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0F766E">
            IAT (Indirect Antiglobulin Test)
          </text>
          <text x="346" y="88" fontSize="11" fill="#1F2937">• Tests: Patient Serum/Plasma (IN VITRO)</text>
          <text x="346" y="108" fontSize="11" fill="#1F2937">• Steps: Incubate 37°C → Wash → Add AHG</text>
          <text x="346" y="128" fontSize="11" fill="#1F2937">• Uses: Ab Screen, Ab ID, Crossmatch, Weak D</text>
          <rect x="344" y="144" width="262" height="32" rx="8" fill="#E6F4F1" />
          <text x="475" y="164" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0F766E">
            Negative tube AHG? MUST add IgG Check Cells!
          </text>
        </svg>
      );

    default:
      return null;
  }
}

export function AnalogyCardView({ card, highlighted = false }: { card: AnalogyCard; highlighted?: boolean }) {
  const speechBody = `${card.title}. Everyday analogy: ${card.metaphorTitle}. ${card.everydayParallel}. In the Canadian medical lab: ${card.labReality}. Key takeaways: ${card.keyTakeaways.join(". ")}. ${
    card.canadaUpdate2026 ? `2026 Canada Update: ${card.canadaUpdate2026.modernRule}` : ""
  }`;

  return (
    <div
      className={`warm-card rounded-2xl p-5 space-y-4 transition-all ${
        highlighted ? "ring-2 ring-teal-700 shadow-md" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            Everyday Analogy · {card.metaphorTitle}
          </div>
          <h3 className="font-serif text-lg font-bold text-[#1F2937] dark:text-[#F3F0EA]">{card.title}</h3>
        </div>
        <ReadAloudButton text={speechBody} compact />
      </div>

      <AnalogySvg type={card.svgType} />

      <div className="grid md:grid-cols-2 gap-3 text-sm">
        <div className="rounded-xl p-3.5 bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-900">
          <div className="text-xs font-bold uppercase tracking-wide text-amber-900 dark:text-amber-300 mb-1">
            Picture This (Everyday World)
          </div>
          <p className="text-[#1F2937] dark:text-slate-200 leading-relaxed">{card.everydayParallel}</p>
        </div>
        <div className="rounded-xl p-3.5 bg-teal-50/70 dark:bg-teal-950/25 border border-teal-200/80 dark:border-teal-900">
          <div className="text-xs font-bold uppercase tracking-wide text-teal-900 dark:text-teal-300 mb-1">
            On the Canadian Lab Bench
          </div>
          <p className="text-[#1F2937] dark:text-slate-200 leading-relaxed">{card.labReality}</p>
        </div>
      </div>

      <ul className="space-y-1.5 text-sm text-[#1F2937] dark:text-slate-200">
        {card.keyTakeaways.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-teal-700 shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {card.canadaUpdate2026 && (
        <div className="rounded-xl p-3.5 bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300">
            <ShieldAlert className="w-4 h-4" />
            2026 Canada Update · {card.canadaUpdate2026.title}
          </div>
          <p className="text-xs text-[#57534E] dark:text-slate-300">
            <span className="font-semibold">Older Book / Recall:</span> {card.canadaUpdate2026.legacyNote}
          </p>
          <p className="text-sm font-medium text-[#1F2937] dark:text-slate-100">
            <span className="font-bold text-rose-800 dark:text-rose-300">2026 Exam Answer:</span>{" "}
            {card.canadaUpdate2026.modernRule}
          </p>
        </div>
      )}

      <div className="flex items-center gap-1.5 text-xs text-[#57534E] dark:text-slate-400 pt-1 border-t border-[#E6DDD0] dark:border-slate-800">
        <BookOpen className="w-3.5 h-3.5" />
        <span>Source: {card.sourceCitation}</span>
      </div>
    </div>
  );
}

"use client";

import React from "react";
import { Bookmark, Sparkles, ShieldAlert, BookOpen } from "lucide-react";
import type { AnalogyCard } from "@/types/portal";
import { ReadAloudButton } from "./ReadAloudButton";
import { useProgress } from "./ProgressProvider";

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

    case "westgard-lj":
      return (
        <svg viewBox="0 0 640 215" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="22" fontSize="13" fontWeight="700" fill="#0F766E">
            Factory Quality Line — Levey-Jennings Chart: Random Glitch vs. Systematic Drift
          </text>
          {/* Left Chart Area */}
          <rect x="20" y="34" width="380" height="142" rx="10" fill="#FFFDF9" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="56" y1="52" x2="386" y2="52" stroke="#DC2626" strokeWidth="1" strokeDasharray="4 3" />
          <line x1="56" y1="74" x2="386" y2="74" stroke="#D97706" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="56" y1="104" x2="386" y2="104" stroke="#0F766E" strokeWidth="1.8" />
          <line x1="56" y1="134" x2="386" y2="134" stroke="#D97706" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="56" y1="156" x2="386" y2="156" stroke="#DC2626" strokeWidth="1" strokeDasharray="4 3" />
          <text x="28" y="56" fontSize="9.5" fontWeight="700" fill="#DC2626">+3s</text>
          <text x="28" y="78" fontSize="9.5" fill="#D97706">+2s</text>
          <text x="28" y="108" fontSize="9.5" fontWeight="700" fill="#0F766E">Mean</text>
          <text x="28" y="138" fontSize="9.5" fill="#D97706">−2s</text>
          <text x="28" y="160" fontSize="9.5" fontWeight="700" fill="#DC2626">−3s</text>
          {/* Points: normal, then 1-3s spike, then shift above mean */}
          <polyline
            fill="none"
            stroke="#475569"
            strokeWidth="2"
            points="75,102 105,112 135,96 165,44 195,105 225,70 255,68 285,84 315,82 345,80 375,78"
          />
          <circle cx="165" cy="44" r="5.5" fill="#DC2626" />
          <text x="165" y="38" textAnchor="middle" fontSize="9" fontWeight="800" fill="#DC2626">1-3s (Random!)</text>
          <circle cx="225" cy="70" r="5" fill="#D97706" />
          <circle cx="255" cy="68" r="5" fill="#D97706" />
          <text x="240" y="61" textAnchor="middle" fontSize="9" fontWeight="800" fill="#B45309">2-2s Shift</text>
          <rect x="276" y="73" width="106" height="19" rx="5" fill="#FEF3C7" fillOpacity="0.8" />
          <text x="329" y="86" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#92400E">4-1s / 10x Systematic</text>

          {/* Right Legend */}
          <rect x="412" y="34" width="208" height="142" rx="10" fill="#E6F4F1" stroke="#99D5C9" />
          <text x="424" y="54" fontSize="11" fontWeight="800" fill="#0F766E">Westgard Multi-Rule Cheat:</text>
          <text x="424" y="74" fontSize="10" fill="#1F2937">• 1-2s = WARNING only (check!)</text>
          <text x="424" y="92" fontSize="10" fontWeight="700" fill="#DC2626">• 1-3s / R-4s = RANDOM ERROR</text>
          <text x="432" y="106" fontSize="9.5" fill="#57534E">(bubbles, pipetting, clot)</text>
          <text x="424" y="126" fontSize="10" fontWeight="700" fill="#B45309">• 2-2s / 4-1s / 10x = SYSTEMATIC</text>
          <text x="432" y="140" fontSize="9.5" fill="#57534E">(calibration drift, reagent lot)</text>
          <text x="424" y="162" fontSize="10" fontWeight="700" fill="#0F766E">Shift = abrupt · Trend = gradual</text>

          <rect x="20" y="184" width="600" height="22" rx="6" fill="#FEF3C7" />
          <text x="320" y="199" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#92400E">
            Golden Rule: NEVER release patient results when a rejection rule (1-3s, 2-2s, R-4s, 4-1s, 10x) fails!
          </text>
        </svg>
      );

    case "lab-math-scales":
      return (
        <svg viewBox="0 0 640 205" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="23" fontSize="13" fontWeight="700" fill="#0F766E">
            Kitchen Recipe Scaling — Core Canadian SI Lab Mathematics Formulas
          </text>
          {[
            { x: 20, title: "Molarity (SI)", eq: "Mass (g) = mol/L × MW × L", tip: "Ex: 4 L of 2 mol/L NaCl\n= 2 × 58.4 × 4 = 467.2 g" },
            { x: 225, title: "Dilutions & C₁V₁=C₂V₂", eq: "DF = Total Vol ÷ Sample Vol", tip: "1 mL serum + 4 mL saline\n= 1:5 dilution (multiply × 5!)" },
            { x: 430, title: "Beer-Lambert & CV%", eq: "A = 2 − log(%T)\nCV% = (SD ÷ Mean) × 100", tip: "Lower CV% = tighter precision\nAbsorbance ∝ Concentration" },
          ].map((b) => (
            <g key={b.title}>
              <rect x={b.x} y="38" width="190" height="152" rx="12" fill="#FFFDF9" stroke="#0F766E" strokeWidth="1.8" />
              <rect x={b.x} y="38" width="190" height="28" rx="12" fill="#E6F4F1" />
              <text x={b.x + 95} y="57" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0F766E">
                {b.title}
              </text>
              {b.eq.split("\n").map((l, i) => (
                <text key={i} x={b.x + 95} y={88 + i * 16} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1F2937">
                  {l}
                </text>
              ))}
              <rect x={b.x + 10} y="118" width="170" height="60" rx="8" fill="#FAF7F2" stroke="#E6DDD0" />
              {b.tip.split("\n").map((l, i) => (
                <text key={i} x={b.x + 95} y={142 + i * 16} textAnchor="middle" fontSize="10" fill="#57534E">
                  {l}
                </text>
              ))}
            </g>
          ))}
        </svg>
      );

    case "smear-stains":
      return (
        <svg viewBox="0 0 640 205" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="23" fontSize="13" fontWeight="700" fill="#B45309">
            Paintbrush &amp; Watercolour Analogy — Wedge Smear Sweet Spot &amp; Wright-Giemsa pH Balance
          </text>
          {/* Slide illustration */}
          <rect x="24" y="40" width="320" height="84" rx="8" fill="#FFFDF9" stroke="#B45309" strokeWidth="2" />
          <rect x="24" y="40" width="56" height="84" rx="6" fill="#F3EDE2" stroke="#D6CBB8" />
          <text x="52" y="86" textAnchor="middle" fontSize="10" fontWeight="700" fill="#57534E">Label</text>
          <path d="M 95 54 Q 210 52 315 82 Q 210 112 95 110 Z" fill="#FECACA" fillOpacity="0.6" stroke="#DC2626" strokeWidth="1.2" />
          <rect x="228" y="48" width="54" height="68" rx="6" fill="#10B981" fillOpacity="0.18" stroke="#059669" strokeWidth="2" strokeDasharray="4 2" />
          <text x="255" y="80" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#065F46">SWEET</text>
          <text x="255" y="93" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#065F46">SPOT</text>
          <text x="150" y="138" textAnchor="middle" fontSize="10" fill="#57534E">Too thick (rouleaux)</text>
          <text x="255" y="138" textAnchor="middle" fontSize="10" fontWeight="700" fill="#065F46">Monolayer (RBCs barely touch)</text>

          {/* Right pH balance box */}
          <rect x="364" y="40" width="256" height="106" rx="12" fill="#FFFDF9" stroke="#D97706" strokeWidth="1.8" />
          <text x="492" y="60" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#B45309">Wright-Giemsa Buffer (pH 6.4–6.8)</text>
          <rect x="378" y="70" width="228" height="28" rx="6" fill="#FEE2E2" />
          <text x="492" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991B1B">Too PINK / Pale → Buffer too ACIDIC (&lt;6.4) or over-washed</text>
          <rect x="378" y="106" width="228" height="28" rx="6" fill="#DBEAFE" />
          <text x="492" y="124" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E40AF">Too BLUE / Dark → Buffer too ALKALINE (&gt;6.8) or thick smear</text>

          <rect x="20" y="160" width="600" height="32" rx="8" fill="#FEF3C7" />
          <text x="320" y="180" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#92400E">
            Polycythemia (thick blood) → LOWER spreader angle (&lt;30°) · Severe Anemia (thin) → RAISE spreader angle (&gt;40°)
          </text>
        </svg>
      );

    case "rbc-inclusions-histograms":
      return (
        <svg viewBox="0 0 640 205" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="23" fontSize="13" fontWeight="700" fill="#B45309">
            Quality-Control Inclusions — Know What Each Dot Inside an RBC Is Made Of!
          </text>
          {[
            { x: 20, name: "Howell-Jolly", made: "Nuclear DNA", stain: "Wright (round dark purple)", dx: "Post-splenectomy / Megaloblastic" },
            { x: 172, name: "Basophilic Stippling", made: "Precipitated RNA", stain: "Wright (fine/coarse blue dots)", dx: "Lead poisoning / Thalassemia" },
            { x: 324, name: "Pappenheimer", made: "Iron (Siderotic)", stain: "Prussian Blue confirms!", dx: "Sideroblastic anemia / MDS" },
            { x: 476, name: "Heinz Bodies", made: "Denatured Hb", stain: "Supravital ONLY (NOT Wright!)", dx: "G6PD deficiency → Bite cells" },
          ].map((inc) => (
            <g key={inc.name}>
              <rect x={inc.x} y="38" width="144" height="152" rx="10" fill="#FFFDF9" stroke="#D97706" strokeWidth="1.8" />
              <circle cx={inc.x + 72} cy="72" r="22" fill="#FECACA" stroke="#DC2626" strokeWidth="2" />
              {inc.name === "Howell-Jolly" && <circle cx={inc.x + 81} cy="67" r="5" fill="#4C1D95" />}
              {inc.name === "Basophilic Stippling" && (
                <>
                  <circle cx={inc.x + 64} cy="66" r="2" fill="#1D4ED8" />
                  <circle cx={inc.x + 76} cy="64" r="2" fill="#1D4ED8" />
                  <circle cx={inc.x + 69} cy="78" r="2" fill="#1D4ED8" />
                  <circle cx={inc.x + 82} cy="75" r="2" fill="#1D4ED8" />
                </>
              )}
              {inc.name === "Pappenheimer" && (
                <>
                  <circle cx={inc.x + 82} cy="64" r="2.2" fill="#1E3A8A" />
                  <circle cx={inc.x + 85} cy="68" r="2.2" fill="#1E3A8A" />
                  <circle cx={inc.x + 80} cy="70" r="2.2" fill="#1E3A8A" />
                </>
              )}
              {inc.name === "Heinz Bodies" && <circle cx={inc.x + 90} cy="72" r="5.5" fill="#0F766E" />}
              <text x={inc.x + 72} y="110" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1F2937">{inc.name}</text>
              <text x={inc.x + 72} y="126" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#B45309">{inc.made}</text>
              <text x={inc.x + 72} y="144" textAnchor="middle" fontSize="8.8" fill="#57534E">{inc.stain}</text>
              <rect x={inc.x + 6} y="154" width="132" height="28" rx="6" fill="#FEF3C7" />
              <text x={inc.x + 72} y="172" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#92400E">{inc.dx}</text>
            </g>
          ))}
        </svg>
      );

    case "gram-stain-wall":
      return (
        <svg viewBox="0 0 640 210" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="23" fontSize="13" fontWeight="700" fill="#4338CA">
            Brick Wall vs. Thin Fence — Gram Stain Chemistry (MI905 Core) &amp; Decolorizer Traps
          </text>
          {/* Left: Gram Positive */}
          <rect x="20" y="38" width="290" height="122" rx="12" fill="#FFFDF9" stroke="#6D28D9" strokeWidth="2.2" />
          <text x="165" y="58" textAnchor="middle" fontSize="12" fontWeight="800" fill="#6D28D9">
            Gram-POSITIVE = Thick Brick Wall (Purple)
          </text>
          <rect x="44" y="68" width="242" height="30" rx="6" fill="#DDD6FE" stroke="#6D28D9" strokeWidth="2" />
          <text x="165" y="87" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#4C1D95">
            Thick Peptidoglycan + Teichoic Acids
          </text>
          <text x="165" y="116" textAnchor="middle" fontSize="10" fill="#1F2937">Alcohol shrinks pores → TRAPS CV-Iodine complex!</text>
          <text x="165" y="133" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#9F1239">
            Trap: Over-decolorize or old culture (&gt;24h) → looks PINK!
          </text>

          {/* Right: Gram Negative */}
          <rect x="330" y="38" width="290" height="122" rx="12" fill="#FFFDF9" stroke="#BE123C" strokeWidth="2.2" />
          <text x="475" y="58" textAnchor="middle" fontSize="12" fontWeight="800" fill="#BE123C">
            Gram-NEGATIVE = Lipid Outer Fence (Pink/Red)
          </text>
          <rect x="354" y="68" width="242" height="14" rx="4" fill="#FECDD3" stroke="#BE123C" />
          <text x="475" y="79" textAnchor="middle" fontSize="9" fontWeight="700" fill="#881337">Outer LPS Lipid Membrane (dissolves in alcohol!)</text>
          <rect x="354" y="86" width="242" height="12" rx="3" fill="#F3EDE2" stroke="#94A3B8" />
          <text x="475" y="95" textAnchor="middle" fontSize="8.5" fill="#57534E">Thin Peptidoglycan</text>
          <text x="475" y="116" textAnchor="middle" fontSize="10" fill="#1F2937">CV-I washes out → Counterstained PINK by Safranin!</text>
          <text x="475" y="133" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#6D28D9">
            Trap: Under-decolorize or thick smear → looks PURPLE!
          </text>

          <rect x="20" y="170" width="600" height="28" rx="7" fill="#E0E7FF" />
          <text x="320" y="188" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#312E81">
            Order (1 min · 1 min · 5–10 sec · 1 min): Crystal Violet → Gram&rsquo;s Iodine (Mordant) → Acetone-Alcohol → Safranin
          </text>
        </svg>
      );

    case "culture-media-buffet":
      return (
        <svg viewBox="0 0 640 205" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="23" fontSize="13" fontWeight="700" fill="#4338CA">
            Restaurant Buffet &amp; Bouncer Analogy — Enriched, Selective, Differential &amp; Anaerobic Media
          </text>
          {[
            { x: 20, title: "Enriched Buffet", bg: "#FEE2E2", col: "#991B1B", med: "SBA (5% Sheep Blood)\nCHOC (Factor X + V)", role: "SBA shows α/β/γ hemolysis\nCHOC feeds Haemophilus/Neisseria" },
            { x: 225, title: "Bouncer + Colour Code", bg: "#FCE7F3", col: "#9D174D", med: "MAC (Bile/CV → GN only)\nCNA / PEA (→ GP only)", role: "MAC: Pink = Lactose Ferm\nClear = Non-Lactose Ferm" },
            { x: 430, title: "Oxygen-Zone Hotel", bg: "#E0E7FF", col: "#312E81", med: "Thioglycollate Broth\nBBE / KVLB / Brucella", role: "Top = Aerobes · Bottom = Anaerobes\nBoil & cool Thio if pink &gt;30%!" },
          ].map((m) => (
            <g key={m.title}>
              <rect x={m.x} y="38" width="190" height="152" rx="12" fill="#FFFDF9" stroke={m.col} strokeWidth="1.8" />
              <rect x={m.x} y="38" width="190" height="28" rx="12" fill={m.bg} />
              <text x={m.x + 95} y="57" textAnchor="middle" fontSize="11" fontWeight="800" fill={m.col}>{m.title}</text>
              {m.med.split("\n").map((l, i) => (
                <text key={i} x={m.x + 95} y={88 + i * 16} textAnchor="middle" fontSize="10" fontWeight="700" fill="#1F2937">{l}</text>
              ))}
              <rect x={m.x + 10} y="118" width="170" height="60" rx="8" fill="#FAF7F2" stroke="#E6DDD0" />
              {m.role.split("\n").map((l, i) => (
                <text key={i} x={m.x + 95} y={142 + i * 16} textAnchor="middle" fontSize="9.5" fill="#57534E">{l}</text>
              ))}
            </g>
          ))}
        </svg>
      );

    case "abo-hh-sugars":
      return (
        <svg viewBox="0 0 640 210" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="23" fontSize="13" fontWeight="700" fill="#9F1239">
            Birthday Cake Frosting Analogy — Hh Precursor (Fucose) Must Exist Before A or B Toppings!
          </text>
          {/* Step 1: Bare Cake */}
          <rect x="20" y="44" width="132" height="108" rx="10" fill="#FFFDF9" stroke="#64748B" strokeWidth="1.8" />
          <text x="86" y="65" textAnchor="middle" fontSize="11" fontWeight="800" fill="#334155">Bombay (hh)</text>
          <text x="86" y="84" textAnchor="middle" fontSize="9.5" fill="#57534E">Bare Type 2 Chain</text>
          <text x="86" y="102" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#9F1239">NO H Frosting!</text>
          <text x="86" y="122" textAnchor="middle" fontSize="9" fill="#1F2937">Makes potent Anti-H</text>
          <text x="86" y="136" textAnchor="middle" fontSize="9" fontWeight="700" fill="#9F1239">Needs Oh blood ONLY</text>

          <path d="M 156 98 L 182 98" stroke="#0F766E" strokeWidth="2.5" />

          {/* Step 2: H Antigen (Group O) */}
          <rect x="186" y="44" width="146" height="108" rx="10" fill="#E6F4F1" stroke="#0F766E" strokeWidth="2" />
          <text x="259" y="65" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0F766E">H Antigen (Group O)</text>
          <text x="259" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1F2937">+ L-Fucose (FUT1/H)</text>
          <text x="259" y="104" textAnchor="middle" fontSize="9.5" fill="#57534E">Base Frosting Complete!</text>
          <text x="259" y="124" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F766E">Most H antigen: O &gt; A₂</text>
          <text x="259" y="138" textAnchor="middle" fontSize="9" fill="#57534E">&gt; B &gt; A₂B &gt; A₁ &gt; A₁B</text>

          <path d="M 336 74 L 366 64" stroke="#B45309" strokeWidth="2.5" />
          <path d="M 336 122 L 366 132" stroke="#4338CA" strokeWidth="2.5" />

          {/* Step 3A: Group A */}
          <rect x="370" y="38" width="250" height="54" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
          <text x="495" y="59" textAnchor="middle" fontSize="11" fontWeight="800" fill="#92400E">
            Group A: + N-Acetylgalactosamine (GalNAc)
          </text>
          <text x="495" y="77" textAnchor="middle" fontSize="9.5" fill="#1F2937">
            A₁ vs A₂ checked with Dolichos biflorus lectin (Anti-A₁)
          </text>

          {/* Step 3B: Group B */}
          <rect x="370" y="102" width="250" height="54" rx="10" fill="#EEF2FF" stroke="#4338CA" strokeWidth="1.8" />
          <text x="495" y="123" textAnchor="middle" fontSize="11" fontWeight="800" fill="#312E81">
            Group B: + D-Galactose (Gal)
          </text>
          <text x="495" y="141" textAnchor="middle" fontSize="9.5" fill="#1F2937">
            A &amp; B genes are co-dominant → AB puts BOTH toppings on H!
          </text>

          <rect x="20" y="168" width="600" height="28" rx="7" fill="#FDECEF" />
          <text x="320" y="186" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#9F1239">
            Bombay Exam Signature: Forward looks like O (0 with anti-A/B), Reverse reacts 4+ with A₁, B, AND O screening cells!
          </text>
        </svg>
      );

    case "abo-discrepancy-passport":
      return (
        <svg viewBox="0 0 640 205" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="23" fontSize="13" fontWeight="700" fill="#9F1239">
            Airport Passport (Forward RBC) vs. Boarding Pass (Reverse Plasma) — 4 Discrepancy Groups
          </text>
          {[
            { x: 20, g: "Group I", sub: "Weak/Missing REVERSE", cause: "Newborns (<4–6 mo)\nElderly · Immunodefic.", fix: "Incubate 15–30 min RT\nor 4°C + autocontrol" },
            { x: 172, g: "Group II", sub: "Weak/Missing FORWARD", cause: "A/B Subgroups · Leukemia\nAcquired B (E. coli O86)", fix: "Incubate RT/4°C · Acidify\nanti-B · Adsorption/Elution" },
            { x: 324, g: "Group III", sub: "Protein / Rouleaux", cause: "Multiple Myeloma\nWaldenström · Wharton Jelly", fix: "Wash RBCs + SALINE\nREPLACEMENT (disperses!)" },
            { x: 476, g: "Group IV", sub: "Extra Reactions (Misc)", cause: "Cold AutoAb (Anti-I)\nAnti-A₁ in A₂ · AlloAb", fix: "Prewarm 37°C · Test A₂\ncells · Run Ab Panel!" },
          ].map((c) => (
            <g key={c.g}>
              <rect x={c.x} y="38" width="144" height="152" rx="10" fill="#FFFDF9" stroke="#9F1239" strokeWidth="1.8" />
              <rect x={c.x} y="38" width="144" height="32" rx="10" fill="#FDECEF" />
              <text x={c.x + 72} y="53" textAnchor="middle" fontSize="11" fontWeight="800" fill="#9F1239">{c.g}</text>
              <text x={c.x + 72} y="65" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#881337">{c.sub}</text>
              <text x={c.x + 10} y="88" fontSize="9.5" fontWeight="700" fill="#1F2937">Classic Causes:</text>
              {c.cause.split("\n").map((l, i) => (
                <text key={i} x={c.x + 10} y={102 + i * 13} fontSize="8.8" fill="#57534E">{l}</text>
              ))}
              <text x={c.x + 10} y="138" fontSize="9.5" fontWeight="700" fill="#0F766E">Bench Fix:</text>
              {c.fix.split("\n").map((l, i) => (
                <text key={i} x={c.x + 10} y={152 + i * 13} fontSize="8.8" fill="#1F2937">{l}</text>
              ))}
            </g>
          ))}
        </svg>
      );

    case "spectrophotometer-ise":
      return (
        <svg viewBox="0 0 640 210" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="22" fontSize="13" fontWeight="700" fill="#0F766E">
            Light-Prism &amp; Tollbooth — Spectrophotometer Path + Direct vs. Indirect ISE Pseudohyponatremia
          </text>
          <rect x="20" y="34" width="600" height="58" rx="10" fill="#FFFDF9" stroke="#0F766E" strokeWidth="1.6" />
          {[
            { x: 32, w: 92, t: "Light Source", s: "Tungsten / D₂" },
            { x: 146, w: 108, t: "Monochromator", s: "Picks 1 λ" },
            { x: 276, w: 92, t: "Cuvette (b)", s: "Sample absorbs" },
            { x: 390, w: 102, t: "Photodetector", s: "Light → Signal" },
            { x: 514, w: 94, t: "Readout", s: "A = ε·b·c" },
          ].map((b, i) => (
            <g key={b.t}>
              <rect x={b.x} y="43" width={b.w} height="40" rx="7" fill="#E6F4F1" stroke="#99D5C9" />
              <text x={b.x + b.w / 2} y="60" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#0F766E">{b.t}</text>
              <text x={b.x + b.w / 2} y="74" textAnchor="middle" fontSize="8.5" fill="#57534E">{b.s}</text>
              {i < 4 && <path d={`M ${b.x + b.w + 3} 63 L ${b.x + b.w + 18} 63`} stroke="#B45309" strokeWidth="2" />}
            </g>
          ))}
          <rect x="20" y="104" width="292" height="92" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.6" />
          <text x="166" y="124" textAnchor="middle" fontSize="11" fontWeight="800" fill="#92400E">
            INDIRECT ISE (Dilutes Serum — Core Analyzer)
          </text>
          <text x="166" y="144" textAnchor="middle" fontSize="9.8" fill="#1F2937">High Lipids / Protein displace serum water</text>
          <text x="166" y="160" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#9F1239">→ FALSE LOW Na⁺ (Pseudohyponatremia!)</text>
          <text x="166" y="178" textAnchor="middle" fontSize="9.2" fill="#57534E">Osmolality stays NORMAL (275–295 mmol/kg)</text>

          <rect x="328" y="104" width="292" height="92" rx="10" fill="#E6F4F1" stroke="#0F766E" strokeWidth="1.6" />
          <text x="474" y="124" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0F766E">
            DIRECT ISE (No Dilution — Blood Gas / POCT)
          </text>
          <text x="474" y="144" textAnchor="middle" fontSize="9.8" fill="#1F2937">Measures Na⁺ directly in water phase</text>
          <text x="474" y="160" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#065F46">→ TRUE Na⁺ unaffected by Lipemia/Myeloma!</text>
          <text x="474" y="178" textAnchor="middle" fontSize="9.2" fill="#57534E">Freezing-point osmometry catches toxic alcohols!</text>
        </svg>
      );

    case "abg-seesaw-gap":
      return (
        <svg viewBox="0 0 640 210" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="22" fontSize="13" fontWeight="700" fill="#0F766E">
            The 20:1 Acid-Base Seesaw (ROME) &amp; Canadian SI Anion / Osmolal Gap Ledger
          </text>
          <rect x="20" y="34" width="335" height="122" rx="10" fill="#FFFDF9" stroke="#0F766E" strokeWidth="1.8" />
          <text x="187" y="54" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0F766E">
            pH = 6.1 + log(HCO₃⁻ ÷ [0.03 × pCO₂]) → 20:1 Ratio!
          </text>
          <text x="34" y="76" fontSize="10" fontWeight="700" fill="#1F2937">• R.O.M.E.: Respiratory Opposite · Metabolic Equal</text>
          <text x="34" y="95" fontSize="9.8" fill="#9F1239">  ↓pH + ↑pCO₂ = Resp Acidosis | ↓pH + ↓HCO₃ = Met Acidosis</text>
          <text x="34" y="113" fontSize="9.8" fill="#0F766E">  ↑pH + ↓pCO₂ = Resp Alkalosis | ↑pH + ↑HCO₃ = Met Alkalosis</text>
          <text x="34" y="135" fontSize="9.5" fontWeight="700" fill="#B45309">
            Compensated? pH returns into 7.35–7.45 (NEVER over-compensates!)
          </text>

          <rect x="368" y="34" width="252" height="122" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
          <text x="494" y="54" textAnchor="middle" fontSize="11" fontWeight="800" fill="#92400E">
            High Anion Gap (MUDPILES) &amp; SI Osm
          </text>
          <text x="380" y="75" fontSize="9.8" fontWeight="700" fill="#1F2937">AG = Na − (Cl + HCO₃) [8–16 mmol/L]</text>
          <text x="380" y="94" fontSize="9.5" fill="#57534E">Methanol · Uremia · DKA · Propylene</text>
          <text x="380" y="109" fontSize="9.5" fill="#57534E">Isoniazid · Lactate · Ethylene glycol · Salicyl.</text>
          <text x="380" y="132" fontSize="9.8" fontWeight="700" fill="#0F766E">SI Calc Osm = 2(Na) + Gluc + Urea</text>
          <text x="380" y="147" fontSize="9.2" fill="#9F1239">Osm Gap &gt; 10 mmol/kg → Toxic Alcohol!</text>

          <rect x="20" y="166" width="600" height="28" rx="7" fill="#E6F4F1" />
          <text x="320" y="184" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#0F766E">
            ABG Trap: Air bubbles in syringe → False ↑ pO₂ + False ↓ pCO₂ + False ↑ pH · Room temp &gt;30 min → ↓ pH, ↓ pO₂, ↑ pCO₂!
          </text>
        </svg>
      );

    case "microcytic-house":
      return (
        <svg viewBox="0 0 640 205" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="23" fontSize="13" fontWeight="700" fill="#B45309">
            House-Building Analogy — Microcytic Anemias (MCV &lt; 80 fL): Bricks (Iron), Mortar (Heme), Blueprint (Globin)
          </text>
          {[
            { x: 20, title: "IDA (No Bricks)", fe: "Fe ↓ · Ferritin ↓↓", tibc: "TIBC ↑↑ · %Sat ↓↓", clue: "RDW ↑↑ · Mentzer > 13\nMicrocytic hypochromic" },
            { x: 172, title: "ACD (Locked Safe)", fe: "Fe ↓ · Ferritin ↑/N", tibc: "TIBC ↓ (Hepcidin!)", clue: "Inflammation traps iron\nin macrophages" },
            { x: 324, title: "Thalassemia (Blueprint)", fe: "Fe N/↑ · Ferritin N/↑", tibc: "TIBC N · RBC ↑↑", clue: "Mentzer < 13 · Target cells\n↑ HbA₂ in β-thal minor" },
            { x: 476, title: "Sideroblastic (Mortar)", fe: "Fe ↑↑ · Ferritin ↑↑", tibc: "TIBC N/↓ · %Sat ↑↑", clue: "Dimorphic RBCs · Ringed\nsideroblasts (Prussian Blue)" },
          ].map((c) => (
            <g key={c.title}>
              <rect x={c.x} y="38" width="144" height="152" rx="10" fill="#FFFDF9" stroke="#D97706" strokeWidth="1.8" />
              <rect x={c.x} y="38" width="144" height="28" rx="10" fill="#FEF3C7" />
              <text x={c.x + 72} y="57" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#92400E">{c.title}</text>
              <text x={c.x + 72} y="85" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1F2937">{c.fe}</text>
              <text x={c.x + 72} y="102" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F766E">{c.tibc}</text>
              <rect x={c.x + 8} y="118" width="128" height="62" rx="7" fill="#FAF7F2" stroke="#E6DDD0" />
              {c.clue.split("\n").map((l, i) => (
                <text key={i} x={c.x + 72} y={142 + i * 16} textAnchor="middle" fontSize="8.8" fill="#57534E">{l}</text>
              ))}
            </g>
          ))}
        </svg>
      );

    case "hemolysis-hb-gel":
      return (
        <svg viewBox="0 0 640 210" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="23" fontSize="13" fontWeight="700" fill="#B45309">
            Hemoglobin Electrophoresis Race &amp; Intravascular vs. Extravascular Hemolysis Markers
          </text>
          <rect x="20" y="36" width="320" height="122" rx="10" fill="#FFFDF9" stroke="#B45309" strokeWidth="1.8" />
          <text x="180" y="55" textAnchor="middle" fontSize="11" fontWeight="800" fill="#92400E">
            Alkaline Gel (pH 8.4): (−) C · S · F · A (+)
          </text>
          <text x="34" y="74" fontSize="9.5" fill="#1F2937">• C, A₂, E, O-Arab migrate together at C</text>
          <text x="34" y="90" fontSize="9.5" fill="#1F2937">• S, D, G migrate together at S → Confirm on ACID!</text>
          <rect x="32" y="102" width="296" height="44" rx="7" fill="#FEF3C7" />
          <text x="180" y="120" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#92400E">
            Acid Citrate Agar (pH 6.2): (−) F · A · S · C (+)
          </text>
          <text x="180" y="136" textAnchor="middle" fontSize="9.2" fill="#1F2937">
            Separates S from D/G and C from A₂/E/O! (HPLC = 2026 primary)
          </text>

          <rect x="354" y="36" width="266" height="122" rx="10" fill="#FFFDF9" stroke="#9F1239" strokeWidth="1.8" />
          <text x="487" y="55" textAnchor="middle" fontSize="11" fontWeight="800" fill="#9F1239">
            Hemolysis Signature (RPI ≥ 2–3)
          </text>
          <text x="368" y="76" fontSize="9.6" fontWeight="700" fill="#1F2937">Both Intra &amp; Extra:</text>
          <text x="368" y="91" fontSize="9.2" fill="#57534E">↑ Retics · ↑ Indirect Bilirubin · ↑ LDH · ↓ Haptoglobin</text>
          <text x="368" y="114" fontSize="9.6" fontWeight="700" fill="#9F1239">INTRAVASCULAR Extras (Burst in Vessel!):</text>
          <text x="368" y="130" fontSize="9.2" fill="#1F2937">Hemoglobinemia · Hemoglobinuria · Hemosiderinuria</text>
          <text x="368" y="145" fontSize="9" fill="#57534E">(AHTR, PNH [↓CD55/CD59], G6PD, MAHA/DIC/TTP)</text>

          <rect x="20" y="168" width="600" height="28" rx="7" fill="#E6F4F1" />
          <text x="320" y="186" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#0F766E">
            Megaloblastic (MCV &gt; 100 fL): Oval macrocytes + Hypersegmented Neutrophils (≥6 lobes) · ↑ MMA = B₁₂ ONLY (Neuro signs!)
          </text>
        </svg>
      );

    case "gp-cocci-tree":
      return (
        <svg viewBox="0 0 640 210" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="22" fontSize="13" fontWeight="700" fill="#4338CA">
            Gram-Positive Cocci Identification Highway (MI905 Module 3 Core)
          </text>
          <rect x="210" y="32" width="220" height="28" rx="8" fill="#E0E7FF" stroke="#4338CA" strokeWidth="1.8" />
          <text x="320" y="50" textAnchor="middle" fontSize="11" fontWeight="800" fill="#312E81">
            CATALASE TEST (3% H₂O₂ — No Blood!)
          </text>
          <path d="M 260 60 L 160 80" stroke="#4338CA" strokeWidth="2" />
          <path d="M 380 60 L 480 80" stroke="#4338CA" strokeWidth="2" />

          <rect x="20" y="80" width="286" height="114" rx="10" fill="#FFFDF9" stroke="#0F766E" strokeWidth="1.8" />
          <text x="163" y="99" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0F766E">
            CATALASE (+) = STAPHYLOCOCCUS (Clusters)
          </text>
          <text x="32" y="118" fontSize="9.8" fontWeight="700" fill="#1F2937">• Coagulase (+): S. aureus (MRSA = mecA / Cefoxitin)</text>
          <text x="32" y="135" fontSize="9.5" fill="#57534E">  Check D-Zone test for inducible clindamycin (MLS_B)!</text>
          <text x="32" y="154" fontSize="9.8" fontWeight="700" fill="#1F2937">• Coagulase (−): Novobiocin R = S. saprophyticus (UTI)</text>
          <text x="32" y="170" fontSize="9.5" fill="#57534E">  Novobiocin S: S. epidermidis · S. lugdunensis (Slide+/PYR+!)</text>

          <rect x="334" y="80" width="286" height="114" rx="10" fill="#FFFDF9" stroke="#4338CA" strokeWidth="1.8" />
          <text x="477" y="99" textAnchor="middle" fontSize="11" fontWeight="800" fill="#4338CA">
            CATALASE (−) = STREP &amp; ENTEROCOCCUS (Chains)
          </text>
          <text x="346" y="118" fontSize="9.8" fontWeight="700" fill="#9F1239">• β-Hemolytic: Grp A (Bacitracin S, PYR+)</text>
          <text x="346" y="134" fontSize="9.8" fontWeight="700" fill="#B45309">  Grp B (S. agalactiae: CAMP+, Hippurate+, LIM broth)</text>
          <text x="346" y="152" fontSize="9.8" fontWeight="700" fill="#0F766E">• α-Hemolytic: S. pneumoniae (Optochin S, Bile Sol+)</text>
          <text x="346" y="170" fontSize="9.8" fontWeight="700" fill="#4338CA">• γ/α: Enterococcus (Bile Esc+, 6.5% NaCl+, PYR+ · VRE)</text>
        </svg>
      );

    case "gp-bacilli-sentinel":
      return (
        <svg viewBox="0 0 640 205" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="23" fontSize="13" fontWeight="700" fill="#4338CA">
            Aerobic Gram-Positive Bacilli — RG3 Sentinel Stop-Sign &amp; Key Bench Signatures (MI905 M5U2)
          </text>
          {[
            { x: 20, bg: "#FFE4E6", col: "#9F1239", name: "Bacillus anthracis", tags: "RG3 SENTINEL!\nLarge boxcar · Non-hemol.\nNon-motile · Medusa head", rule: "STOP! Tape plate, BSC,\nrefer to Public Health!" },
            { x: 172, bg: "#FEF3C7", col: "#92400E", name: "Listeria mono.", tags: "Narrow β-hemol. · Cat+\nTumbling motility 25°C\nUmbrella in semi-solid", rule: "STAT Neonatal/Pregnancy\ncritical alert! CAMP+ block" },
            { x: 324, bg: "#E0E7FF", col: "#312E81", name: "C. diphtheriae", tags: "Chinese letters / palisades\nMetachromatic granules\nBlack on CTBA / Tinsdale", rule: "Elek test confirms toxin!\nCatalase+ · Non-motile" },
            { x: 476, bg: "#E6F4F1", col: "#0F766E", name: "Nocardia & Erysip.", tags: "Nocardia: Beaded branch\nModified Acid-Fast (+)\nErysipelothrix: H₂S+ Cat−", rule: "Nocardia = Lysozyme R\nErysip. = Butcher/Fish hand" },
          ].map((c) => (
            <g key={c.name}>
              <rect x={c.x} y="38" width="144" height="154" rx="10" fill="#FFFDF9" stroke={c.col} strokeWidth="1.8" />
              <rect x={c.x} y="38" width="144" height="28" rx="10" fill={c.bg} />
              <text x={c.x + 72} y="56" textAnchor="middle" fontSize="10.2" fontWeight="800" fill={c.col}>{c.name}</text>
              {c.tags.split("\n").map((l, i) => (
                <text key={i} x={c.x + 72} y={82 + i * 15} textAnchor="middle" fontSize="8.9" fill="#1F2937">{l}</text>
              ))}
              <rect x={c.x + 7} y="132" width="130" height="50" rx="7" fill={c.bg} fillOpacity="0.6" />
              {c.rule.split("\n").map((l, i) => (
                <text key={i} x={c.x + 72} y={152 + i * 15} textAnchor="middle" fontSize="8.8" fontWeight="700" fill={c.col}>{l}</text>
              ))}
            </g>
          ))}
        </svg>
      );

    case "rh-weak-partial-rhig":
      return (
        <svg viewBox="0 0 640 210" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="23" fontSize="13" fontWeight="700" fill="#9F1239">
            Security Badge Analogy — Weak D vs. Partial D + Canadian 300 µg RhIG Kleihauer-Betke Math
          </text>
          <rect x="20" y="36" width="292" height="96" rx="10" fill="#E6F4F1" stroke="#0F766E" strokeWidth="1.8" />
          <text x="166" y="55" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0F766E">
            WEAK D (Quantitative — Fewer Intact Badges)
          </text>
          <text x="166" y="75" textAnchor="middle" fontSize="9.6" fill="#1F2937">All D epitopes present, just fewer sites on RBC</text>
          <text x="166" y="92" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#065F46">2026 Canada: RHD Genotyping Types 1, 2, 3 →</text>
          <text x="166" y="108" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#065F46">Treat as RhD-POSITIVE (No RhIG wasted!)</text>

          <rect x="328" y="36" width="292" height="96" rx="10" fill="#FDECEF" stroke="#9F1239" strokeWidth="1.8" />
          <text x="474" y="55" textAnchor="middle" fontSize="11" fontWeight="800" fill="#9F1239">
            PARTIAL D (Qualitative — Missing Pieces of Badge!)
          </text>
          <text x="474" y="75" textAnchor="middle" fontSize="9.6" fill="#1F2937">Missing parts of D mosaic (e.g. D^VI)</text>
          <text x="474" y="92" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#9F1239">CAN make Anti-D against missing epitopes!</text>
          <text x="474" y="108" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#9F1239">Treat as RhD-NEGATIVE · Give RhIG in pregnancy!</text>

          <rect x="20" y="142" width="600" height="54" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.6" />
          <text x="320" y="161" textAnchor="middle" fontSize="10.8" fontWeight="800" fill="#92400E">
            Canadian RhIG Math (Within 72h · 300 µg = 30 mL Fetal Whole Blood / 15 mL Packed RBCs)
          </text>
          <text x="320" y="182" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1F2937">
            1. mL Fetal WB = (% KB Fetal Cells × 50) · 2. Divide by 30 · 3. Decimal &lt;0.5 round DOWN + 1 vial | ≥0.5 round UP + 1 vial!
          </text>
        </svg>
      );

    case "blood-group-palace":
      return (
        <svg viewBox="0 0 640 210" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="22" fontSize="13" fontWeight="700" fill="#9F1239">
            Blood Group Memory Palace — Warm IgG (37°C/AHG Danger) vs. Cold IgM (RT/IS) &amp; Enzyme Rules
          </text>
          <rect x="20" y="34" width="320" height="122" rx="10" fill="#FFFDF9" stroke="#9F1239" strokeWidth="1.8" />
          <text x="180" y="53" textAnchor="middle" fontSize="11" fontWeight="800" fill="#9F1239">
            WARM IgG — Clinically Significant (HTR / HDFN)
          </text>
          <text x="32" y="73" fontSize="9.6" fontWeight="700" fill="#1F2937">• Kell (K): 2nd most immunogenic · DESTROYED by DTT/AET</text>
          <text x="32" y="91" fontSize="9.6" fontWeight="700" fill="#1F2937">• Duffy (Fyᵃ/Fyᵇ): DESTROYED by Enzymes · Malaria link</text>
          <text x="32" y="109" fontSize="9.6" fontWeight="700" fill="#9F1239">• Kidd (Jkᵃ/Jkᵇ): &ldquo;Hides in shadows&rdquo; → Classic DHTR! Enz ↑</text>
          <text x="32" y="127" fontSize="9.6" fontWeight="700" fill="#1F2937">• Rh (D,C,c,E,e): ENHANCED by Enzymes · Dosage (C/c/E/e)</text>
          <text x="32" y="145" fontSize="9.4" fill="#57534E">• S, s, U: IgG (unlike cold M, N!) · Enzyme-sensitive</text>

          <rect x="354" y="34" width="266" height="122" rx="10" fill="#FFFDF9" stroke="#0F766E" strokeWidth="1.8" />
          <text x="487" y="53" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0F766E">
            COLD IgM — Usually Room Temp / IS
          </text>
          <text x="366" y="73" fontSize="9.6" fontWeight="700" fill="#1F2937">• Lewis (Leᵃ/Leᵇ): Adsorbed from plasma! Enz ↑</text>
          <text x="366" y="91" fontSize="9.6" fontWeight="700" fill="#1F2937">• M / N: Show DOSAGE · Destroyed by Enzymes</text>
          <text x="366" y="109" fontSize="9.6" fontWeight="700" fill="#1F2937">• P1: Neutralized by Hydatid Cyst Fluid (Enz ↑)</text>
          <text x="366" y="127" fontSize="9.6" fontWeight="700" fill="#1F2937">• I / i: Anti-I (Mycoplasma, Adult+) · Anti-i (EBV, Cord+)</text>
          <text x="366" y="145" fontSize="9.4" fill="#57534E">• Anti-P (Donath-Landsteiner): Biphasic IgG in PCH!</text>

          <rect x="20" y="166" width="600" height="28" rx="7" fill="#FEF3C7" />
          <text x="320" y="184" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#92400E">
            Enzyme Mnemonic: &ldquo;Duffy and MNS fall off in Ficin/Papain; Rh, Kidd, Lewis &amp; P1 shine brighter!&rdquo; · Dosage = &ldquo;Kidds Must Eat Rh&rdquo;
          </text>
        </svg>
      );

    case "diabetes-lipids-cardiac":
      return (
        <svg viewBox="0 0 640 205" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="23" fontSize="13" fontWeight="700" fill="#0F766E">
            Fuel Gauge, Highway Trucks &amp; Plumbing Alarm — Diabetes Canada SI, Lipids &amp; hs-Troponin
          </text>
          {[
            { x: 20, col: "#0F766E", bg: "#E6F4F1", title: "Diabetes Canada (SI)", l1: "FPG ≥ 7.0 mmol/L", l2: "2h OGTT / Random ≥ 11.1", l3: "HbA1c ≥ 6.5% (2–3 mo avg)", l4: "Trap: Short RBC life ↓ HbA1c!" },
            { x: 225, col: "#B45309", bg: "#FEF3C7", title: "Lipids & Friedewald SI", l1: "LDL = TC − HDL − (TG ÷ 2.2)", l2: "Invalid if TG ≥ 4.5 mmol/L!", l3: "Non-HDL = TC − HDL (CCS 2026)", l4: "Chylomicrons float (creamy top)" },
            { x: 430, col: "#9F1239", bg: "#FDECEF", title: "Cardiac & Proteins", l1: "hs-cTnI / T = Gold Standard!", l2: "Rises 1–3h · Peaks 12–24h · 7–10d", l3: "BNP/NT-proBNP = Heart Failure", l4: "Biuret = Total Prot · BCG = Alb" },
          ].map((c) => (
            <g key={c.title}>
              <rect x={c.x} y="38" width="190" height="154" rx="11" fill="#FFFDF9" stroke={c.col} strokeWidth="1.8" />
              <rect x={c.x} y="38" width="190" height="28" rx="11" fill={c.bg} />
              <text x={c.x + 95} y="56" textAnchor="middle" fontSize="10.8" fontWeight="800" fill={c.col}>{c.title}</text>
              <text x={c.x + 95} y="86" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#1F2937">{c.l1}</text>
              <text x={c.x + 95} y="108" textAnchor="middle" fontSize="9.5" fill="#1F2937">{c.l2}</text>
              <text x={c.x + 95} y="130" textAnchor="middle" fontSize="9.5" fill="#57534E">{c.l3}</text>
              <rect x={c.x + 8} y="144" width="174" height="36" rx="7" fill={c.bg} fillOpacity="0.65" />
              <text x={c.x + 95} y="166" textAnchor="middle" fontSize="9.2" fontWeight="700" fill={c.col}>{c.l4}</text>
            </g>
          ))}
        </svg>
      );

    case "renal-urine-sediment":
      return (
        <svg viewBox="0 0 640 210" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="22" fontSize="13" fontWeight="700" fill="#0F766E">
            Kitchen Colander &amp; Pipe Casts — MediaLab Urine Microscopy &amp; Dipstick Chemistry Traps
          </text>
          {[
            { x: 20, col: "#9F1239", bg: "#FDECEF", name: "RBC Casts & Dysmorphic", meaning: "Glomerulonephritis!\n(Blood leaked past filter)" },
            { x: 172, col: "#4338CA", bg: "#E0E7FF", name: "WBC Casts & Bacteria", meaning: "Pyelonephritis!\n(Upper kidney infection)" },
            { x: 324, col: "#B45309", bg: "#FEF3C7", name: "Waxy / Broad Casts", meaning: "Chronic Renal Failure\n(Severe tubular stasis!)" },
            { x: 476, col: "#0F766E", bg: "#E6F4F1", name: "Oval Fat / Maltese Cross", meaning: "Nephrotic Syndrome!\n(Polarized light cross)" },
          ].map((c) => (
            <g key={c.name}>
              <rect x={c.x} y="36" width="144" height="106" rx="10" fill="#FFFDF9" stroke={c.col} strokeWidth="1.8" />
              <rect x={c.x} y="36" width="144" height="28" rx="10" fill={c.bg} />
              <text x={c.x + 72} y="54" textAnchor="middle" fontSize="9.6" fontWeight="800" fill={c.col}>{c.name}</text>
              {c.meaning.split("\n").map((l, i) => (
                <text key={i} x={c.x + 72} y={88 + i * 17} textAnchor="middle" fontSize="9.5" fontWeight={i === 0 ? "700" : "400"} fill="#1F2937">{l}</text>
              ))}
            </g>
          ))}
          <rect x="20" y="152" width="600" height="44" rx="8" fill="#FEF3C7" stroke="#D97706" />
          <text x="320" y="170" textAnchor="middle" fontSize="10" fontWeight="800" fill="#92400E">
            Crystals by pH: ACID = Uric Acid (rhomboid) · Ca Oxalate (envelope) · Cystine (hexagonal!) | ALKALINE = Triple Phosphate (coffin-lid!)
          </text>
          <text x="320" y="187" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#1F2937">
            Dipstick Traps: Vitamin C → False (−) Blood/Gluc/Nitrite/Bili · Alkaline pH &gt;8 → False (+) Protein · Enterococcus → (−) Nitrite!
          </text>
        </svg>
      );

    case "wbc-reactive-fluids":
      return (
        <svg viewBox="0 0 640 205" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="23" fontSize="13" fontWeight="700" fill="#B45309">
            Emergency Dispatch Analogy — Leukemoid Reaction vs. CML &amp; Body Fluid Tube Order
          </text>
          <rect x="20" y="38" width="292" height="106" rx="10" fill="#E6F4F1" stroke="#0F766E" strokeWidth="1.8" />
          <text x="166" y="57" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0F766E">
            LEUKEMOID REACTION (Benign Fire-Alarm Surge)
          </text>
          <text x="34" y="77" fontSize="9.6" fill="#1F2937">• Severe bacterial infection / sepsis (WBC &gt; 50 ×10⁹/L)</text>
          <text x="34" y="95" fontSize="9.6" fontWeight="700" fill="#065F46">• Toxic granulation, Döhle bodies, vacuoles, LAP ↑↑</text>
          <text x="34" y="113" fontSize="9.6" fill="#1F2937">• NO basophilia · BCR::ABL1 NEGATIVE!</text>

          <rect x="328" y="38" width="292" height="106" rx="10" fill="#FDECEF" stroke="#9F1239" strokeWidth="1.8" />
          <text x="474" y="57" textAnchor="middle" fontSize="11" fontWeight="800" fill="#9F1239">
            CML (Clonal Neoplasm — t(9;22) BCR::ABL1)
          </text>
          <text x="342" y="77" fontSize="9.6" fill="#1F2937">• Full myeloid spectrum + myelocyte bulge + splenomegaly</text>
          <text x="342" y="95" fontSize="9.6" fontWeight="700" fill="#9F1239">• Marked BASOPHILIA &amp; eosinophilia · LAP ↓↓</text>
          <text x="342" y="113" fontSize="9.6" fill="#1F2937">• Confirmed by PCR / FISH for BCR::ABL1 (2026!)</text>

          <rect x="20" y="156" width="600" height="36" rx="8" fill="#FEF3C7" />
          <text x="320" y="178" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#92400E">
            CSF Tube Order: Tube 1 = Chemistry/Immuno · Tube 2 = Microbiology (most sterile!) · Tube 3 = Heme Cell Count (least traumatic tap!)
          </text>
        </svg>
      );

    case "leukemia-who2022":
      return (
        <svg viewBox="0 0 640 210" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="22" fontSize="13" fontWeight="700" fill="#B45309">
            WHO 5th Ed. (2022) / ICC Hematologic Malignancies — Genetics First, Morphology Anchor
          </text>
          {[
            { x: 20, col: "#9F1239", bg: "#FDECEF", name: "AML & APL", l1: "Auer Rods · MPO / CD13/33", l2: "APL t(15;17) PML::RARA", l3: "STAT DIC Emergency!", l4: "NPM1 / FLT3 / RUNX1" },
            { x: 172, col: "#4338CA", bg: "#E0E7FF", name: "ALL & CLL", l1: "ALL: TdT+ · CD10/19 (Kids)", l2: "CLL: Mature lymphs +", l3: "SMUDGE CELLS (CD5+/19+)", l4: "Albumin prep fixes smudges" },
            { x: 324, col: "#0F766E", bg: "#E6F4F1", name: "MPNs (Ph−)", l1: "PV: ↑↑Hb/Hct · ↓EPO", l2: "ET: ↑↑Platelets (>450)", l3: "PMF: Teardrops + Dry Tap", l4: "JAK2 V617F / CALR / MPL" },
            { x: 476, col: "#B45309", bg: "#FEF3C7", name: "Myeloma & MDS", l1: "Myeloma: Rouleaux + CRAB", l2: "SPEP M-Spike · CD38/138", l3: "MDS: Ringed sideroblasts,", l4: "Pseudo-Pelger-Huët, dysplasia" },
          ].map((c) => (
            <g key={c.name}>
              <rect x={c.x} y="36" width="144" height="158" rx="10" fill="#FFFDF9" stroke={c.col} strokeWidth="1.8" />
              <rect x={c.x} y="36" width="144" height="28" rx="10" fill={c.bg} />
              <text x={c.x + 72} y="54" textAnchor="middle" fontSize="10.4" fontWeight="800" fill={c.col}>{c.name}</text>
              <text x={c.x + 72} y="82" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="#1F2937">{c.l1}</text>
              <text x={c.x + 72} y="102" textAnchor="middle" fontSize="9.1" fill="#1F2937">{c.l2}</text>
              <text x={c.x + 72} y="122" textAnchor="middle" fontSize="9.1" fontWeight="700" fill={c.col}>{c.l3}</text>
              <rect x={c.x + 7} y="140" width="130" height="44" rx="7" fill={c.bg} fillOpacity="0.65" />
              <text x={c.x + 72} y="166" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={c.col}>{c.l4}</text>
            </g>
          ))}
        </svg>
      );

    case "enterobacterales-biochem":
      return (
        <svg viewBox="0 0 640 210" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="22" fontSize="13" fontWeight="700" fill="#4338CA">
            Enterobacterales Traffic Light — MI905 TSI/LIA/IMViC, Stool Plates &amp; ESBL / CPE (mCIM/eCIM)
          </text>
          <rect x="20" y="35" width="292" height="118" rx="10" fill="#FFFDF9" stroke="#BE123C" strokeWidth="1.8" />
          <text x="166" y="54" textAnchor="middle" fontSize="11" fontWeight="800" fill="#BE123C">
            LACTOSE FERMENTERS (MAC Pink · A/A TSI)
          </text>
          <text x="34" y="74" fontSize="9.6" fontWeight="700" fill="#1F2937">• E. coli: IMViC ++−− (Indole+ · Spot Indole+ · β-hemol)</text>
          <text x="34" y="92" fontSize="9.6" fill="#9F1239">  E. coli O157:H7 = CLEAR on SMAC (Sorbitol−)!</text>
          <text x="34" y="110" fontSize="9.6" fontWeight="700" fill="#1F2937">• Klebsiella: IMViC −−++ · Mucoid · Non-motile · Urease+</text>
          <text x="34" y="128" fontSize="9.6" fill="#57534E">• Enterobacter / Citrobacter: Motile · AmpC inducible</text>

          <rect x="328" y="35" width="292" height="118" rx="10" fill="#FFFDF9" stroke="#4338CA" strokeWidth="1.8" />
          <text x="474" y="54" textAnchor="middle" fontSize="11" fontWeight="800" fill="#4338CA">
            NON-LACTOSE FERMENTERS (MAC Clear · K/A TSI)
          </text>
          <text x="342" y="74" fontSize="9.6" fontWeight="700" fill="#1F2937">• Salmonella: K/A + H₂S (black!) · Motile · LDC+ (LIA K/K)</text>
          <text x="342" y="92" fontSize="9.6" fontWeight="700" fill="#9F1239">• Shigella: K/A · NO H₂S · NO Gas · NON-motile (Urease−)</text>
          <text x="342" y="110" fontSize="9.6" fontWeight="700" fill="#1F2937">• Proteus: Swarming · Rapid Urease+ · PAD+ (LIA R/A!)</text>
          <text x="342" y="128" fontSize="9.6" fill="#57534E">• Yersinia enterocolitica: CIN bull&rsquo;s-eye · Motile 25°C ONLY!</text>

          <rect x="20" y="164" width="600" height="32" rx="7" fill="#E0E7FF" />
          <text x="320" y="184" textAnchor="middle" fontSize="10" fontWeight="800" fill="#312E81">
            All Enterobacterales = Oxidase (−), Nitrate (+), Glucose (+) · CPE Resistance: mCIM (+) = Carbapenemase · eCIM (+) = Metallo (NDM)!
          </text>
        </svg>
      );

    case "nonfermenters-fastidious":
      return (
        <svg viewBox="0 0 640 210" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="22" fontSize="13" fontWeight="700" fill="#4338CA">
            Non-Fermenters, Fastidious &amp; RG3 Zoonotic Gram-Negatives (MI905 Modules 3U3, 5U1, 7U1–2)
          </text>
          {[
            { x: 20, col: "#0F766E", bg: "#E6F4F1", name: "Non-Fermenters", l1: "P. aeruginosa: Ox+ · 42°C", l2: "Grape odor · Pyocyanin green", l3: "Acinetobacter: Ox− Non-motile", l4: "Stenotrophomonas: Ox− SXT!" },
            { x: 172, col: "#4338CA", bg: "#E0E7FF", name: "Neisseria & Morax.", l1: "GN Diplococci · Ox+ · CO₂", l2: "N. gonorrhoeae: Gluc ONLY", l3: "N. meningitidis: Gluc + Malt", l4: "M. catarrhalis: Asacc · Butyr+" },
            { x: 324, col: "#B45309", bg: "#FEF3C7", name: "Haemoph. & Curved", l1: "H. influenzae: Needs X + V", l2: "Satellites around S. aureus!", l3: "Campy: 42°C Microaer · Gull", l4: "Vibrio: TCBS yellow (cholera)" },
            { x: 476, col: "#9F1239", bg: "#FDECEF", name: "RG3 & Special Media", l1: "Brucella: Tiny GN coccobac.", l2: "Rapid Urease+ · RG3 BSC!", l3: "Francisella: Cysteine · RG3!", l4: "Legionella = BCYE · Bord = BG" },
          ].map((c) => (
            <g key={c.name}>
              <rect x={c.x} y="36" width="144" height="158" rx="10" fill="#FFFDF9" stroke={c.col} strokeWidth="1.8" />
              <rect x={c.x} y="36" width="144" height="28" rx="10" fill={c.bg} />
              <text x={c.x + 72} y="54" textAnchor="middle" fontSize="10" fontWeight="800" fill={c.col}>{c.name}</text>
              <text x={c.x + 72} y="82" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="#1F2937">{c.l1}</text>
              <text x={c.x + 72} y="102" textAnchor="middle" fontSize="8.9" fill="#57534E">{c.l2}</text>
              <text x={c.x + 72} y="124" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="#1F2937">{c.l3}</text>
              <rect x={c.x + 7} y="142" width="130" height="42" rx="7" fill={c.bg} fillOpacity="0.7" />
              <text x={c.x + 72} y="166" textAnchor="middle" fontSize="8.7" fontWeight="700" fill={c.col}>{c.l4}</text>
            </g>
          ))}
        </svg>
      );

    case "antibody-panel-detective":
      return (
        <svg viewBox="0 0 640 205" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="23" fontSize="13" fontWeight="700" fill="#9F1239">
            Detective Elimination Board — 5 Golden Steps to Solve ANY 11-Cell Antibody Panel!
          </text>
          {[
            { x: 20, step: "1. Check AC", desc: "Autocontrol 0 = AlloAb\nAC (+) = AutoAb or\nrecent transfusion!" },
            { x: 144, step: "2. Phase/Temp", desc: "IS/RT = Cold IgM\n37°C/AHG = Warm IgG\n(Clinically significant!)" },
            { x: 268, step: "3. Rule-Outs", desc: "Cross out antigens on\nHOMOZYGOUS 0 cells\n(Respect Dosage!)" },
            { x: 392, step: "4. Match & 3/3", desc: "Match remaining +\nVerify Rule of Three:\n≥3+ AND ≥3− cells!" },
            { x: 516, step: "5. Confirm", desc: "Type patient RBCs\n(MUST be Ag−!)\nSelected cells if dual" },
          ].map((s) => (
            <g key={s.step}>
              <rect x={s.x} y="40" width="112" height="114" rx="10" fill="#FFFDF9" stroke="#9F1239" strokeWidth="1.8" />
              <rect x={s.x} y="40" width="112" height="26" rx="10" fill="#FDECEF" />
              <text x={s.x + 56} y="57" textAnchor="middle" fontSize="10" fontWeight="800" fill="#9F1239">{s.step}</text>
              {s.desc.split("\n").map((l, i) => (
                <text key={i} x={s.x + 56} y={88 + i * 17} textAnchor="middle" fontSize="9" fill="#1F2937">{l}</text>
              ))}
            </g>
          ))}
          <rect x="20" y="166" width="600" height="28" rx="7" fill="#E6F4F1" />
          <text x="320" y="184" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0F766E">
            Panagglutination + AC (+)? Cold AutoAb → Prewarm 37°C / Rabbit Erythrocyte Stroma · Warm AutoAb → Autoadsorption / Alloadsorption + Eluate!
          </text>
        </svg>
      );

    case "crossmatch-massive-tx":
      return (
        <svg viewBox="0 0 640 205" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="23" fontSize="13" fontWeight="700" fill="#9F1239">
            Fast-Track ER Triage — CSA Z902 Electronic Crossmatch vs. AHG &amp; Emergency Uncrossmatched Release
          </text>
          {[
            { x: 20, col: "#0F766E", bg: "#E6F4F1", title: "Electronic / Computer XM", l1: "2 Concordant ABO/Rh results", l2: "Current Ab Screen NEGATIVE", l3: "NO history of clinically sig. Ab", l4: "Validated LIS checks ABO compat!" },
            { x: 225, col: "#B45309", bg: "#FEF3C7", title: "Full AHG Crossmatch", l1: "MANDATORY if current OR past", l2: "clinically significant antibody!", l3: "Select Ag-negative RBC units", l4: "Verify Check Cells if manual tube" },
            { x: 430, col: "#9F1239", bg: "#FDECEF", title: "ER Uncrossmatched / MTP", l1: "Female childbearing → O-NEG!", l2: "Adult male / >45F → O-POS OK", l3: "Emergency Plasma = Group AB!", l4: "MTP Ratio 1:1:1 · MD signs waiver" },
          ].map((c) => (
            <g key={c.title}>
              <rect x={c.x} y="38" width="190" height="154" rx="11" fill="#FFFDF9" stroke={c.col} strokeWidth="1.8" />
              <rect x={c.x} y="38" width="190" height="28" rx="11" fill={c.bg} />
              <text x={c.x + 95} y="56" textAnchor="middle" fontSize="10.4" fontWeight="800" fill={c.col}>{c.title}</text>
              <text x={c.x + 95} y="86" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#1F2937">{c.l1}</text>
              <text x={c.x + 95} y="108" textAnchor="middle" fontSize="9.4" fill="#1F2937">{c.l2}</text>
              <text x={c.x + 95} y="130" textAnchor="middle" fontSize="9.4" fill="#57534E">{c.l3}</text>
              <rect x={c.x + 8} y="144" width="174" height="36" rx="7" fill={c.bg} fillOpacity="0.65" />
              <text x={c.x + 95} y="166" textAnchor="middle" fontSize="9.1" fontWeight="700" fill={c.col}>{c.l4}</text>
            </g>
          ))}
        </svg>
      );

    case "liver-bilirubin-enzymes":
      return (
        <svg viewBox="0 0 640 210" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="22" fontSize="13" fontWeight="700" fill="#0F766E">
            Waste-Refinery Highway — Bilirubin Metabolism, Jaundice Patterns &amp; Hepatic vs. Pancreatic Enzymes
          </text>
          {[
            { x: 20, col: "#B45309", bg: "#FEF3C7", title: "PRE-HEPATIC (Hemolysis)", l1: "↑↑ Unconjugated (Indirect) Bili", l2: "Urine Bilirubin: NEGATIVE!", l3: "Urine Urobilinogen: ↑↑", l4: "Gilbert / Crigler-Najjar = ↓UGT" },
            { x: 225, col: "#9F1239", bg: "#FDECEF", title: "HEPATOCELLULAR (ALT/AST)", l1: "↑↑ ALT (liver-specific) & AST", l2: "AST:ALT > 2 = Alcoholic liver!", l3: "Both Unconj & Conj Bili ↑", l4: "↑ NH₃ (ice STAT!) · ↓ Albumin" },
            { x: 430, col: "#0F766E", bg: "#E6F4F1", title: "OBSTRUCTIVE & PANCREAS", l1: "↑↑ Conjugated Bili → DARK urine", l2: "Clay stools · Urobilinogen ↓/0", l3: "↑↑ ALP + ↑↑ GGT = Biliary!", l4: "LIPASE > Amylase for Pancreatitis" },
          ].map((c) => (
            <g key={c.title}>
              <rect x={c.x} y="36" width="190" height="122" rx="10" fill="#FFFDF9" stroke={c.col} strokeWidth="1.8" />
              <rect x={c.x} y="36" width="190" height="26" rx="10" fill={c.bg} />
              <text x={c.x + 95} y="53" textAnchor="middle" fontSize="9.8" fontWeight="800" fill={c.col}>{c.title}</text>
              <text x={c.x + 95} y="80" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#1F2937">{c.l1}</text>
              <text x={c.x + 95} y="100" textAnchor="middle" fontSize="9.2" fill="#1F2937">{c.l2}</text>
              <text x={c.x + 95} y="120" textAnchor="middle" fontSize="9.2" fill="#57534E">{c.l3}</text>
              <text x={c.x + 95} y="143" textAnchor="middle" fontSize="9.1" fontWeight="700" fill={c.col}>{c.l4}</text>
            </g>
          ))}
          <rect x="20" y="168" width="600" height="28" rx="7" fill="#E6F4F1" />
          <text x="320" y="186" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0F766E">
            Enzyme Kinetics &amp; Pre-Analytics: Protect Bilirubin from LIGHT! · Zero-Order ([S] &gt;&gt; Km) · Macroamylase = ↑Serum / Normal Urine!
          </text>
        </svg>
      );

    case "endocrine-tdm-tox":
      return (
        <svg viewBox="0 0 640 210" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="22" fontSize="13" fontWeight="700" fill="#0F766E">
            Thermostat Feedback Loops, TDM Trough/Peak Timing &amp; Canadian SI Toxicology
          </text>
          {[
            { x: 20, col: "#0F766E", bg: "#E6F4F1", title: "Thyroid & Calcium Loops", l1: "1° Hypo: ↑TSH · ↓Free T4", l2: "1° Hyper (Graves): ↓TSH · ↑FT4", l3: "1° HyperPTH: ↑PTH · ↑Ca · ↓PO₄", l4: "Trap: Biotin interferes w/ TSH!" },
            { x: 225, col: "#B45309", bg: "#FEF3C7", title: "Adrenal & TDM Windows", l1: "Cushing: ↑Cortisol (no dex sup)", l2: "Addison: ↓Cortisol · ↓Na · ↑K", l3: "TROUGH = Just before next dose", l4: "Vancomycin/Digoxin/Li (NO Li-Hep!)" },
            { x: 430, col: "#9F1239", bg: "#FDECEF", title: "Toxicology & Tumor Markers", l1: "Methanol / Ethylene Glycol:", l2: "↑↑ Osmolal Gap + ↑↑ Anion Gap!", l3: "Acetaminophen → NAC antidote", l4: "Markers MONITOR (not screen!)" },
          ].map((c) => (
            <g key={c.title}>
              <rect x={c.x} y="36" width="190" height="122" rx="10" fill="#FFFDF9" stroke={c.col} strokeWidth="1.8" />
              <rect x={c.x} y="36" width="190" height="26" rx="10" fill={c.bg} />
              <text x={c.x + 95} y="53" textAnchor="middle" fontSize="10" fontWeight="800" fill={c.col}>{c.title}</text>
              <text x={c.x + 95} y="80" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#1F2937">{c.l1}</text>
              <text x={c.x + 95} y="100" textAnchor="middle" fontSize="9.2" fill="#1F2937">{c.l2}</text>
              <text x={c.x + 95} y="120" textAnchor="middle" fontSize="9.2" fill="#57534E">{c.l3}</text>
              <text x={c.x + 95} y="143" textAnchor="middle" fontSize="9.1" fontWeight="700" fill={c.col}>{c.l4}</text>
            </g>
          ))}
          <rect x="20" y="168" width="600" height="28" rx="7" fill="#FEF3C7" />
          <text x="320" y="186" textAnchor="middle" fontSize="10" fontWeight="800" fill="#92400E">
            2026 Canada SI: Corrected Ca = Ca + 0.02×(40 − Alb g/L) · Ionized Ca = Gold Standard · Ethanol swab contaminates blood alcohol!
          </text>
        </svg>
      );

    case "coag-cascade-highways":
      return (
        <svg viewBox="0 0 640 215" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="22" fontSize="13" fontWeight="700" fill="#B45309">
            Two Highways Merging at Factor X — Primary Plug, Coagulation Cascade &amp; Anticoagulants
          </text>
          <rect x="20" y="34" width="186" height="92" rx="10" fill="#E0E7FF" stroke="#4338CA" strokeWidth="1.8" />
          <text x="113" y="52" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#312E81">INTRINSIC (aPTT)</text>
          <text x="113" y="72" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#1F2937">XII → XI → IX → VIII</text>
          <text x="113" y="92" textAnchor="middle" fontSize="9.2" fill="#312E81">Monitored by: aPTT / Anti-Xa</text>
          <text x="113" y="110" textAnchor="middle" fontSize="9" fontWeight="700" fill="#4338CA">UFH boosts Antithrombin (AT)!</text>

          <rect x="434" y="34" width="186" height="92" rx="10" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.8" />
          <text x="527" y="52" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#92400E">EXTRINSIC (PT / INR)</text>
          <text x="527" y="72" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#1F2937">Tissue Factor + VII</text>
          <text x="527" y="92" textAnchor="middle" fontSize="9.2" fill="#92400E">Shortest half-life (~6h)!</text>
          <text x="527" y="110" textAnchor="middle" fontSize="9" fontWeight="700" fill="#B45309">Warfarin blocks Vit K: 2, 7, 9, 10</text>

          <path d="M 206 80 L 238 96" stroke="#4338CA" strokeWidth="2.5" />
          <path d="M 434 80 L 402 96" stroke="#B45309" strokeWidth="2.5" />

          <rect x="238" y="44" width="164" height="106" rx="11" fill="#FDECEF" stroke="#9F1239" strokeWidth="2" />
          <text x="320" y="64" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#9F1239">COMMON HIGHWAY</text>
          <text x="320" y="84" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#1F2937">X + V → II (Thrombin)</text>
          <text x="320" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1F2937">I (Fibrinogen) → Fibrin</text>
          <text x="320" y="120" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#9F1239">+ Factor XIII (Cross-link!)</text>
          <text x="320" y="138" textAnchor="middle" fontSize="8.8" fill="#57534E">XIII def: Normal PT/aPTT · 5M Urea!</text>

          <rect x="20" y="162" width="600" height="40" rx="8" fill="#E6F4F1" stroke="#0F766E" />
          <text x="320" y="179" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#0F766E">
            Primary Hemostasis: vWF glues GpIb (Bernard-Soulier = giant PLT, ↓Ristocetin) · Fibrinogen links GpIIb/IIIa (Glanzmann)
          </text>
          <text x="320" y="195" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#1F2937">
            Light-Blue 3.2% Na Citrate = Exact 9:1 ratio (adjust citrate if Hct &gt; 0.55 L/L!) · Protein C + S inactivate Va &amp; VIIIa!
          </text>
        </svg>
      );

    case "mixing-study-doacs":
      return (
        <svg viewBox="0 0 640 210" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="22" fontSize="12.5" fontWeight="700" fill="#B45309">
            1:1 Mixing Study Detective Tree — Factor Deficiency vs. Inhibitors, DIC, HIT &amp; 2026 DOACs
          </text>
          {[
            { x: 16, col: "#0F766E", bg: "#E6F4F1", title: "1:1 Mix CORRECTS", l1: "Immediate: Normal", l2: "2h 37°C: Stays Normal", l3: "FACTOR DEFICIENCY", l4: "30–50% factor corrects!" },
            { x: 170, col: "#B45309", bg: "#FEF3C7", title: "Corrects → PROLONGS", l1: "Immediate: Normal", l2: "2h 37°C: PROLONGED", l3: "Factor VIII Inhibitor", l4: "Time & Temp-Dep. IgG" },
            { x: 324, col: "#9F1239", bg: "#FDECEF", title: "NO Correction (Immed)", l1: "Immed: Still Prolonged", l2: "Confirm: dRVVT + High PL", l3: "Lupus Anticoagulant", l4: "Paradox: THROMBOSIS!" },
            { x: 478, col: "#4338CA", bg: "#E0E7FF", title: "DIC · HIT · DOACs", l1: "DIC: ↑PT/aPTT/DD ↓PLT", l2: "HIT: >50% PLT drop (4Ts)", l3: "DOACs (Riva/Apix/Dabig)", l4: "False (+) LA & ↓Factors" },
          ].map((c) => (
            <g key={c.title}>
              <rect x={c.x} y="36" width="146" height="158" rx="10" fill="#FFFDF9" stroke={c.col} strokeWidth="1.8" />
              <rect x={c.x} y="36" width="146" height="28" rx="10" fill={c.bg} />
              <text x={c.x + 73} y="54" textAnchor="middle" fontSize="9.3" fontWeight="800" fill={c.col}>{c.title}</text>
              <text x={c.x + 73} y="82" textAnchor="middle" fontSize="8.5" fill="#1F2937">{c.l1}</text>
              <text x={c.x + 73} y="102" textAnchor="middle" fontSize="8.5" fill="#1F2937">{c.l2}</text>
              <text x={c.x + 73} y="126" textAnchor="middle" fontSize="8.9" fontWeight="800" fill={c.col}>{c.l3}</text>
              <rect x={c.x + 6} y="142" width="134" height="42" rx="7" fill={c.bg} fillOpacity="0.65" />
              <text x={c.x + 73} y="166" textAnchor="middle" fontSize="8.3" fontWeight="700" fill={c.col}>{c.l4}</text>
            </g>
          ))}
        </svg>
      );

    case "cbs-components-storage":
      return (
        <svg viewBox="0 0 640 210" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="22" fontSize="13" fontWeight="700" fill="#9F1239">
            Canadian Blood Services (CBS 2026) &amp; CSA Z902 Cold-Chain Storage, Expiry &amp; QC Vault
          </text>
          {[
            { x: 20, col: "#9F1239", bg: "#FDECEF", title: "LR-RBCs (SAGM)", l1: "Store: 1–6°C · 42 Days", l2: "Transport: 1–10°C", l3: "CSA Z902 IRRADIATED:", l4: "14d post-irr OR 28d from coll!" },
            { x: 172, col: "#B45309", bg: "#FEF3C7", title: "PR Platelets (2026!)", l1: "Store: 20–24°C AGITATED", l2: "CBS INTERCEPT (Psoralen):", l3: "7-DAY Shelf Life · pH ≥ 6.2", l4: "NO extra irradiation needed!" },
            { x: 324, col: "#0F766E", bg: "#E6F4F1", title: "Frozen Plasma (FP)", l1: "Store: ≤ −18°C (1 Year)", l2: "Thaw 30–37°C → 1–6°C:", l3: "24h (5d thawed plasma)", l4: "Universal Donor = Group AB!" },
            { x: 476, col: "#4338CA", bg: "#E0E7FF", title: "Cryoprecipitate", l1: "Store: ≤ −18°C (1 Year)", l2: "Thawed: 20–24°C (4–6h!)", l3: "Contains: Fibrinogen, VIII,", l4: "vWF, XIII (QC ≥150 mg Fib!)" },
          ].map((c) => (
            <g key={c.title}>
              <rect x={c.x} y="36" width="144" height="158" rx="10" fill="#FFFDF9" stroke={c.col} strokeWidth="1.8" />
              <rect x={c.x} y="36" width="144" height="28" rx="10" fill={c.bg} />
              <text x={c.x + 72} y="54" textAnchor="middle" fontSize="9.8" fontWeight="800" fill={c.col}>{c.title}</text>
              <text x={c.x + 72} y="82" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1F2937">{c.l1}</text>
              <text x={c.x + 72} y="102" textAnchor="middle" fontSize="9" fill="#1F2937">{c.l2}</text>
              <text x={c.x + 72} y="124" textAnchor="middle" fontSize="9" fontWeight="700" fill={c.col}>{c.l3}</text>
              <rect x={c.x + 6} y="140" width="132" height="44" rx="7" fill={c.bg} fillOpacity="0.65" />
              <text x={c.x + 72} y="166" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={c.col}>{c.l4}</text>
            </g>
          ))}
        </svg>
      );

    case "transfusion-reactions-ttiss":
      return (
        <svg viewBox="0 0 640 212" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="22" fontSize="13" fontWeight="700" fill="#9F1239">
            STOP-Transfusion Emergency Triage — AHTR, TRALI, TACO, Septic, Anaphylactic &amp; Canadian TTISS
          </text>
          <rect x="20" y="32" width="600" height="28" rx="8" fill="#9F1239" />
          <text x="320" y="50" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#FFFFFF">
            STEP 1: STOP TRANSFUSION · KEEP IV OPEN WITH 0.9% SALINE · STEP 2: CLERICAL CHECK + HEMOLYSIS CHECK + POST-TX DAT!
          </text>
          {[
            { x: 20, col: "#9F1239", bg: "#FDECEF", title: "AHTR vs. DHTR", l1: "AHTR: ABO error → Clerical!", l2: "Pink plasma + DAT(+) + DIC", l3: "DHTR: Anti-Jkᵃ (5–14d post)", l4: "DAT(+) · Mixed-field · ↓Hb" },
            { x: 172, col: "#4338CA", bg: "#E0E7FF", title: "TRALI vs. TACO", l1: "TRALI: Donor HLA/HNA Ab", l2: "Hypoxemia + HYPOTENSION!", l3: "TACO: Volume overload ↑BNP", l4: "HYPERTENSION → Diuretics!" },
            { x: 324, col: "#B45309", bg: "#FEF3C7", title: "Septic & FNHTR", l1: "Septic: Rigors/Shock (PLT!)", l2: "Gram stain + Blood Cultures!", l3: "FNHTR: ↑Temp ≥1°C (Cytokines)", l4: "Prevented by Leukoreduction!" },
            { x: 476, col: "#0F766E", bg: "#E6F4F1", title: "Allergic / TTISS", l1: "Mild Urticaria: Antihistamine", l2: "Anaphylaxis: Anti-IgA (IgA def)", l3: "Give WASHED / IgA-def units!", l4: "Report severe events → TTISS" },
          ].map((c) => (
            <g key={c.title}>
              <rect x={c.x} y="68" width="144" height="132" rx="10" fill="#FFFDF9" stroke={c.col} strokeWidth="1.8" />
              <rect x={c.x} y="68" width="144" height="24" rx="10" fill={c.bg} />
              <text x={c.x + 72} y="84" textAnchor="middle" fontSize="9.8" fontWeight="800" fill={c.col}>{c.title}</text>
              <text x={c.x + 72} y="108" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#1F2937">{c.l1}</text>
              <text x={c.x + 72} y="128" textAnchor="middle" fontSize="8.8" fill="#1F2937">{c.l2}</text>
              <text x={c.x + 72} y="152" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={c.col}>{c.l3}</text>
              <text x={c.x + 72} y="172" textAnchor="middle" fontSize="8.7" fill="#57534E">{c.l4}</text>
            </g>
          ))}
        </svg>
      );

    case "anaerobes-ast-clsi":
      return (
        <svg viewBox="0 0 640 210" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="22" fontSize="13" fontWeight="700" fill="#4338CA">
            Oxygen-Free Vault &amp; CLSI M100 Susceptibility — Anaerobes (MI905 M8) &amp; Kirby-Bauer / MIC
          </text>
          <rect x="20" y="36" width="294" height="122" rx="10" fill="#FFFDF9" stroke="#4338CA" strokeWidth="1.8" />
          <text x="167" y="55" textAnchor="middle" fontSize="10.8" fontWeight="800" fill="#4338CA">
            Obligate Anaerobes (REJECT Swabs &amp; Sputum!)
          </text>
          <text x="32" y="75" fontSize="9.4" fontWeight="700" fill="#1F2937">• B. fragilis: BBE BLACK (&gt;20% Bile+) · K-R, V-R, C-R</text>
          <text x="32" y="93" fontSize="9.4" fontWeight="700" fill="#9F1239">• C. perfringens: Boxcar GPB · DOUBLE-ZONE β-hemol. · Nagler+</text>
          <text x="32" y="111" fontSize="9.4" fontWeight="700" fill="#0F766E">• C. difficile: 2-Step GDH + Toxin A/B (reflex NAAT!)</text>
          <text x="32" y="129" fontSize="9.2" fill="#57534E">• KVLB selects Bacteroides/Prevotella · Pea = GP anaerobes</text>
          <text x="32" y="146" fontSize="9.2" fill="#57534E">• Actinomyces: Molar-tooth colony + Sulfur granules (non-AF)</text>

          <rect x="328" y="36" width="292" height="122" rx="10" fill="#FFFDF9" stroke="#0F766E" strokeWidth="1.8" />
          <text x="474" y="55" textAnchor="middle" fontSize="10.8" fontWeight="800" fill="#0F766E">
            CLSI M100 AST Standardization Rules
          </text>
          <text x="340" y="75" fontSize="9.4" fontWeight="700" fill="#1F2937">• Inoculum: 0.5 McFarland (1.5 × 10⁸ CFU/mL) on MHA</text>
          <text x="340" y="93" fontSize="9.4" fill="#1F2937">• Too HEAVY inoculum → Falsely SMALL zone (False R!)</text>
          <text x="340" y="111" fontSize="9.4" fill="#1F2937">• MHA depth 4 mm · Ambient 35°C (CO₂ lowers pH → ↓Macrolide!)</text>
          <text x="340" y="129" fontSize="9.4" fontWeight="700" fill="#9F1239">• D-Zone (+) = Inducible Clindamycin R (Report R!)</text>
          <text x="340" y="146" fontSize="9.2" fill="#57534E">• MIC = Lowest conc. with NO visible growth (BMD / E-test)</text>

          <rect x="20" y="168" width="600" height="28" rx="7" fill="#FEF3C7" />
          <text x="320" y="186" textAnchor="middle" fontSize="10" fontWeight="800" fill="#92400E">
            Anaerobic Indicator Strip (Methylene Blue / Resazurin): Colorless = O₂-FREE OK · Blue/Pink = Oxygen Leak → Reject Jar!
          </text>
        </svg>
      );

    case "myco-tb-fungi":
      return (
        <svg viewBox="0 0 640 210" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="22" fontSize="13" fontWeight="700" fill="#4338CA">
            CL3 TB Vault &amp; Clinical Mycology — Acid-Fast Bacilli, Candida auris IPC &amp; Thermal Dimorphics
          </text>
          <rect x="20" y="36" width="292" height="122" rx="10" fill="#FDECEF" stroke="#9F1239" strokeWidth="1.8" />
          <text x="166" y="55" textAnchor="middle" fontSize="10.8" fontWeight="800" fill="#9F1239">
            Mycobacteriology (MTBC = PHAC CL3!)
          </text>
          <text x="32" y="75" fontSize="9.4" fontWeight="700" fill="#1F2937">• Digest/Decontam: NALC (mucolytic) + NaOH (kills flora)</text>
          <text x="32" y="93" fontSize="9.4" fontWeight="700" fill="#9F1239">• Screen: Auramine-Rhodamine Fluor → Confirm ZN / Kinyoun</text>
          <text x="32" y="111" fontSize="9.4" fill="#1F2937">• Culture: Liquid MGIT (fast, 1–2w) + Solid LJ (buff rough)</text>
          <text x="32" y="129" fontSize="9.4" fontWeight="700" fill="#0F766E">• MTBC: Niacin+ · Nitrate+ · Heat-Stable Cat (−) · GeneXpert rpoB!</text>
          <text x="32" y="147" fontSize="9.1" fill="#57534E">• Runyon: I Photo (M. kansasii/marinum) · II Scoto · III MAC · IV Rapid</text>

          <rect x="328" y="36" width="292" height="122" rx="10" fill="#E6F4F1" stroke="#0F766E" strokeWidth="1.8" />
          <text x="474" y="55" textAnchor="middle" fontSize="10.8" fontWeight="800" fill="#0F766E">
            Clinical Mycology (MI905 M4 &amp; 2026 IPC)
          </text>
          <text x="340" y="75" fontSize="9.4" fontWeight="700" fill="#1F2937">• C. albicans: Germ Tube (+) + Cornmeal Chlamydospores</text>
          <text x="340" y="93" fontSize="9.4" fontWeight="700" fill="#9F1239">• Candida auris (2026 IPC!): MDR yeast → Immediate Isolation!</text>
          <text x="340" y="111" fontSize="9.4" fill="#1F2937">• Cryptococcus: Capsule (India Ink/CrAg+) · Urease+ · Birdseed brown</text>
          <text x="340" y="129" fontSize="9.4" fill="#1F2937">• Aspergillus (45° septate) vs. Mucorales (90° ribbon aseptate!)</text>
          <text x="340" y="147" fontSize="9.2" fontWeight="700" fill="#0F766E">• Dimorphics: &ldquo;Mold in Cold (25°C), Yeast in Heat (37°C)&rdquo;</text>

          <rect x="20" y="168" width="600" height="28" rx="7" fill="#FEF3C7" />
          <text x="320" y="186" textAnchor="middle" fontSize="10" fontWeight="800" fill="#92400E">
            Safety Alert: NEVER open suspect Coccidioides (barrel arthroconidia) or Histoplasma mold plates outside a Class II BSC!
          </text>
        </svg>
      );

    case "parasitology-malaria-virology":
      return (
        <svg viewBox="0 0 640 210" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="22" fontSize="13" fontWeight="700" fill="#4338CA">
            STAT Malaria Radar, SAF O&amp;P Microscopy &amp; Canadian Diagnostic Virology
          </text>
          {[
            { x: 20, col: "#9F1239", bg: "#FDECEF", title: "STAT Malaria (CRITICAL!)", l1: "THICK = Screen (dehemoglobinized)", l2: "THIN = Species + % Parasitemia!", l3: "P. falciparum: Multi rings, appliqué,", l4: "BANANA gametocytes (Call STAT!)" },
            { x: 225, col: "#B45309", bg: "#FEF3C7", title: "O&P Stool & Blood Clues", l1: "SAF Fixative → Trichrome / Conc.", l2: "Giardia: Pear &ldquo;falling leaf&rdquo; troph", l3: "E. histolytica: Ingested RBCs (≤4 nuc)", l4: "Cryptosporidium = Modified AFB (+)" },
            { x: 430, col: "#0F766E", bg: "#E6F4F1", title: "Diagnostic Virology", l1: "VTM Swab (NO calcium alginate!)", l2: "HIV 4th-Gen Ag/Ab + HIV-1/2 Diff", l3: "HBV: HBsAg+ Active · Anti-HBs Imm", l4: "Anti-HBc IgM = Window Period!" },
          ].map((c) => (
            <g key={c.title}>
              <rect x={c.x} y="36" width="190" height="122" rx="10" fill="#FFFDF9" stroke={c.col} strokeWidth="1.8" />
              <rect x={c.x} y="36" width="190" height="26" rx="10" fill={c.bg} />
              <text x={c.x + 95} y="53" textAnchor="middle" fontSize="9.9" fontWeight="800" fill={c.col}>{c.title}</text>
              <text x={c.x + 95} y="80" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="#1F2937">{c.l1}</text>
              <text x={c.x + 95} y="100" textAnchor="middle" fontSize="9.1" fill="#1F2937">{c.l2}</text>
              <text x={c.x + 95} y="120" textAnchor="middle" fontSize="9.1" fill="#57534E">{c.l3}</text>
              <text x={c.x + 95} y="143" textAnchor="middle" fontSize="9.1" fontWeight="700" fill={c.col}>{c.l4}</text>
            </g>
          ))}
          <rect x="20" y="168" width="600" height="28" rx="7" fill="#E0E7FF" />
          <text x="320" y="186" textAnchor="middle" fontSize="10" fontWeight="800" fill="#312E81">
            Classic Distinctions: P. vivax/ovale = Enlarged RBC + Schüffner&rsquo;s dots · Babesia = Maltese Cross tetrads (NO pigment!) · Enterobius = Scotch Tape!
          </text>
        </svg>
      );

    case "maldi-pcr-workflow":
      return (
        <svg viewBox="0 0 640 212" className="w-full h-auto rounded-xl bg-[#FAF7F2] dark:bg-slate-900 border border-[#E6DDD0] dark:border-slate-700 p-2">
          <text x="20" y="22" fontSize="12.5" fontWeight="700" fill="#4338CA">
            Protein Barcode Scanner (MALDI-TOF MS) &amp; One-Way Molecular PCR Cleanroom
          </text>
          <rect x="16" y="36" width="298" height="124" rx="10" fill="#FFFDF9" stroke="#4338CA" strokeWidth="1.8" />
          <text x="165" y="54" textAnchor="middle" fontSize="10.4" fontWeight="800" fill="#4338CA">
            MALDI-TOF MS (Laser + Ribosomal Proteins)
          </text>
          <text x="26" y="74" fontSize="8.9" fill="#1F2937">• Matches mass/charge (m/z) spectrum in seconds</text>
          <text x="26" y="93" fontSize="8.9" fontWeight="700" fill="#B45309">• MisID #1: E. coli vs. Shigella → Confirm Biochem</text>
          <text x="26" y="112" fontSize="8.9" fontWeight="700" fill="#B45309">• MisID #2: S. pneumo vs. S. mitis → Optochin/Bile</text>
          <text x="26" y="132" fontSize="8.9" fontWeight="700" fill="#9F1239">• SAFETY STOP: NEVER spot RG3 (Brucella,</text>
          <text x="26" y="147" fontSize="8.8" fontWeight="700" fill="#9F1239">  Francisella, B. anthracis) on MALDI target plate!</text>

          <rect x="326" y="36" width="298" height="124" rx="10" fill="#FFFDF9" stroke="#0F766E" strokeWidth="1.8" />
          <text x="475" y="54" textAnchor="middle" fontSize="10.4" fontWeight="800" fill="#0F766E">
            Real-Time PCR &amp; Unidirectional Workflow
          </text>
          <text x="336" y="74" fontSize="8.9" fontWeight="800" fill="#0F766E">Room 1 (Reagents) → Room 2 (Extract) → Room 3 (Amp)</text>
          <text x="336" y="93" fontSize="8.9" fill="#1F2937">• NEVER carry amplicons, gowns, or tips backward</text>
          <text x="336" y="112" fontSize="8.9" fontWeight="700" fill="#1F2937">• LOWER Ct value = HIGHER starting target load</text>
          <text x="336" y="132" fontSize="8.9" fill="#1F2937">• Internal Control fail = PCR Inhibition (re-extract)</text>
          <text x="336" y="147" fontSize="8.8" fontWeight="700" fill="#9F1239">• NTC Positive = Amplicon Contamination (HOLD!)</text>

          <rect x="16" y="170" width="608" height="28" rx="7" fill="#E6F4F1" />
          <text x="320" y="188" textAnchor="middle" fontSize="9.6" fontWeight="800" fill="#0F766E">
            2026 Canadian Molecular Lab: Always use filter tips, directional airflow &amp; 10% bleach / UV amplicon control!
          </text>
        </svg>
      );

    default:
      return null;
  }
}

export function AnalogyCardView({
  card,
  highlighted = false,
  bookmarkKey,
}: {
  card: AnalogyCard;
  highlighted?: boolean;
  bookmarkKey?: string;
}) {
  const { state, toggleBookmark } = useProgress();
  const isPinned = bookmarkKey ? (state.bookmarks ?? []).includes(bookmarkKey) : false;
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
        <div className="flex items-center gap-1.5 shrink-0">
          {bookmarkKey && (
            <button
              type="button"
              onClick={() => toggleBookmark(bookmarkKey)}
              title={isPinned ? "Remove bookmark" : "Pin analogy for quick review"}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                isPinned
                  ? "bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-900/40 dark:text-amber-200"
                  : "warm-subtle text-[#57534E] hover:border-amber-400"
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isPinned ? "fill-amber-500 text-amber-600" : ""}`} />
              {isPinned ? "Pinned" : "Pin"}
            </button>
          )}
          <ReadAloudButton text={speechBody} compact />
        </div>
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

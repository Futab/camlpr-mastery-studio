import type { DisciplineId, Question } from "@/types/portal";
import { READY_MODULES } from "@/data/modules";
import { DIAGNOSTIC_QUESTIONS } from "./diagnostic";
import { RECALL_VAULT_QUESTIONS } from "./recallVault";
import { CHECKPOINT_EXTRA_QUESTIONS } from "./checkpoints";
import { PHASE3_MOCK_EXTRA_QUESTIONS } from "./phase3Mocks";
import { PHASE4_MOCK_EXTRA_QUESTIONS } from "./phase4Mocks";
import { CAPSTONE_MOCK_EXTRA_QUESTIONS } from "./capstoneMocks";

export interface CheckpointMockMeta {
  id: string;
  discipline: DisciplineId | "all";
  title: string;
  subtitle: string;
  minutesAllowed: number;
  questions: Question[];
  badge?: string;
}

export function getAllVerifiedQuestions(): Question[] {
  const map = new Map<string, Question>();
  for (const q of [
    ...DIAGNOSTIC_QUESTIONS,
    ...RECALL_VAULT_QUESTIONS,
    ...CHECKPOINT_EXTRA_QUESTIONS,
    ...PHASE3_MOCK_EXTRA_QUESTIONS,
    ...PHASE4_MOCK_EXTRA_QUESTIONS,
    ...CAPSTONE_MOCK_EXTRA_QUESTIONS,
    ...READY_MODULES.flatMap((m) => m.questions),
  ]) {
    map.set(q.id, q);
  }
  return Array.from(map.values());
}

function buildDisciplineSet(discipline: DisciplineId, sources: Question[], limit: number): Question[] {
  const combined: Question[] = [];
  const seen = new Set<string>();
  for (const q of sources) {
    if (q.discipline !== discipline) continue;
    if (!seen.has(q.id)) {
      seen.add(q.id);
      combined.push(q);
    }
    if (combined.length === limit) break;
  }
  return combined;
}

function buildDisciplineCheckpoint(discipline: DisciplineId): Question[] {
  const cpExtra = CHECKPOINT_EXTRA_QUESTIONS.filter((q) => q.discipline === discipline);
  const mod2 = READY_MODULES.filter((m) => m.discipline === discipline && m.order === 2).flatMap((m) => m.questions);
  const mod1 = READY_MODULES.filter((m) => m.discipline === discipline && m.order === 1).flatMap((m) => m.questions);
  const recalls = RECALL_VAULT_QUESTIONS.filter((q) => q.discipline === discipline);
  const diag = DIAGNOSTIC_QUESTIONS.filter((q) => q.discipline === discipline);
  return buildDisciplineSet(discipline, [...cpExtra, ...mod2, ...mod1, ...recalls, ...diag], 50);
}

function buildFullTimedMock(discipline: DisciplineId): Question[] {
  if (discipline === "hematology" || discipline === "transfusion") {
    // Prioritize 20 Phase 4 Mock-Exclusive + 15 Mod 6 + 15 Mod 5 + 5 Mod 4 + 5 Mod 3 = exact 60-Q / 60-min Authentic CAMLPR Field Exam!
    const p4Extra = PHASE4_MOCK_EXTRA_QUESTIONS.filter((q) => q.discipline === discipline);
    const mod6 = READY_MODULES.filter((m) => m.discipline === discipline && m.order === 6).flatMap((m) => m.questions);
    const mod5 = READY_MODULES.filter((m) => m.discipline === discipline && m.order === 5).flatMap((m) => m.questions);
    const mod4 = READY_MODULES.filter((m) => m.discipline === discipline && m.order === 4).flatMap((m) => m.questions).slice(0, 5);
    const mod3 = READY_MODULES.filter((m) => m.discipline === discipline && m.order === 3).flatMap((m) => m.questions).slice(0, 5);
    const recalls = RECALL_VAULT_QUESTIONS.filter((q) => q.discipline === discipline);
    return buildDisciplineSet(discipline, [...p4Extra, ...mod6, ...mod5, ...mod4, ...mod3, ...recalls], 60);
  }
  // Prioritize 20 Phase 3 Mock-Exclusive + 15 Mod 4 + 15 Mod 3 + 10 Recalls/Mod 1-2 = exact 60-Q / 60-min Authentic CAMLPR Field Exam!
  const p3Extra = PHASE3_MOCK_EXTRA_QUESTIONS.filter((q) => q.discipline === discipline);
  const mod4 = READY_MODULES.filter((m) => m.discipline === discipline && m.order === 4).flatMap((m) => m.questions);
  const mod3 = READY_MODULES.filter((m) => m.discipline === discipline && m.order === 3).flatMap((m) => m.questions);
  const recalls = RECALL_VAULT_QUESTIONS.filter((q) => q.discipline === discipline);
  const cpExtra = CHECKPOINT_EXTRA_QUESTIONS.filter((q) => q.discipline === discipline);
  return buildDisciplineSet(discipline, [...p3Extra, ...mod4, ...mod3, ...recalls, ...cpExtra], 60);
}

function interleaveFourDisciplines(
  chem: Question[],
  heme: Question[],
  micro: Question[],
  trans: Question[]
): Question[] {
  const out: Question[] = [];
  const seen = new Set<string>();
  const buckets = [chem, heme, micro, trans];
  const maxLen = Math.max(chem.length, heme.length, micro.length, trans.length);
  for (let i = 0; i < maxLen; i++) {
    for (const b of buckets) {
      const q = b[i];
      if (q && !seen.has(q.id)) {
        seen.add(q.id);
        out.push(q);
      }
    }
  }
  return out;
}

function getModQs(modId: string): Question[] {
  return READY_MODULES.find((m) => m.id === modId)?.questions ?? [];
}

function buildIntegratedCapstone(blockIndex: 0 | 1 | 2 | 3): Question[] {
  const capByDisc = (d: DisciplineId) =>
    CAPSTONE_MOCK_EXTRA_QUESTIONS.filter((q) => q.discipline === d).slice(
      blockIndex * 5,
      blockIndex * 5 + 5
    );

  if (blockIndex === 0) {
    // Capstone #5: 5 cap + 10 Mod 7 per discipline = 60 unique Qs (15x4)
    return interleaveFourDisciplines(
      [...capByDisc("chemistry"), ...getModQs("cc-7").slice(0, 10)],
      [...capByDisc("hematology"), ...getModQs("hm-7").slice(0, 10)],
      [...capByDisc("microbiology"), ...getModQs("mb-7").slice(0, 10)],
      [...capByDisc("transfusion"), ...getModQs("tm-7").slice(0, 10)]
    );
  }
  if (blockIndex === 1) {
    // Capstone #6: 5 cap + 10 Mod 8 per discipline = 60 unique Qs (15x4)
    return interleaveFourDisciplines(
      [...capByDisc("chemistry"), ...getModQs("cc-8").slice(0, 10)],
      [...capByDisc("hematology"), ...getModQs("hm-8").slice(0, 10)],
      [...capByDisc("microbiology"), ...getModQs("mb-8").slice(0, 10)],
      [...capByDisc("transfusion"), ...getModQs("tm-8").slice(0, 10)]
    );
  }
  if (blockIndex === 2) {
    // Capstone #7: 5 cap + remaining 5 Mod 7 + 5 Mod 8 (or Mod 9 for Micro) = 60 unique Qs (15x4)
    return interleaveFourDisciplines(
      [...capByDisc("chemistry"), ...getModQs("cc-7").slice(10, 15), ...getModQs("cc-8").slice(10, 15)],
      [...capByDisc("hematology"), ...getModQs("hm-7").slice(10, 15), ...getModQs("hm-8").slice(10, 15)],
      [...capByDisc("microbiology"), ...getModQs("mb-9").slice(0, 10)],
      [...capByDisc("transfusion"), ...getModQs("tm-7").slice(10, 15), ...getModQs("tm-8").slice(10, 15)]
    );
  }
  // Capstone #8 (Grand Finale): 5 cap + 10 Week 3/Final Synthesis per discipline = 60 unique Qs (15x4)
  return interleaveFourDisciplines(
    [...capByDisc("chemistry"), ...getModQs("cc-5").slice(0, 5), ...getModQs("cc-6").slice(0, 5)],
    [...capByDisc("hematology"), ...getModQs("hm-5").slice(0, 5), ...getModQs("hm-6").slice(0, 5)],
    [...capByDisc("microbiology"), ...getModQs("mb-10").slice(0, 10)],
    [...capByDisc("transfusion"), ...getModQs("tm-5").slice(0, 5), ...getModQs("tm-6").slice(0, 5)]
  );
}

export const CAPSTONE_INTEGRATED_MOCKS: CheckpointMockMeta[] = [
  {
    id: "capstone-integrated-5",
    discipline: "all",
    badge: "Integrated Capstone #5 · 4 Disciplines · 60 Qs / 60 min",
    title: "Integrated CAMLPR Capstone Mock A — All 4 Disciplines",
    subtitle:
      "Balanced 15×4 full-bundle dress rehearsal: Liver/Bilirubin/Enzymes, Primary & Secondary Hemostasis/Anticoagulants, Anaerobes & CLSI M100 AST, CBS 2026 Components/Irradiation + Integrated Cases.",
    minutesAllowed: 60,
    questions: buildIntegratedCapstone(0),
  },
  {
    id: "capstone-integrated-6",
    discipline: "all",
    badge: "Integrated Capstone #6 · 4 Disciplines · 60 Qs / 60 min",
    title: "Integrated CAMLPR Capstone Mock B — All 4 Disciplines",
    subtitle:
      "Balanced 15×4 full-bundle dress rehearsal: Endocrinology/TDM/Tox/Markers, Mixing Studies/DIC/HIT/DOACs, Mycobacteriology CL3 & Mycology (Candida auris), Transfusion Reactions & TTISS.",
    minutesAllowed: 60,
    questions: buildIntegratedCapstone(1),
  },
  {
    id: "capstone-integrated-7",
    discipline: "all",
    badge: "Integrated Capstone #7 · 4 Disciplines · 60 Qs / 60 min",
    title: "Integrated CAMLPR Capstone Mock C — All 4 Disciplines",
    subtitle:
      "Balanced 15×4 high-difficulty exam block: Pancreas/Calcium-PTH/Biotin, Coag & Thrombophilia Traps, STAT Malaria Thick/Thin + SAF O&P + HIV/HBV/HCV Virology, and AIHA/HDFN/Cold-Chain QC.",
    minutesAllowed: 60,
    questions: buildIntegratedCapstone(2),
  },
  {
    id: "capstone-integrated-8",
    discipline: "all",
    badge: "Integrated Capstone #8 · Grand Finale · 60 Qs / 60 min",
    title: "Integrated CAMLPR Capstone Mock D — Jan 25 Grand Finale",
    subtitle:
      "Final 15×4 Canadian 2026 CAMLPR dress rehearsal: Diabetes/Lipids/MediaLab Urine, WHO 2022 Leukemias/Fluids, MALDI-TOF MisIDs & Real-Time PCR Unidirectional QC, 11-Cell Panels & CSA Z902 MTP.",
    minutesAllowed: 60,
    questions: buildIntegratedCapstone(3),
  },
];

export const FULL_FIELD_MOCKS: CheckpointMockMeta[] = [
  {
    id: "full-mock-chemistry-1",
    discipline: "chemistry",
    badge: "Full-Length CAMLPR Field Sim #1 · 60 Qs / 60 min",
    title: "Full-Length Timed CAMLPR Mock #1 — Clinical Chemistry",
    subtitle:
      "Authentic Prometric 60-Q / 60-min simulation (~60% theory, ~40% operational): Safety/WHMIS 2015, Westgard QC, SI Math, Spectrophotometry/ISE/Osmometry/SPEP/POCT, Electrolytes, ABGs, Anion & Osmolal Gaps.",
    minutesAllowed: 60,
    questions: buildFullTimedMock("chemistry"),
  },
  {
    id: "full-mock-microbiology-2",
    discipline: "microbiology",
    badge: "Full-Length CAMLPR Field Sim #2 · 60 Qs / 60 min",
    title: "Full-Length Timed CAMLPR Mock #2 — Clinical Microbiology",
    subtitle:
      "Authentic Prometric 60-Q / 60-min simulation (~60% theory, ~40% biosafety/bench): PHAC CL1–3/BSC/TDG, Specimen Rejection/Gram Stain/Media, GP Cocci (MRSA/D-zone/GBS/VRE), and GP Bacilli (B. anthracis RG3, Listeria, Diphtheria, Nocardia).",
    minutesAllowed: 60,
    questions: buildFullTimedMock("microbiology"),
  },
  {
    id: "full-mock-hematology-3",
    discipline: "hematology",
    badge: "Full-Length CAMLPR Field Sim #3 · 60 Qs / 60 min",
    title: "Full-Length Timed CAMLPR Mock #3 — Hematology & Hemostasis",
    subtitle:
      "Authentic Prometric 60-Q / 60-min simulation (~60% theory, ~40% operational/bench): CBC Artifacts & Histograms, Microcytic/Macrocytic/Hemolytic Anemias, Benign WBC & CSF/Serous Body Fluids, and WHO 2022 Leukemias, MDS, MPNs & Myeloma.",
    minutesAllowed: 60,
    questions: buildFullTimedMock("hematology"),
  },
  {
    id: "full-mock-transfusion-4",
    discipline: "transfusion",
    badge: "Full-Length CAMLPR Field Sim #4 · 60 Qs / 60 min",
    title: "Full-Length Timed CAMLPR Mock #4 — Transfusion Medicine",
    subtitle:
      "Authentic Prometric 60-Q / 60-min simulation (~60% theory, ~40% operational/CSA Z902): ABO/Rh/Other Systems, 11-Cell Antibody Panel ID, Enzymes/Autoantibodies/Daratumumab DTT, CSA Z902 96h & Electronic Crossmatch, MTP & Irradiated RBCs.",
    minutesAllowed: 60,
    questions: buildFullTimedMock("transfusion"),
  },
];

export const DISCIPLINE_CHECKPOINT_MOCKS: CheckpointMockMeta[] = [
  {
    id: "checkpoint-chemistry",
    discipline: "chemistry",
    title: "Week 1 Checkpoint Mock — Clinical Chemistry (50 Qs)",
    subtitle:
      "Safety/WHMIS 2015, Specimen Integrity, Order of Draw, Westgard QC, Levey-Jennings, Method Validation & SI Lab Math.",
    minutesAllowed: 50,
    questions: buildDisciplineCheckpoint("chemistry"),
  },
  {
    id: "checkpoint-hematology",
    discipline: "hematology",
    title: "Week 1 Checkpoint Mock — Hematology & Hemostasis (50 Qs)",
    subtitle:
      "Hematopoiesis, SI CBC Indices & Artifacts, Wedge Smears, Wright-Giemsa pH, RBC Inclusions, Stains & Analyzer Histograms.",
    minutesAllowed: 50,
    questions: buildDisciplineCheckpoint("hematology"),
  },
  {
    id: "checkpoint-microbiology",
    discipline: "microbiology",
    title: "Week 1 Checkpoint Mock — Clinical Microbiology (50 Qs)",
    subtitle:
      "PHAC Biosafety CL1–3, Class II BSC, TDG UN 2814/3373, Specimen Rejection, MI905 Gram Stain Theory, Culture Media & Atmospheres.",
    minutesAllowed: 50,
    questions: buildDisciplineCheckpoint("microbiology"),
  },
  {
    id: "checkpoint-transfusion",
    discipline: "transfusion",
    title: "Week 1 Checkpoint Mock — Transfusion Medicine (50 Qs)",
    subtitle:
      "IgM/IgG, DAT/IAT, Check Cells, Gel vs. Tube, ABO/Hh Sugars, Bombay Oh, Subgroups, Group I–IV Discrepancies & 2026 CSA Z902/CBS.",
    minutesAllowed: 50,
    questions: buildDisciplineCheckpoint("transfusion"),
  },
];

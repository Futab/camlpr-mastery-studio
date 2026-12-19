import type { DisciplineId, Question } from "@/types/portal";
import { READY_MODULES } from "@/data/modules";
import { DIAGNOSTIC_QUESTIONS } from "./diagnostic";
import { RECALL_VAULT_QUESTIONS } from "./recallVault";
import { CHECKPOINT_EXTRA_QUESTIONS } from "./checkpoints";
import { PHASE3_MOCK_EXTRA_QUESTIONS } from "./phase3Mocks";
import { PHASE4_MOCK_EXTRA_QUESTIONS } from "./phase4Mocks";

export interface CheckpointMockMeta {
  id: string;
  discipline: DisciplineId;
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

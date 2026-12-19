import type { DisciplineId, Question } from "@/types/portal";
import { READY_MODULES } from "@/data/modules";
import { DIAGNOSTIC_QUESTIONS } from "./diagnostic";
import { RECALL_VAULT_QUESTIONS } from "./recallVault";
import { CHECKPOINT_EXTRA_QUESTIONS } from "./checkpoints";

export interface CheckpointMockMeta {
  id: string;
  discipline: DisciplineId;
  title: string;
  subtitle: string;
  minutesAllowed: number;
  questions: Question[];
}

export function getAllVerifiedQuestions(): Question[] {
  const map = new Map<string, Question>();
  for (const q of [
    ...DIAGNOSTIC_QUESTIONS,
    ...RECALL_VAULT_QUESTIONS,
    ...CHECKPOINT_EXTRA_QUESTIONS,
    ...READY_MODULES.flatMap((m) => m.questions),
  ]) {
    map.set(q.id, q);
  }
  return Array.from(map.values());
}

function buildDisciplineCheckpoint(discipline: DisciplineId): Question[] {
  // Prioritize: 15 Checkpoint-Exclusive + 15 Module 2 + 15 Module 1 + 5 Recall Vault = exact 50 unique Qs!
  const cpExtra = CHECKPOINT_EXTRA_QUESTIONS.filter((q) => q.discipline === discipline);
  const mod2 = READY_MODULES.filter((m) => m.discipline === discipline && m.order === 2).flatMap(
    (m) => m.questions
  );
  const mod1 = READY_MODULES.filter((m) => m.discipline === discipline && m.order === 1).flatMap(
    (m) => m.questions
  );
  const recalls = RECALL_VAULT_QUESTIONS.filter((q) => q.discipline === discipline);
  const diag = DIAGNOSTIC_QUESTIONS.filter((q) => q.discipline === discipline);

  const combined: Question[] = [];
  const seen = new Set<string>();
  for (const q of [...cpExtra, ...mod2, ...mod1, ...recalls, ...diag]) {
    if (!seen.has(q.id)) {
      seen.add(q.id);
      combined.push(q);
    }
    if (combined.length === 50) break;
  }
  return combined;
}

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

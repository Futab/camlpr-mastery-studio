import type { DacumDomainCode, DisciplineId, StudyModule } from "@/types/portal";
import { CC1_MODULE } from "./cc1";
import { CC2_MODULE } from "./cc2";
import { CC3_MODULE } from "./cc3";
import { CC4_MODULE } from "./cc4";
import { CC5_MODULE } from "./cc5";
import { CC6_MODULE } from "./cc6";
import { HM1_MODULE } from "./hm1";
import { HM2_MODULE } from "./hm2";
import { HM3_MODULE } from "./hm3";
import { HM4_MODULE } from "./hm4";
import { HM5_MODULE } from "./hm5";
import { HM6_MODULE } from "./hm6";
import { MB1_MODULE } from "./mb1";
import { MB2_MODULE } from "./mb2";
import { MB3_MODULE } from "./mb3";
import { MB4_MODULE } from "./mb4";
import { MB5_MODULE } from "./mb5";
import { MB6_MODULE } from "./mb6";
import { TM1_MODULE } from "./tm1";
import { TM2_MODULE } from "./tm2";
import { TM3_MODULE } from "./tm3";
import { TM4_MODULE } from "./tm4";
import { TM5_MODULE } from "./tm5";
import { TM6_MODULE } from "./tm6";
import rawTimings from "./audioTimings.json";

interface TimingEntry {
  durationSec: number;
  audioUrl?: string;
  chapters: Record<string, number>;
  turns: Record<string, { startSec: number; endSec: number }>;
}

const TIMINGS = rawTimings as Record<string, TimingEntry>;

function applyAudioTimings(mod: StudyModule): StudyModule {
  const t = TIMINGS[mod.id];
  if (!t) return mod;
  return {
    ...mod,
    audioUrl: t.audioUrl ?? mod.audioUrl,
    audioDurationSec: t.durationSec,
    podcastChapters: mod.podcastChapters.map((ch) => ({
      ...ch,
      startSec: t.chapters[String(ch.index)] ?? ch.startSec,
    })),
    podcastTranscript: mod.podcastTranscript.map((turn) => {
      const span = t.turns[turn.id];
      return span
        ? { ...turn, startSec: span.startSec, endSec: span.endSec }
        : turn;
    }),
  };
}

function planned(
  id: string,
  code: string,
  discipline: DisciplineId,
  order: number,
  releasePhase: number,
  title: string,
  subtitle: string,
  dacumDomains: DacumDomainCode[]
): StudyModule {
  return {
    id,
    code,
    discipline,
    order,
    title,
    subtitle,
    status: "scheduled",
    releasePhase,
    estimatedMinutes: 90,
    dacumDomains,
    dacumSummary: dacumDomains.join(", "),
    podcastChapters: [],
    podcastTranscript: [],
    analogies: [],
    decisionTrees: [],
    cheatSheet: [],
    questions: [],
    sources: [],
  };
}

export const READY_MODULES: StudyModule[] = [
  applyAudioTimings(CC1_MODULE),
  applyAudioTimings(HM1_MODULE),
  applyAudioTimings(MB1_MODULE),
  applyAudioTimings(TM1_MODULE),
  applyAudioTimings(CC2_MODULE),
  applyAudioTimings(HM2_MODULE),
  applyAudioTimings(MB2_MODULE),
  applyAudioTimings(TM2_MODULE),
  applyAudioTimings(CC3_MODULE),
  applyAudioTimings(HM3_MODULE),
  applyAudioTimings(MB3_MODULE),
  applyAudioTimings(TM3_MODULE),
  applyAudioTimings(CC4_MODULE),
  applyAudioTimings(HM4_MODULE),
  applyAudioTimings(MB4_MODULE),
  applyAudioTimings(TM4_MODULE),
  applyAudioTimings(CC5_MODULE),
  applyAudioTimings(HM5_MODULE),
  applyAudioTimings(MB5_MODULE),
  applyAudioTimings(TM5_MODULE),
  applyAudioTimings(CC6_MODULE),
  applyAudioTimings(HM6_MODULE),
  applyAudioTimings(MB6_MODULE),
  applyAudioTimings(TM6_MODULE),
];

const SCHEDULED_MODULES: StudyModule[] = [
  // Clinical Chemistry (CC-7 .. CC-8) — Phase 5
  planned("cc-7", "CC-7", "chemistry", 7, 5, "Liver Function, Bilirubin Metabolism, Pancreas & Enzymology", "Pre-hepatic vs. hepatic vs. obstructive jaundice, ALT/AST/ALP/GGT patterns, lipase vs. amylase.", ["EI", "PT", "RC"]),
  planned("cc-8", "CC-8", "chemistry", 8, 5, "Endocrinology, Calcium/Bone, TDM, Toxicology & Tumor Markers", "TSH/Free T4 feedback loop, Cushing/Addison, peak/trough TDM timing, calcium-PTH-Vit D.", ["SC", "EI", "RC"]),

  // Hematology (HM-7 .. HM-8) — Phase 5
  planned("hm-7", "HM-7", "hematology", 7, 5, "Primary & Secondary Hemostasis, Coagulation Cascade & Anticoagulants", "Two highways merging at Factor X, vWF/platelets, intrinsic/extrinsic/common pathways, Protein C/S/AT.", ["PT", "EI", "SC"]),
  planned("hm-8", "HM-8", "hematology", 8, 5, "Bleeding/Thrombotic Disorders (DIC, HIT, vWD), DOACs & Mixing Studies", "1:1 mixing study detective tree (factor deficiency vs. inhibitor), HIT 4Ts, DOAC assay interference (2026).", ["EI", "PT", "RC", "QA"]),

  // Clinical Microbiology (MB-7 .. MB-10) — Phase 5
  planned("mb-7", "MB-7", "microbiology", 7, 5, "Obligate Anaerobes & CLSI M100 Antimicrobial Susceptibility Testing", "Anaerobic transport, BBE/KVLB, C. difficile GDH+toxin/NAAT, C. perfringens, Kirby-Bauer/MIC/0.5 McFarland.", ["SC", "PT", "EI", "QA"]),
  planned("mb-8", "MB-8", "microbiology", 8, 5, "Mycobacteriology (MTBC & NTM) & Clinical Mycology", "CL3 TB biosafety, NALC-NaOH, Auramine/ZN, MGIT/LJ, GeneXpert; Candida auris IPC, Cryptococcus, dimorphics.", ["SF", "PT", "EI", "RC"]),
  planned("mb-9", "MB-9", "microbiology", 9, 5, "Clinical Parasitology (O&P & STAT Malaria) & Diagnostic Virology", "SAF fixative, trichrome, Giardia/Entamoeba, Plasmodium thick/thin STAT criticals, VTM & viral PCR.", ["SC", "PT", "EI", "RC"]),
  planned("mb-10", "MB-10", "microbiology", 10, 5, "MALDI-TOF MS, Molecular Diagnostics & Integrated Case Synthesis", "MALDI-TOF misIDs (E. coli/Shigella, S. pneumo/S. mitis), real-time PCR Ct & unidirectional room workflow.", ["PT", "EI", "ER", "QA"]),

  // Transfusion Medicine (TM-7 .. TM-8) — Phase 5
  planned("tm-7", "TM-7", "transfusion", 7, 5, "Blood Donation, CBS 2026 Components, Storage, Irradiation & QC", "CBS 7-day pathogen-reduced platelets, CSA Z902 irradiated RBCs (14d post-irr / 28d from collection), plasma/cryo storage.", ["PT", "ER", "QA", "SF"]),
  planned("tm-8", "TM-8", "transfusion", 8, 5, "Transfusion Reactions, AIHA & Canadian Hemovigilance (TTISS)", "AHTR vs. DHTR vs. TRALI vs. TACO vs. FNHTR vs. Septic immediate stop-transfusion flowchart & TTISS reporting.", ["EI", "RC", "SF", "PR"]),
];

export const ALL_MODULES: StudyModule[] = [...READY_MODULES, ...SCHEDULED_MODULES].sort((a, b) => {
  const discOrder: Record<DisciplineId, number> = {
    chemistry: 0,
    hematology: 1,
    microbiology: 2,
    transfusion: 3,
  };
  if (a.order !== b.order) return a.order - b.order;
  return discOrder[a.discipline] - discOrder[b.discipline];
});

export function getModuleById(id: string): StudyModule | undefined {
  return ALL_MODULES.find((m) => m.id === id);
}

import type { DacumDomainCode, DisciplineId, StudyModule } from "@/types/portal";
import { CC1_MODULE } from "./cc1";
import { CC2_MODULE } from "./cc2";
import { CC3_MODULE } from "./cc3";
import { CC4_MODULE } from "./cc4";
import { HM1_MODULE } from "./hm1";
import { HM2_MODULE } from "./hm2";
import { HM3_MODULE } from "./hm3";
import { HM4_MODULE } from "./hm4";
import { MB1_MODULE } from "./mb1";
import { MB2_MODULE } from "./mb2";
import { MB3_MODULE } from "./mb3";
import { MB4_MODULE } from "./mb4";
import { TM1_MODULE } from "./tm1";
import { TM2_MODULE } from "./tm2";
import { TM3_MODULE } from "./tm3";
import { TM4_MODULE } from "./tm4";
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
];

const SCHEDULED_MODULES: StudyModule[] = [
  // Clinical Chemistry (CC-5 .. CC-8)
  planned("cc-5", "CC-5", "chemistry", 5, 4, "Carbohydrates, Diabetes, Lipids, Cardiac Biomarkers & Proteins", "Canadian SI diabetes cutoffs (≥7.0 mmol/L), HbA1c, hs-Troponin kinetics, Friedewald SI equation.", ["EI", "PT", "RC"]),
  planned("cc-6", "CC-6", "chemistry", 6, 4, "Renal Function, Urinalysis & Urine Microscopy (MediaLab Core)", "eGFR/creatinine, dipstick chemistry traps, casts/crystals/dysmorphic RBC microscopic sediment tree.", ["SC", "PT", "EI"]),
  planned("cc-7", "CC-7", "chemistry", 7, 5, "Liver Function, Bilirubin Metabolism, Pancreas & Enzymology", "Pre-hepatic vs. hepatic vs. obstructive jaundice, ALT/AST/ALP/GGT patterns, lipase vs. amylase.", ["EI", "PT", "RC"]),
  planned("cc-8", "CC-8", "chemistry", 8, 5, "Endocrinology, Calcium/Bone, TDM, Toxicology & Tumor Markers", "TSH/Free T4 feedback loop, Cushing/Addison, peak/trough TDM timing, calcium-PTH-Vit D.", ["SC", "EI", "RC"]),

  // Hematology (HM-5 .. HM-8)
  planned("hm-5", "HM-5", "hematology", 5, 4, "Benign Leukocyte Disorders, Body Fluids & Left-Shift Patterns", "Leukemoid reaction vs. CML, reactive lymphocytes (IM), toxic granulation, CSF/serous cell counts.", ["SC", "PT", "EI"]),
  planned("hm-6", "HM-6", "hematology", 6, 4, "Hematologic Malignancies — WHO 2022 Leukemias, MDS, MPNs & Myeloma", "AML (Auer rods, FLT3/NPM1), ALL, CML (BCR::ABL1), CLL, JAK2/CALR/MPL MPNs, plasma cell myeloma.", ["EI", "PT", "RC"]),
  planned("hm-7", "HM-7", "hematology", 7, 5, "Primary & Secondary Hemostasis, Coagulation Cascade & Anticoagulants", "Two highways merging at Factor X, vWF/platelets, intrinsic/extrinsic/common pathways, Protein C/S/AT.", ["PT", "EI", "SC"]),
  planned("hm-8", "HM-8", "hematology", 8, 5, "Bleeding/Thrombotic Disorders (DIC, HIT, vWD), DOACs & Mixing Studies", "1:1 mixing study detective tree (factor deficiency vs. inhibitor), HIT 4Ts, DOAC assay interference (2026).", ["EI", "PT", "RC", "QA"]),

  // Clinical Microbiology (MB-5 .. MB-10)
  planned("mb-5", "MB-5", "microbiology", 5, 4, "Enterobacterales, Biochemical SOP (TSI/LIA/IMViC), Stool & ESBL/CPE", "Lactose fermenters vs. non-fermenters, XLD/HE/SMAC/CIN stool algorithms, mCIM/eCIM carbapenemases.", ["SC", "PT", "EI", "RC"]),
  planned("mb-6", "MB-6", "microbiology", 6, 4, "Non-Fermenters, Fastidious & Zoonotic Gram-Negatives", "Pseudomonas, Acinetobacter, Neisseria, Haemophilus (X/V), Campylobacter, Vibrio, Brucella/Francisella RG3.", ["PT", "EI", "SF", "RC"]),
  planned("mb-7", "MB-7", "microbiology", 7, 5, "Obligate Anaerobes & CLSI M100 Antimicrobial Susceptibility Testing", "Anaerobic transport, BBE/KVLB, C. difficile GDH+toxin/NAAT, C. perfringens, Kirby-Bauer/MIC/0.5 McFarland.", ["SC", "PT", "EI", "QA"]),
  planned("mb-8", "MB-8", "microbiology", 8, 5, "Mycobacteriology (MTBC & NTM) & Clinical Mycology", "CL3 TB biosafety, NALC-NaOH, Auramine/ZN, MGIT/LJ, GeneXpert; Candida auris IPC, Cryptococcus, dimorphics.", ["SF", "PT", "EI", "RC"]),
  planned("mb-9", "MB-9", "microbiology", 9, 5, "Clinical Parasitology (O&P & STAT Malaria) & Diagnostic Virology", "SAF fixative, trichrome, Giardia/Entamoeba, Plasmodium thick/thin STAT criticals, VTM & viral PCR.", ["SC", "PT", "EI", "RC"]),
  planned("mb-10", "MB-10", "microbiology", 10, 5, "MALDI-TOF MS, Molecular Diagnostics & Integrated Case Synthesis", "MALDI-TOF misIDs (E. coli/Shigella, S. pneumo/S. mitis), real-time PCR Ct & unidirectional room workflow.", ["PT", "EI", "ER", "QA"]),

  // Transfusion Medicine (TM-5 .. TM-8)
  planned("tm-5", "TM-5", "transfusion", 5, 4, "Antibody Screening, 11-Cell Panel ID, Selected Cells & Autoantibodies", "Rule-out cross-out strategy, Rule of Three statistical confirmation, cold vs. warm autoantibody workups.", ["PT", "EI", "QA"]),
  planned("tm-6", "TM-6", "transfusion", 6, 4, "Compatibility Testing, Electronic Crossmatch & Massive Transfusion", "Immediate-spin vs. AHG vs. CSA Z902 electronic crossmatch criteria, uncrossmatched O-neg emergency release.", ["SC", "PT", "RC"]),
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

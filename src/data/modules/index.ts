import type { DacumDomainCode, DisciplineId, StudyModule } from "@/types/portal";
import { CC1_MODULE } from "./cc1";
import { HM1_MODULE } from "./hm1";
import { MB1_MODULE } from "./mb1";
import { TM1_MODULE } from "./tm1";
import rawTimings from "./audioTimings.json";

interface TimingEntry {
  durationSec: number;
  chapters: Record<string, number>;
  turns: Record<string, { startSec: number; endSec: number }>;
}

const TIMINGS = rawTimings as Record<string, TimingEntry>;

function applyAudioTimings(mod: StudyModule): StudyModule {
  const t = TIMINGS[mod.id];
  if (!t) return mod;
  return {
    ...mod,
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
];

const SCHEDULED_MODULES: StudyModule[] = [
  // Clinical Chemistry (CC-2 .. CC-8)
  planned("cc-2", "CC-2", "chemistry", 2, 2, "Quality Management, Westgard Rules, Validation & Lab Math", "Levey-Jennings trends vs. shifts, 1-2s/1-3s/2-2s/R-4s/4-1s/10x rules, dilution & molarity SI math.", ["QA", "ER", "EI"]),
  planned("cc-3", "CC-3", "chemistry", 3, 3, "Instrumentation, Spectrophotometry, ISEs, Osmometry & POCT", "Beer-Lambert law, direct vs. indirect ISE pseudohyponatremia, freezing-point osmometry, electrophoresis.", ["PT", "ER", "QA"]),
  planned("cc-4", "CC-4", "chemistry", 4, 3, "Electrolytes, Acid-Base Balance, Blood Gases & Anion/Osmolal Gap", "Compensated vs. uncompensated ABGs, MUDPILES high anion gap acidosis, toxic alcohol osmolal gap.", ["EI", "PT", "RC"]),
  planned("cc-5", "CC-5", "chemistry", 5, 4, "Carbohydrates, Diabetes, Lipids, Cardiac Biomarkers & Proteins", "Canadian SI diabetes cutoffs (≥7.0 mmol/L), HbA1c, hs-Troponin kinetics, Friedewald SI equation.", ["EI", "PT", "RC"]),
  planned("cc-6", "CC-6", "chemistry", 6, 4, "Renal Function, Urinalysis & Urine Microscopy (MediaLab Core)", "eGFR/creatinine, dipstick chemistry traps, casts/crystals/dysmorphic RBC microscopic sediment tree.", ["SC", "PT", "EI"]),
  planned("cc-7", "CC-7", "chemistry", 7, 5, "Liver Function, Bilirubin Metabolism, Pancreas & Enzymology", "Pre-hepatic vs. hepatic vs. obstructive jaundice, ALT/AST/ALP/GGT patterns, lipase vs. amylase.", ["EI", "PT", "RC"]),
  planned("cc-8", "CC-8", "chemistry", 8, 5, "Endocrinology, Calcium/Bone, TDM, Toxicology & Tumor Markers", "TSH/Free T4 feedback loop, Cushing/Addison, peak/trough TDM timing, calcium-PTH-Vit D.", ["SC", "EI", "RC"]),

  // Hematology (HM-2 .. HM-8)
  planned("hm-2", "HM-2", "hematology", 2, 2, "Peripheral Smear Morphology, Stains & Analyzer Histograms", "Romanowsky pH troubleshooting, RBC inclusions (Howell-Jolly, Heinz, Basophilic stippling), scattergrams.", ["PT", "EI", "QA"]),
  planned("hm-3", "HM-3", "hematology", 3, 3, "Microcytic & Normocytic Anemias (IDA, Thalassemia, ACD, Sideroblastic)", "House-building analogy (bricks vs. blueprints), iron studies/ferritin/TIBC, Mentzer index.", ["EI", "PT", "RC"]),
  planned("hm-4", "HM-4", "hematology", 4, 3, "Macrocytic & Hemolytic Anemias, Hemoglobinopathies & Reticulocytes", "B12/folate megaloblastic signs, intravascular vs. extravascular hemolysis, HbS/HbC electrophoresis, RPI.", ["EI", "PT", "RC"]),
  planned("hm-5", "HM-5", "hematology", 5, 4, "Benign Leukocyte Disorders, Body Fluids & Left-Shift Patterns", "Leukemoid reaction vs. CML, reactive lymphocytes (IM), toxic granulation, CSF/serous cell counts.", ["SC", "PT", "EI"]),
  planned("hm-6", "HM-6", "hematology", 6, 4, "Hematologic Malignancies — WHO 2022 Leukemias, MDS, MPNs & Myeloma", "AML (Auer rods, FLT3/NPM1), ALL, CML (BCR::ABL1), CLL, JAK2/CALR/MPL MPNs, plasma cell myeloma.", ["EI", "PT", "RC"]),
  planned("hm-7", "HM-7", "hematology", 7, 5, "Primary & Secondary Hemostasis, Coagulation Cascade & Anticoagulants", "Two highways merging at Factor X, vWF/platelets, intrinsic/extrinsic/common pathways, Protein C/S/AT.", ["PT", "EI", "SC"]),
  planned("hm-8", "HM-8", "hematology", 8, 5, "Bleeding/Thrombotic Disorders (DIC, HIT, vWD), DOACs & Mixing Studies", "1:1 mixing study detective tree (factor deficiency vs. inhibitor), HIT 4Ts, DOAC assay interference (2026).", ["EI", "PT", "RC", "QA"]),

  // Clinical Microbiology (MB-2 .. MB-10)
  planned("mb-2", "MB-2", "microbiology", 2, 2, "Pre-Analytical Micro, Specimen Rejection, Gram Stain & Culture Media", "Sputum Bartlett/Q-score, urine 2-hr rule, Gram stain decolorization traps, SBA/MAC/CHOC/CNA media.", ["SC", "PT", "QA"]),
  planned("mb-3", "MB-3", "microbiology", 3, 3, "Aerobic Gram-Positive Cocci (Staph, Strep, Enterococcus, MRSA/VRE)", "Catalase/coagulase, D-zone inducible clindamycin test, GBS screening, optochin/bile solubility, VRE.", ["PT", "EI", "RC"]),
  planned("mb-4", "MB-4", "microbiology", 4, 3, "Aerobic Gram-Positive Bacilli (Bacillus, Corynebacterium, Listeria, Nocardia)", "B. anthracis RG3 rule-out, Listeria tumbling motility & neonatal alerts, modified acid-fast Nocardia.", ["PT", "EI", "SF", "RC"]),
  planned("mb-5", "MB-5", "microbiology", 5, 4, "Enterobacterales, Biochemical SOP (TSI/LIA/IMViC), Stool & ESBL/CPE", "Lactose fermenters vs. non-fermenters, XLD/HE/SMAC/CIN stool algorithms, mCIM/eCIM carbapenemases.", ["SC", "PT", "EI", "RC"]),
  planned("mb-6", "MB-6", "microbiology", 6, 4, "Non-Fermenters, Fastidious & Zoonotic Gram-Negatives", "Pseudomonas, Acinetobacter, Neisseria, Haemophilus (X/V), Campylobacter, Vibrio, Brucella/Francisella RG3.", ["PT", "EI", "SF", "RC"]),
  planned("mb-7", "MB-7", "microbiology", 7, 5, "Obligate Anaerobes & CLSI M100 Antimicrobial Susceptibility Testing", "Anaerobic transport, BBE/KVLB, C. difficile GDH+toxin/NAAT, C. perfringens, Kirby-Bauer/MIC/0.5 McFarland.", ["SC", "PT", "EI", "QA"]),
  planned("mb-8", "MB-8", "microbiology", 8, 5, "Mycobacteriology (MTBC & NTM) & Clinical Mycology", "CL3 TB biosafety, NALC-NaOH, Auramine/ZN, MGIT/LJ, GeneXpert; Candida auris IPC, Cryptococcus, dimorphics.", ["SF", "PT", "EI", "RC"]),
  planned("mb-9", "MB-9", "microbiology", 9, 5, "Clinical Parasitology (O&P & STAT Malaria) & Diagnostic Virology", "SAF fixative, trichrome, Giardia/Entamoeba, Plasmodium thick/thin STAT criticals, VTM & viral PCR.", ["SC", "PT", "EI", "RC"]),
  planned("mb-10", "MB-10", "microbiology", 10, 5, "MALDI-TOF MS, Molecular Diagnostics & Integrated Case Synthesis", "MALDI-TOF misIDs (E. coli/Shigella, S. pneumo/S. mitis), real-time PCR Ct & unidirectional room workflow.", ["PT", "EI", "ER", "QA"]),

  // Transfusion Medicine (TM-2 .. TM-8)
  planned("tm-2", "TM-2", "transfusion", 2, 2, "ABO & Hh Blood Groups (Bombay & Forward/Reverse Discrepancies)", "Passport vs. boarding-pass discrepancy decision tree, Group I–IV resolutions, A1/A2 subgroups, Oh Bombay.", ["PT", "EI", "QA"]),
  planned("tm-3", "TM-3", "transfusion", 3, 3, "Rh System, Weak/Partial D, HDFN & RhIG Calculations (Canada)", "Rh genetics, Weak D vs. Partial D pregnancy policy, Kleihauer-Betke rosette & 300 µg RhIG math.", ["PT", "EI", "RC"]),
  planned("tm-4", "TM-4", "transfusion", 4, 3, "Other Blood Groups (Kell, Duffy, Kidd, MNS, Lewis, P, Ii)", "Enzyme enhancement vs. destruction rules, dosage effect, 'Kidd hides in the shadows' DHTR memory palace.", ["PT", "EI"]),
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

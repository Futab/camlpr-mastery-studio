import type { DisciplineId } from "@/types/portal";

export interface StudyDayPlan {
  dayNumber: number;
  dateLabel: string;
  isoDate: string;
  dayType: "weekday-rotation" | "weekend-mock" | "taper";
  title: string;
  blocks: {
    label: string;
    discipline?: DisciplineId;
    moduleId?: string;
    mockId?: string;
    durationLabel: string;
    description: string;
  }[];
  commuteTip: string;
}

export const EXAM_TARGET_ISO = "2027-01-25"; // Relative to Dec 19, 2026 -> Jan 25, 2027 (37 days)

export function getDaysUntilExam(): number {
  const now = new Date();
  // Always compute next upcoming Jan 25 cleanly across years
  let targetYear = now.getFullYear();
  const candidate = new Date(targetYear, 0, 25); // Jan 25
  if (candidate.getTime() < now.getTime() - 86400000) {
    targetYear += 1;
  }
  const examDate = new Date(targetYear, 0, 25);
  const diffMs = examDate.getTime() - new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return Math.max(0, Math.ceil(diffMs / 86400000));
}

export const DAILY_ROTATION_SCHEDULE: StudyDayPlan[] = [
  {
    dayNumber: 1,
    dateLabel: "Sat · Dec 19",
    isoDate: "2026-12-19",
    dayType: "weekend-mock",
    title: "Day 1 Launch — Diagnostic Calibration + First Pair",
    blocks: [
      {
        label: "Block 1 · Warm-Up Calibration",
        mockId: "diagnostic-40",
        durationLabel: "45 min",
        description: "40-Question Gentle Diagnostic Baseline (10 Qs per discipline — zero pressure, maps your starting point)",
      },
      {
        label: "Block 2 · Clinical Chemistry",
        discipline: "chemistry",
        moduleId: "cc-1",
        durationLabel: "90 min",
        description: "CC-1: Canadian Lab Safety (WHMIS 2015/GHS), Specimen Integrity & Order of Draw",
      },
      {
        label: "Block 3 · Hematology",
        discipline: "hematology",
        moduleId: "hm-1",
        durationLabel: "90 min",
        description: "HM-1: Hematopoiesis, CBC SI Indices & Pre-Analytical Artifacts",
      },
    ],
    commuteTip: "Download CC-1 & HM-1 MP3 episodes to your phone for tomorrow's break replay.",
  },
  {
    dayNumber: 2,
    dateLabel: "Sun · Dec 20",
    isoDate: "2026-12-20",
    dayType: "weekend-mock",
    title: "Day 2 — Complete All 4 Foundation Modules",
    blocks: [
      {
        label: "Block 1 · Clinical Microbiology",
        discipline: "microbiology",
        moduleId: "mb-1",
        durationLabel: "90 min",
        description: "MB-1: PHAC Biosafety (CL1–CL3, BSCs), TDG, QA & Canadian Regulatory Practice",
      },
      {
        label: "Block 2 · Transfusion Medicine",
        discipline: "transfusion",
        moduleId: "tm-1",
        durationLabel: "90 min",
        description: "TM-1: Immunohematology Basics, IgG vs. IgM, AHG/Coombs & Gel vs. Tube",
      },
      {
        label: "Block 3 · Recall Vault & Decision Trees",
        durationLabel: "60 min",
        description: "Re-walk all 4 Module 1 Decision Trees in 'Test Me' mode + 20 Recall Vault questions",
      },
    ],
    commuteTip: "Queue MB-1 & TM-1 MP3s for Monday's commute.",
  },
  {
    dayNumber: 3,
    dateLabel: "Mon · Dec 21",
    isoDate: "2026-12-21",
    dayType: "weekday-rotation",
    title: "Midnight Rotation — Chem + Heme (Modules 2)",
    blocks: [
      {
        label: "0:00–1:50 · Clinical Chemistry",
        discipline: "chemistry",
        moduleId: "cc-2",
        durationLabel: "110 min",
        description: "CC-2: Quality Management, Westgard Rules, Method Validation & Lab Math",
      },
      {
        label: "2:00–3:45 · Hematology",
        discipline: "hematology",
        moduleId: "hm-2",
        durationLabel: "105 min",
        description: "HM-2: Peripheral Smear Morphology, Stains & Analyzer Histograms",
      },
    ],
    commuteTip: "Replay CC-2 Westgard analogies on your phone during afternoon break.",
  },
  {
    dayNumber: 4,
    dateLabel: "Tue · Dec 22",
    isoDate: "2026-12-22",
    dayType: "weekday-rotation",
    title: "Midnight Rotation — Micro + Transfusion (Modules 2)",
    blocks: [
      {
        label: "0:00–1:50 · Clinical Microbiology",
        discipline: "microbiology",
        moduleId: "mb-2",
        durationLabel: "110 min",
        description: "MB-2: Pre-Analytical Micro, Specimen Rejection, Gram Stain Chemistry & Media",
      },
      {
        label: "2:00–3:45 · Transfusion Medicine",
        discipline: "transfusion",
        moduleId: "tm-2",
        durationLabel: "105 min",
        description: "TM-2: ABO & Hh Blood Groups (Bombay, Forward/Reverse Discrepancies)",
      },
    ],
    commuteTip: "Replay TM-2 ABO Discrepancy podcast on Wednesday commute.",
  },
  {
    dayNumber: 5,
    dateLabel: "Wed · Dec 23",
    isoDate: "2026-12-23",
    dayType: "weekday-rotation",
    title: "Midnight Rotation — Chem + Micro (Modules 3)",
    blocks: [
      {
        label: "0:00–1:50 · Clinical Chemistry",
        discipline: "chemistry",
        moduleId: "cc-3",
        durationLabel: "110 min",
        description: "CC-3: Instrumentation, Spectrophotometry, ISEs, Osmometry & POCT",
      },
      {
        label: "2:00–3:45 · Clinical Microbiology",
        discipline: "microbiology",
        moduleId: "mb-3",
        durationLabel: "105 min",
        description: "MB-3: Aerobic Gram-Positive Cocci (Staph, Strep, Enterococcus, MRSA/VRE)",
      },
    ],
    commuteTip: "Listen to MB-3 GP Cocci decision tree recap.",
  },
  {
    dayNumber: 6,
    dateLabel: "Thu · Dec 24",
    isoDate: "2026-12-24",
    dayType: "weekday-rotation",
    title: "Midnight Rotation — Heme + Transfusion (Modules 3)",
    blocks: [
      {
        label: "0:00–1:50 · Hematology",
        discipline: "hematology",
        moduleId: "hm-3",
        durationLabel: "110 min",
        description: "HM-3: Microcytic & Normocytic Anemias (IDA, Thalassemia, ACD, Sideroblastic)",
      },
      {
        label: "2:00–3:45 · Transfusion Medicine",
        discipline: "transfusion",
        moduleId: "tm-3",
        durationLabel: "105 min",
        description: "TM-3: Rh System, Weak/Partial D, HDFN & RhIG Calculations",
      },
    ],
    commuteTip: "Review RhIG 300 µg rule & microcytic house-building analogy.",
  },
  {
    dayNumber: 7,
    dateLabel: "Fri · Dec 25",
    isoDate: "2026-12-25",
    dayType: "weekday-rotation",
    title: "Week 1 Buffer & Spaced-Repetition Consolidation",
    blocks: [
      {
        label: "Block 1 · Error Vault Sweep",
        durationLabel: "90 min",
        description: "Clear every flagged & missed question from Modules 1–3 across all 4 disciplines",
      },
      {
        label: "Block 2 · Decision-Tree Speed Drill",
        durationLabel: "60 min",
        description: "Complete interactive trees in 'Test Me' mode without hints",
      },
    ],
    commuteTip: "Light audio day — replay your toughest episode from Week 1.",
  },
  {
    dayNumber: 8,
    dateLabel: "Sat · Dec 26",
    isoDate: "2026-12-26",
    dayType: "weekend-mock",
    title: "Weekend 2 — Modules 4 + First Timed Discipline Mocks",
    blocks: [
      {
        label: "Morning · Modules CC-4 & HM-4",
        discipline: "chemistry",
        moduleId: "cc-4",
        durationLabel: "3 hrs",
        description: "Electrolytes/Blood Gases (CC-4) + Macrocytic/Hemolytic Anemias (HM-4)",
      },
      {
        label: "Afternoon · Timed CAMLPR Mock #1",
        discipline: "chemistry",
        durationLabel: "60 min + 45 min review",
        description: "Authentic 60-Q / 60-min No-Backtrack Chemistry Simulation + DACUM Debrief",
      },
    ],
    commuteTip: "Celebrate finishing Week 1 strong!",
  },
  {
    dayNumber: 9,
    dateLabel: "Sun · Dec 27",
    isoDate: "2026-12-27",
    dayType: "weekend-mock",
    title: "Weekend 2 — Modules MB-4 & TM-4 + Timed Mock #2",
    blocks: [
      {
        label: "Morning · Modules MB-4 & TM-4",
        discipline: "microbiology",
        moduleId: "mb-4",
        durationLabel: "3 hrs",
        description: "Aerobic GP Bacilli (MB-4) + Other Blood Groups (Kell/Duffy/Kidd/MNS — TM-4)",
      },
      {
        label: "Afternoon · Timed CAMLPR Mock #2",
        discipline: "microbiology",
        durationLabel: "60 min + 45 min review",
        description: "Authentic 60-Q / 60-min No-Backtrack Microbiology Simulation",
      },
    ],
    commuteTip: "Review your /coach readiness radar together on Sunday evening.",
  },
  {
    dayNumber: 15,
    dateLabel: "Wk 3 · Dec 28–Jan 3",
    isoDate: "2026-12-28",
    dayType: "weekday-rotation",
    title: "Week 3 Rotation — Modules 5–6 Across All 4 Disciplines + Heme/Transf Timed Mocks",
    blocks: [
      {
        label: "Weeknights (Daily Rotation)",
        durationLabel: "4 hrs / night",
        description: "CC-5/6 (Carbs/Lipids/Renal-Urine), HM-5/6 (WBCs/Leukemias WHO 2022), MB-5/6 (Enterobacterales/Non-fermenters), TM-5/6 (Antibody Panels + Crossmatch)",
      },
      {
        label: "Weekend (Jan 2–3)",
        durationLabel: "Full Timed Mocks",
        description: "Full-Length Timed CAMLPR Mock #3 (Hematology) & Mock #4 (Transfusion) + 11-Cell Antibody Panel Lab",
      },
    ],
    commuteTip: "Replay Antibody Panel & Enterobacterales podcasts on work breaks.",
  },
  {
    dayNumber: 22,
    dateLabel: "Wk 4 · Jan 4–10",
    isoDate: "2027-01-04",
    dayType: "weekday-rotation",
    title: "Week 4 Rotation — Final Modules (7–8 + Micro 9–10) + Capstone Mock #1",
    blocks: [
      {
        label: "Weeknights (Daily Rotation)",
        durationLabel: "4 hrs / night",
        description: "CC-7/8 (Liver/Endo/TDM), HM-7/8 (Coagulation/DOACs/Mixing), TM-7/8 (Components/CBS 2026/Reactions), MB-7/8/9/10 (Anaerobes/AST/Myco/Parasites/MALDI-TOF)",
      },
      {
        label: "Weekend (Jan 9–10)",
        durationLabel: "4 × 60-min Blocks",
        description: "Integrated CAMLPR Capstone Mock #1 (All 4 disciplines under strict No-Backtrack rules)",
      },
    ],
    commuteTip: "All 34 modules completed — switch commutes to weak-domain audio replay!",
  },
  {
    dayNumber: 29,
    dateLabel: "Wk 5 · Jan 11–24",
    isoDate: "2027-01-11",
    dayType: "taper",
    title: "Final 2 Weeks — Intensive Mock Simulations, Red-Zone Repair & Jan 24 Taper",
    blocks: [
      {
        label: "Jan 11–17 · Capstone Mocks #2 & #3",
        durationLabel: "Daily Targeted Drills + Weekend Capstones",
        description: "Attack every DACUM domain below 80% on the Coach Heatmap + 2 full 4-field No-Backtrack simulations",
      },
      {
        label: "Jan 18–23 · Final Dress Rehearsal (Capstone #4)",
        durationLabel: "Timed Exam Simulation",
        description: "Final 4-field dress rehearsal + Canadian SI Units, WHMIS 2015 & Critical Values rapid-fire podcasts",
      },
      {
        label: "Sun Jan 24 · Taper & Rest",
        durationLabel: "Light Audio Only (Max 90 min)",
        description: "Zero new cramming. Light analogy recap + early full night of sleep for January 25!",
      },
    ],
    commuteTip: "Trust the 5 weeks of work — you rebuilt every bench from the ground up.",
  },
];

import type { DacumDomainMeta, DisciplineId, DisciplineMeta } from "@/types/portal";

export const DACUM_DOMAINS: DacumDomainMeta[] = [
  { code: "SC", name: "Specimen Collection", shortName: "Collection" },
  { code: "PT", name: "Preparation and Testing", shortName: "Prep & Test" },
  { code: "EI", name: "Evaluation and Interpretation", shortName: "Evaluation" },
  { code: "RC", name: "Reporting and Communication", shortName: "Reporting" },
  { code: "ER", name: "Equipment and Resources", shortName: "Equipment" },
  { code: "SF", name: "Safety", shortName: "Safety" },
  { code: "PR", name: "Professionalism", shortName: "Ethics/Prof" },
  { code: "QA", name: "Quality Assurance", shortName: "QA & QC" },
];

export const DISCIPLINES: Record<DisciplineId, DisciplineMeta> = {
  chemistry: {
    id: "chemistry",
    name: "Clinical Chemistry",
    shortName: "Chemistry",
    color: "#0F766E",
    softBg: "#E6F4F1",
    borderColor: "#99D5C9",
    badgeClass: "bg-teal-50 text-teal-800 border-teal-200",
    dacumCount: 71,
    moduleCount: 8,
    primarySources: [
      "CAMLPR DACUM Clinical Chemistry (Feb 2025)",
      "Bishop Clinical Chemistry 9th Ed. (2023)",
      "MediaLab Urine Microscopic Analysis",
      "Biochemistry CSMLS 100 Q&A (OCR Verified)",
    ],
  },
  hematology: {
    id: "hematology",
    name: "Hematology & Hemostasis",
    shortName: "Hematology",
    color: "#B45309",
    softBg: "#FEF3E2",
    borderColor: "#F6C98E",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    dacumCount: 73,
    moduleCount: 8,
    primarySources: [
      "CAMLPR DACUM Hematology (Feb 2025)",
      "Elsevier MLS Exam Review + Polansky + Harr",
      "ML 7111 Topic Checklist & Verified Recalls",
      "2026 Canada SI / WHO 2022 / DOAC Updates",
    ],
  },
  microbiology: {
    id: "microbiology",
    name: "Clinical Microbiology",
    shortName: "Microbiology",
    color: "#4338CA",
    softBg: "#EEF0FF",
    borderColor: "#BFC7FB",
    badgeClass: "bg-indigo-50 text-indigo-800 border-indigo-200",
    dacumCount: 78,
    moduleCount: 10,
    primarySources: [
      "CAMLPR DACUM Clinical Microbiology (Feb 2025)",
      "Michener MI905 Modules 1–8 (2023–2025)",
      "10-Module DACUM Outline + Biochemical SOP",
      "PHAC Canadian Biosafety Standard (3rd Ed.) & CLSI",
    ],
  },
  transfusion: {
    id: "transfusion",
    name: "Transfusion Medicine",
    shortName: "Transfusion",
    color: "#9F1239",
    softBg: "#FDECEF",
    borderColor: "#F2B6C4",
    badgeClass: "bg-rose-50 text-rose-800 border-rose-200",
    dacumCount: 65,
    moduleCount: 8,
    primarySources: [
      "CAMLPR DACUM Transfusion Medicine (Feb 2025)",
      "Harmening Modern Blood Banking (6th Ed.)",
      "NCBI Blood Groups (Hh Blood Group)",
      "2026 Canadian Blood Services / CSA Z902 / CSTM Updates",
    ],
  },
};

export const DISCIPLINE_LIST: DisciplineMeta[] = [
  DISCIPLINES.chemistry,
  DISCIPLINES.hematology,
  DISCIPLINES.microbiology,
  DISCIPLINES.transfusion,
];

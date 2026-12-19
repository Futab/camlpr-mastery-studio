export type DisciplineId = "chemistry" | "hematology" | "microbiology" | "transfusion";

export type DacumDomainCode = "SC" | "PT" | "EI" | "RC" | "ER" | "SF" | "PR" | "QA";

export interface DacumDomainMeta {
  code: DacumDomainCode;
  name: string;
  shortName: string;
}

export interface DisciplineMeta {
  id: DisciplineId;
  name: string;
  shortName: string;
  color: string;
  softBg: string;
  borderColor: string;
  badgeClass: string;
  dacumCount: number;
  moduleCount: number;
  primarySources: string[];
}

export interface PodcastTurn {
  id: string;
  speaker: "Dr. Maya" | "Sam";
  text: string;
  chapterIndex: number;
  startSec?: number;
  endSec?: number;
}

export interface PodcastChapter {
  index: number;
  title: string;
  startSec: number;
  analogyId?: string;
  treeId?: string;
  summary: string;
}

export interface AnalogyCard {
  id: string;
  title: string;
  metaphorTitle: string;
  everydayParallel: string;
  labReality: string;
  svgType:
    | "order-of-draw"
    | "whmis-safety"
    | "hematopoiesis-factory"
    | "cbc-artifacts"
    | "bsc-airflow"
    | "biosafety-levels"
    | "igg-igm-bridge"
    | "ahg-coombs"
    | "westgard-lj"
    | "lab-math-scales"
    | "smear-stains"
    | "rbc-inclusions-histograms"
    | "gram-stain-wall"
    | "culture-media-buffet"
    | "abo-hh-sugars"
    | "abo-discrepancy-passport"
    | "spectrophotometer-ise"
    | "abg-seesaw-gap"
    | "microcytic-house"
    | "hemolysis-hb-gel"
    | "gp-cocci-tree"
    | "gp-bacilli-sentinel"
    | "rh-weak-partial-rhig"
    | "blood-group-palace"
    | "diabetes-lipids-cardiac"
    | "renal-urine-sediment"
    | "wbc-reactive-fluids"
    | "leukemia-who2022"
    | "enterobacterales-biochem"
    | "nonfermenters-fastidious"
    | "antibody-panel-detective"
    | "crossmatch-massive-tx"
    | "liver-bilirubin-enzymes"
    | "endocrine-tdm-tox"
    | "coag-cascade-highways"
    | "mixing-study-doacs"
    | "cbs-components-storage"
    | "transfusion-reactions-ttiss"
    | "anaerobes-ast-clsi"
    | "myco-tb-fungi"
    | "parasitology-malaria-virology"
    | "maldi-pcr-workflow"
    | "generic-flow";
  keyTakeaways: string[];
  canadaUpdate2026?: {
    title: string;
    legacyNote: string;
    modernRule: string;
  };
  sourceCitation: string;
}

export interface DecisionTreeNode {
  id: string;
  prompt: string;
  analogyHint?: string;
  isTerminal?: boolean;
  outcomeTitle?: string;
  outcomeAction?: string;
  canadaRule?: string;
  options?: {
    label: string;
    nextId: string;
    isBestPractice?: boolean;
    feedback?: string;
  }[];
}

export interface DecisionTree {
  id: string;
  title: string;
  subtitle: string;
  dacumCodes: string[];
  startNodeId: string;
  nodes: Record<string, DecisionTreeNode>;
}

export interface CheatSheetItem {
  category: string;
  rule: string;
  siValue?: string;
  examTrap: string;
  is2026Update?: boolean;
}

export interface Question {
  id: string;
  discipline: DisciplineId;
  moduleId?: string;
  dacumDomain: DacumDomainCode;
  dacumCode?: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  analogyRationale: string;
  distractorNotes: string[];
  sourceCitation: string;
  is2026Update?: boolean;
  canadaUpdateNote?: string;
  difficulty: "foundational" | "applied" | "case";
}

export interface StudyModule {
  id: string;
  code: string; // e.g. CC-1
  discipline: DisciplineId;
  order: number;
  title: string;
  subtitle: string;
  status: "ready" | "scheduled";
  releasePhase: number;
  estimatedMinutes: number;
  dacumDomains: DacumDomainCode[];
  dacumSummary: string;
  audioUrl?: string;
  audioDurationSec?: number;
  podcastChapters: PodcastChapter[];
  podcastTranscript: PodcastTurn[];
  analogies: AnalogyCard[];
  decisionTrees: DecisionTree[];
  cheatSheet: CheatSheetItem[];
  questions: Question[];
  sources: string[];
}

export interface CommutePack {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  focusTags: string[];
  audioUrl: string;
  audioDurationSec: number;
  podcastChapters: PodcastChapter[];
  podcastTranscript: PodcastTurn[];
  flashcards: {
    prompt: string;
    answer: string;
    trap?: string;
  }[];
}

export interface MockAttempt {
  id: string;
  mockId: string;
  mockTitle: string;
  mode: "tutor" | "timed" | "camlpr-strict";
  disciplines: DisciplineId[];
  completedAt: string;
  durationSec: number;
  score: number;
  total: number;
  percent: number;
  domainBreakdown: Record<DacumDomainCode, { correct: number; total: number }>;
  disciplineBreakdown: Record<DisciplineId, { correct: number; total: number }>;
  missedQuestionIds: string[];
}

export interface CoachNote {
  id: string;
  message: string;
  pinnedFocus?: string;
  pinnedModuleId?: string;
  createdAt: string;
}

export interface PortalState {
  completedModules: string[];
  audioProgress: Record<string, number>; // moduleId -> last position sec
  completedTrees: string[];
  answeredQuestions: Record<
    string,
    {
      correct: boolean;
      attempts: number;
      wrongCount: number;
      lastAnsweredAt: string;
      flagged: boolean;
      nextReviewAt?: string;
    }
  >;
  mockAttempts: MockAttempt[];
  dailyLogs: Record<
    string,
    {
      date: string;
      minutesStudied: number;
      modulesTouched: string[];
    }
  >;
  coachNotes: CoachNote[];
  lastActiveModuleId?: string;
  moduleNotes?: Record<string, string>;
  bookmarks?: string[];
  lastUpdatedAt: string;
}

import type { DisciplineId, StudyModule } from "@/types/portal";
import { CC1_MODULE } from "./cc1";
import { CC2_MODULE } from "./cc2";
import { CC3_MODULE } from "./cc3";
import { CC4_MODULE } from "./cc4";
import { CC5_MODULE } from "./cc5";
import { CC6_MODULE } from "./cc6";
import { CC7_MODULE } from "./cc7";
import { CC8_MODULE } from "./cc8";
import { HM1_MODULE } from "./hm1";
import { HM2_MODULE } from "./hm2";
import { HM3_MODULE } from "./hm3";
import { HM4_MODULE } from "./hm4";
import { HM5_MODULE } from "./hm5";
import { HM6_MODULE } from "./hm6";
import { HM7_MODULE } from "./hm7";
import { HM8_MODULE } from "./hm8";
import { MB1_MODULE } from "./mb1";
import { MB2_MODULE } from "./mb2";
import { MB3_MODULE } from "./mb3";
import { MB4_MODULE } from "./mb4";
import { MB5_MODULE } from "./mb5";
import { MB6_MODULE } from "./mb6";
import { MB7_MODULE } from "./mb7";
import { MB8_MODULE } from "./mb8";
import { MB9_MODULE } from "./mb9";
import { MB10_MODULE } from "./mb10";
import { TM1_MODULE } from "./tm1";
import { TM2_MODULE } from "./tm2";
import { TM3_MODULE } from "./tm3";
import { TM4_MODULE } from "./tm4";
import { TM5_MODULE } from "./tm5";
import { TM6_MODULE } from "./tm6";
import { TM7_MODULE } from "./tm7";
import { TM8_MODULE } from "./tm8";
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
  applyAudioTimings(CC7_MODULE),
  applyAudioTimings(HM7_MODULE),
  applyAudioTimings(MB7_MODULE),
  applyAudioTimings(TM7_MODULE),
  applyAudioTimings(CC8_MODULE),
  applyAudioTimings(HM8_MODULE),
  applyAudioTimings(MB8_MODULE),
  applyAudioTimings(TM8_MODULE),
  applyAudioTimings(MB9_MODULE),
  applyAudioTimings(MB10_MODULE),
];

const SCHEDULED_MODULES: StudyModule[] = [];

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

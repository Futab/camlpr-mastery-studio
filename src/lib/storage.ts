import fs from "fs";
import path from "path";
import type { PortalState } from "@/types/portal";

const STATE_KEY = "camlpr_portal_state_v1";
const LOCAL_FILE = path.join(process.cwd(), ".portal-state.json");

export function createDefaultState(): PortalState {
  return {
    completedModules: [],
    audioProgress: {},
    completedTrees: [],
    answeredQuestions: {},
    mockAttempts: [],
    dailyLogs: {},
    coachNotes: [
      {
        id: "welcome-note",
        message:
          "Welcome to your CAMLPR Study Studio! Start tonight with the gentle 40-question Diagnostic Calibration or jump straight into Clinical Chemistry Module 1 + Hematology Module 1. Take your 10-minute break halfway through — one step at a time toward January 25!",
        pinnedFocus: "Start with CC-1 & HM-1 (or the 40-Q Diagnostic)",
        pinnedModuleId: "cc-1",
        createdAt: new Date().toISOString(),
      },
    ],
    lastUpdatedAt: new Date().toISOString(),
  };
}

function getRedisConfig(): { url: string; token: string } | null {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (url && token) return { url, token };
  return null;
}

export function getStorageMode(): "cloud-redis" | "local-file" {
  return getRedisConfig() ? "cloud-redis" : "local-file";
}

export async function loadPortalState(): Promise<PortalState> {
  const redis = getRedisConfig();
  if (redis) {
    try {
      const res = await fetch(`${redis.url}/get/${STATE_KEY}`, {
        headers: { Authorization: `Bearer ${redis.token}` },
        cache: "no-store",
      });
      if (res.ok) {
        const data = (await res.json()) as { result?: string | null };
        if (data.result) {
          return JSON.parse(data.result) as PortalState;
        }
      }
    } catch {
      // Fall back to default state on transient network error
    }
    return createDefaultState();
  }

  try {
    if (fs.existsSync(LOCAL_FILE)) {
      const raw = fs.readFileSync(LOCAL_FILE, "utf-8");
      return JSON.parse(raw) as PortalState;
    }
  } catch {
    // Ignore corrupt local file
  }
  return createDefaultState();
}

export async function savePortalState(state: PortalState): Promise<PortalState> {
  const stamped: PortalState = {
    ...state,
    lastUpdatedAt: new Date().toISOString(),
  };
  const payload = JSON.stringify(stamped);
  const redis = getRedisConfig();
  if (redis) {
    const res = await fetch(redis.url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${redis.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(["SET", STATE_KEY, payload]),
    });
    if (!res.ok) {
      throw new Error(`Upstash SET failed with status ${res.status}`);
    }
    return stamped;
  }

  try {
    fs.writeFileSync(LOCAL_FILE, payload, "utf-8");
  } catch {
    // On read-only serverless fs without KV configured, browser localStorage still persists
  }
  return stamped;
}

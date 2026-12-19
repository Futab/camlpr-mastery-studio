"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { CoachNote, MockAttempt, PortalState } from "@/types/portal";
import { ALL_MODULES } from "@/data/modules";
import { DISCIPLINES } from "@/data/disciplines";

const LOCAL_STORAGE_KEY = "camlpr_studio_state_v1";
const ROLE_STORAGE_KEY = "camlpr_studio_role_v1";

const DEFAULT_CLIENT_STATE: PortalState = {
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
  moduleNotes: {},
  bookmarks: [],
  lastUpdatedAt: new Date().toISOString(),
};

function normalizeState(raw: PortalState): PortalState {
  return {
    ...DEFAULT_CLIENT_STATE,
    ...raw,
    completedModules: raw.completedModules ?? [],
    audioProgress: raw.audioProgress ?? {},
    completedTrees: raw.completedTrees ?? [],
    answeredQuestions: raw.answeredQuestions ?? {},
    mockAttempts: raw.mockAttempts ?? [],
    dailyLogs: raw.dailyLogs ?? {},
    coachNotes: raw.coachNotes ?? DEFAULT_CLIENT_STATE.coachNotes,
    moduleNotes: raw.moduleNotes ?? {},
    bookmarks: raw.bookmarks ?? [],
  };
}

export interface MilestoneBanner {
  id: string;
  title: string;
  subtitle: string;
}

interface ProgressContextValue {
  state: PortalState;
  role: "learner" | "coach" | null;
  storageMode: "cloud-redis" | "local-file" | "offline";
  syncStatus: "synced" | "saving" | "offline";
  milestone: MilestoneBanner | null;
  dismissMilestone: () => void;
  loginWithPin: (pin: string) => Promise<{ ok: boolean; role?: "learner" | "coach"; error?: string }>;
  logout: () => void;
  toggleModuleComplete: (moduleId: string) => void;
  saveAudioPosition: (moduleId: string, seconds: number) => void;
  setLastActiveModule: (moduleId: string) => void;
  saveModuleNote: (moduleId: string, text: string) => void;
  toggleBookmark: (key: string) => void;
  markTreeComplete: (treeId: string) => void;
  recordQuestionAnswer: (questionId: string, correct: boolean, flagged?: boolean) => void;
  toggleQuestionFlag: (questionId: string) => void;
  recordMockAttempt: (attempt: MockAttempt) => void;
  addCoachNote: (message: string, pinnedFocus?: string, pinnedModuleId?: string) => void;
  deleteCoachNote: (noteId: string) => void;
  logStudyMinutes: (minutes: number, moduleId?: string) => void;
  refreshFromServer: () => Promise<void>;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PortalState>(DEFAULT_CLIENT_STATE);
  const stateRef = useRef<PortalState>(DEFAULT_CLIENT_STATE);
  const [role, setRole] = useState<"learner" | "coach" | null>(null);
  const [storageMode, setStorageMode] = useState<"cloud-redis" | "local-file" | "offline">("local-file");
  const [syncStatus, setSyncStatus] = useState<"synced" | "saving" | "offline">("synced");
  const [milestone, setMilestone] = useState<MilestoneBanner | null>(null);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const milestoneTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showMilestone = useCallback((title: string, subtitle: string) => {
    setMilestone({ id: String(Date.now()), title, subtitle });
    if (milestoneTimerRef.current) clearTimeout(milestoneTimerRef.current);
    milestoneTimerRef.current = setTimeout(() => setMilestone(null), 8000);
  }, []);

  const dismissMilestone = useCallback(() => {
    setMilestone(null);
    if (milestoneTimerRef.current) clearTimeout(milestoneTimerRef.current);
  }, []);

  // Register PWA Service Worker
  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);

  const refreshFromServer = useCallback(async () => {
    try {
      const res = await fetch("/api/state", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as {
        state: PortalState;
        storageMode: "cloud-redis" | "local-file";
      };
      setStorageMode(data.storageMode);
      setState((prev) => {
        const localTime = new Date(prev.lastUpdatedAt || 0).getTime();
        const remoteTime = new Date(data.state.lastUpdatedAt || 0).getTime();
        const winner = normalizeState(remoteTime >= localTime ? data.state : prev);
        stateRef.current = winner;
        try {
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(winner));
        } catch {}
        return winner;
      });
      setSyncStatus("synced");
    } catch {
      setSyncStatus("offline");
      setStorageMode("offline");
    }
  }, []);

  useEffect(() => {
    try {
      const savedRole = localStorage.getItem(ROLE_STORAGE_KEY);
      if (savedRole === "learner" || savedRole === "coach") setRole(savedRole);
      const cached = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (cached) {
        const parsed = normalizeState(JSON.parse(cached) as PortalState);
        stateRef.current = parsed;
        setState(parsed);
      }
    } catch {}
    refreshFromServer();
  }, [refreshFromServer]);

  const updateAndPersist = useCallback((updater: (prev: PortalState) => PortalState) => {
    const next = normalizeState(updater(stateRef.current));
    const stamped: PortalState = { ...next, lastUpdatedAt: new Date().toISOString() };
    stateRef.current = stamped;
    setState(stamped);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(stamped));
    } catch {}
    setSyncStatus("saving");
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(async () => {
      try {
        const res = await fetch("/api/state", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ state: stateRef.current }),
        });
        if (res.ok) {
          const data = (await res.json()) as { storageMode?: "cloud-redis" | "local-file" };
          if (data.storageMode) setStorageMode(data.storageMode);
          setSyncStatus("synced");
        } else {
          setSyncStatus("offline");
        }
      } catch {
        setSyncStatus("offline");
      }
    }, 350);
  }, []);

  const loginWithPin = useCallback(async (pin: string) => {
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin }),
      });
      const data = (await res.json()) as { ok: boolean; role?: "learner" | "coach"; error?: string };
      if (data.ok && data.role) {
        setRole(data.role);
        try {
          localStorage.setItem(ROLE_STORAGE_KEY, data.role);
        } catch {}
        return { ok: true, role: data.role };
      }
      return { ok: false, error: data.error || "Incorrect PIN" };
    } catch {
      if (pin.trim() === "2019") {
        setRole("learner");
        localStorage.setItem(ROLE_STORAGE_KEY, "learner");
        return { ok: true, role: "learner" as const };
      }
      if (pin.trim() === "2026") {
        setRole("coach");
        localStorage.setItem(ROLE_STORAGE_KEY, "coach");
        return { ok: true, role: "coach" as const };
      }
      return { ok: false, error: "Incorrect PIN" };
    }
  }, []);

  const logout = useCallback(() => {
    setRole(null);
    try {
      localStorage.removeItem(ROLE_STORAGE_KEY);
    } catch {}
  }, []);

  const toggleModuleComplete = useCallback(
    (moduleId: string) => {
      const wasDone = stateRef.current.completedModules.includes(moduleId);
      updateAndPersist((prev) => {
        const exists = prev.completedModules.includes(moduleId);
        const completedModules = exists
          ? prev.completedModules.filter((id) => id !== moduleId)
          : [...prev.completedModules, moduleId];
        return { ...prev, completedModules, lastActiveModuleId: moduleId };
      });
      if (!wasDone) {
        const mod = ALL_MODULES.find((m) => m.id === moduleId);
        const nextCompleted = [...stateRef.current.completedModules];
        if (mod) {
          const discMods = ALL_MODULES.filter((m) => m.discipline === mod.discipline);
          const allDiscDone = discMods.every((m) => nextCompleted.includes(m.id));
          if (allDiscDone) {
            showMilestone(
              `Entire ${DISCIPLINES[mod.discipline].name} Completed!`,
              `All ${discMods.length}/${discMods.length} modules finished — incredible momentum toward January 25!`
            );
          } else {
            showMilestone(
              `${mod.code} Marked Complete!`,
              `${nextCompleted.length} of ${ALL_MODULES.length} CAMLPR modules mastered. One steady step at a time!`
            );
          }
        }
      }
    },
    [updateAndPersist, showMilestone]
  );

  const saveAudioPosition = useCallback(
    (moduleId: string, seconds: number) => {
      updateAndPersist((prev) => ({
        ...prev,
        lastActiveModuleId: moduleId,
        audioProgress: { ...prev.audioProgress, [moduleId]: Math.floor(seconds) },
      }));
    },
    [updateAndPersist]
  );

  const setLastActiveModule = useCallback(
    (moduleId: string) => {
      if (stateRef.current.lastActiveModuleId === moduleId) return;
      updateAndPersist((prev) => ({ ...prev, lastActiveModuleId: moduleId }));
    },
    [updateAndPersist]
  );

  const saveModuleNote = useCallback(
    (moduleId: string, text: string) => {
      updateAndPersist((prev) => ({
        ...prev,
        moduleNotes: { ...(prev.moduleNotes ?? {}), [moduleId]: text },
      }));
    },
    [updateAndPersist]
  );

  const toggleBookmark = useCallback(
    (key: string) => {
      updateAndPersist((prev) => {
        const list = prev.bookmarks ?? [];
        const exists = list.includes(key);
        return {
          ...prev,
          bookmarks: exists ? list.filter((k) => k !== key) : [key, ...list],
        };
      });
    },
    [updateAndPersist]
  );

  const markTreeComplete = useCallback(
    (treeId: string) => {
      if (stateRef.current.completedTrees.includes(treeId)) return;
      updateAndPersist((prev) =>
        prev.completedTrees.includes(treeId)
          ? prev
          : { ...prev, completedTrees: [...prev.completedTrees, treeId] }
      );
    },
    [updateAndPersist]
  );

  const recordQuestionAnswer = useCallback(
    (questionId: string, correct: boolean, flagged?: boolean) => {
      updateAndPersist((prev) => {
        const old = prev.answeredQuestions[questionId];
        const wrongCount = (old?.wrongCount || 0) + (correct ? 0 : 1);
        const daysUntilReview = correct ? (wrongCount > 0 ? 3 : 7) : 1;
        const nextReviewAt = new Date(Date.now() + daysUntilReview * 86400000).toISOString();
        return {
          ...prev,
          answeredQuestions: {
            ...prev.answeredQuestions,
            [questionId]: {
              correct,
              attempts: (old?.attempts || 0) + 1,
              wrongCount,
              lastAnsweredAt: new Date().toISOString(),
              flagged: flagged ?? old?.flagged ?? !correct,
              nextReviewAt,
            },
          },
        };
      });
    },
    [updateAndPersist]
  );

  const toggleQuestionFlag = useCallback(
    (questionId: string) => {
      updateAndPersist((prev) => {
        const old = prev.answeredQuestions[questionId];
        return {
          ...prev,
          answeredQuestions: {
            ...prev.answeredQuestions,
            [questionId]: {
              correct: old?.correct ?? false,
              attempts: old?.attempts ?? 0,
              wrongCount: old?.wrongCount ?? 0,
              lastAnsweredAt: old?.lastAnsweredAt ?? new Date().toISOString(),
              flagged: !(old?.flagged ?? false),
              nextReviewAt: old?.nextReviewAt,
            },
          },
        };
      });
    },
    [updateAndPersist]
  );

  const recordMockAttempt = useCallback(
    (attempt: MockAttempt) => {
      updateAndPersist((prev) => {
        const today = new Date().toISOString().slice(0, 10);
        const prevLog = prev.dailyLogs[today] || { date: today, minutesStudied: 0, modulesTouched: [] };
        const addedMins = Math.max(1, Math.round(attempt.durationSec / 60));
        return {
          ...prev,
          mockAttempts: [attempt, ...prev.mockAttempts],
          dailyLogs: {
            ...prev.dailyLogs,
            [today]: {
              ...prevLog,
              minutesStudied: prevLog.minutesStudied + addedMins,
            },
          },
        };
      });
      if (attempt.percent >= 75 && attempt.total >= 15) {
        showMilestone(
          `Strong CAMLPR Run — ${attempt.percent}% (${attempt.score}/${attempt.total})!`,
          `Logged to your Coach Dashboard. Keep locking in those Canadian bench instincts!`
        );
      }
    },
    [updateAndPersist, showMilestone]
  );

  const addCoachNote = useCallback(
    (message: string, pinnedFocus?: string, pinnedModuleId?: string) => {
      const note: CoachNote = {
        id: `note-${Date.now()}`,
        message: message.trim(),
        pinnedFocus: pinnedFocus?.trim() || undefined,
        pinnedModuleId: pinnedModuleId || undefined,
        createdAt: new Date().toISOString(),
      };
      updateAndPersist((prev) => ({
        ...prev,
        coachNotes: [note, ...prev.coachNotes],
      }));
    },
    [updateAndPersist]
  );

  const deleteCoachNote = useCallback(
    (noteId: string) => {
      updateAndPersist((prev) => ({
        ...prev,
        coachNotes: prev.coachNotes.filter((n) => n.id !== noteId),
      }));
    },
    [updateAndPersist]
  );

  const logStudyMinutes = useCallback(
    (minutes: number, moduleId?: string) => {
      updateAndPersist((prev) => {
        const today = new Date().toISOString().slice(0, 10);
        const prevLog = prev.dailyLogs[today] || { date: today, minutesStudied: 0, modulesTouched: [] };
        const modulesTouched =
          moduleId && !prevLog.modulesTouched.includes(moduleId)
            ? [...prevLog.modulesTouched, moduleId]
            : prevLog.modulesTouched;
        return {
          ...prev,
          dailyLogs: {
            ...prev.dailyLogs,
            [today]: {
              date: today,
              minutesStudied: prevLog.minutesStudied + minutes,
              modulesTouched,
            },
          },
        };
      });
    },
    [updateAndPersist]
  );

  return (
    <ProgressContext.Provider
      value={{
        state,
        role,
        storageMode,
        syncStatus,
        milestone,
        dismissMilestone,
        loginWithPin,
        logout,
        toggleModuleComplete,
        saveAudioPosition,
        setLastActiveModule,
        saveModuleNote,
        toggleBookmark,
        markTreeComplete,
        recordQuestionAnswer,
        toggleQuestionFlag,
        recordMockAttempt,
        addCoachNote,
        deleteCoachNote,
        logStudyMinutes,
        refreshFromServer,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used inside ProgressProvider");
  return ctx;
}

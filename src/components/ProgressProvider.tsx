"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { CoachNote, MockAttempt, PortalState } from "@/types/portal";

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
  lastUpdatedAt: new Date().toISOString(),
};

interface ProgressContextValue {
  state: PortalState;
  role: "learner" | "coach" | null;
  storageMode: "cloud-redis" | "local-file" | "offline";
  syncStatus: "synced" | "saving" | "offline";
  loginWithPin: (pin: string) => Promise<{ ok: boolean; role?: "learner" | "coach"; error?: string }>;
  logout: () => void;
  toggleModuleComplete: (moduleId: string) => void;
  saveAudioPosition: (moduleId: string, seconds: number) => void;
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
  const [role, setRole] = useState<"learner" | "coach" | null>(null);
  const [storageMode, setStorageMode] = useState<"cloud-redis" | "local-file" | "offline">("local-file");
  const [syncStatus, setSyncStatus] = useState<"synced" | "saving" | "offline">("synced");
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Register PWA Service Worker
  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);

  // Load role & cached local state immediately, then hydrate from server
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
        // Prefer whichever has more data or newer timestamp
        const winner = remoteTime >= localTime ? data.state : prev;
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
        setState(JSON.parse(cached) as PortalState);
      }
    } catch {}
    refreshFromServer();
  }, [refreshFromServer]);

  const persistState = useCallback((next: PortalState) => {
    const stamped: PortalState = { ...next, lastUpdatedAt: new Date().toISOString() };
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
          body: JSON.stringify({ state: stamped }),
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
      // Offline PIN fallback so tablet works outside without Wi-Fi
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
      const exists = state.completedModules.includes(moduleId);
      const completedModules = exists
        ? state.completedModules.filter((id) => id !== moduleId)
        : [...state.completedModules, moduleId];
      persistState({ ...state, completedModules });
    },
    [state, persistState]
  );

  const saveAudioPosition = useCallback(
    (moduleId: string, seconds: number) => {
      persistState({
        ...state,
        audioProgress: { ...state.audioProgress, [moduleId]: Math.floor(seconds) },
      });
    },
    [state, persistState]
  );

  const markTreeComplete = useCallback(
    (treeId: string) => {
      if (state.completedTrees.includes(treeId)) return;
      persistState({ ...state, completedTrees: [...state.completedTrees, treeId] });
    },
    [state, persistState]
  );

  const recordQuestionAnswer = useCallback(
    (questionId: string, correct: boolean, flagged?: boolean) => {
      const prev = state.answeredQuestions[questionId];
      const wrongCount = (prev?.wrongCount || 0) + (correct ? 0 : 1);
      const daysUntilReview = correct ? (wrongCount > 0 ? 3 : 7) : 1;
      const nextReviewAt = new Date(Date.now() + daysUntilReview * 86400000).toISOString();
      persistState({
        ...state,
        answeredQuestions: {
          ...state.answeredQuestions,
          [questionId]: {
            correct,
            attempts: (prev?.attempts || 0) + 1,
            wrongCount,
            lastAnsweredAt: new Date().toISOString(),
            flagged: flagged ?? prev?.flagged ?? !correct,
            nextReviewAt,
          },
        },
      });
    },
    [state, persistState]
  );

  const toggleQuestionFlag = useCallback(
    (questionId: string) => {
      const prev = state.answeredQuestions[questionId];
      persistState({
        ...state,
        answeredQuestions: {
          ...state.answeredQuestions,
          [questionId]: {
            correct: prev?.correct ?? false,
            attempts: prev?.attempts ?? 0,
            wrongCount: prev?.wrongCount ?? 0,
            lastAnsweredAt: prev?.lastAnsweredAt ?? new Date().toISOString(),
            flagged: !(prev?.flagged ?? false),
            nextReviewAt: prev?.nextReviewAt,
          },
        },
      });
    },
    [state, persistState]
  );

  const recordMockAttempt = useCallback(
    (attempt: MockAttempt) => {
      const today = new Date().toISOString().slice(0, 10);
      const prevLog = state.dailyLogs[today] || { date: today, minutesStudied: 0, modulesTouched: [] };
      const addedMins = Math.max(1, Math.round(attempt.durationSec / 60));
      persistState({
        ...state,
        mockAttempts: [attempt, ...state.mockAttempts],
        dailyLogs: {
          ...state.dailyLogs,
          [today]: {
            ...prevLog,
            minutesStudied: prevLog.minutesStudied + addedMins,
          },
        },
      });
    },
    [state, persistState]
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
      persistState({
        ...state,
        coachNotes: [note, ...state.coachNotes],
      });
    },
    [state, persistState]
  );

  const deleteCoachNote = useCallback(
    (noteId: string) => {
      persistState({
        ...state,
        coachNotes: state.coachNotes.filter((n) => n.id !== noteId),
      });
    },
    [state, persistState]
  );

  const logStudyMinutes = useCallback(
    (minutes: number, moduleId?: string) => {
      const today = new Date().toISOString().slice(0, 10);
      const prevLog = state.dailyLogs[today] || { date: today, minutesStudied: 0, modulesTouched: [] };
      const modulesTouched =
        moduleId && !prevLog.modulesTouched.includes(moduleId)
          ? [...prevLog.modulesTouched, moduleId]
          : prevLog.modulesTouched;
      persistState({
        ...state,
        dailyLogs: {
          ...state.dailyLogs,
          [today]: {
            date: today,
            minutesStudied: prevLog.minutesStudied + minutes,
            modulesTouched,
          },
        },
      });
    },
    [state, persistState]
  );

  return (
    <ProgressContext.Provider
      value={{
        state,
        role,
        storageMode,
        syncStatus,
        loginWithPin,
        logout,
        toggleModuleComplete,
        saveAudioPosition,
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

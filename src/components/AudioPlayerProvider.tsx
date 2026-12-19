"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useProgress } from "./ProgressProvider";

export interface GlobalAudioTrack {
  id: string;
  code: string;
  title: string;
  subtitle?: string;
  album: string;
  audioUrl: string;
  durationSec: number;
  href: string;
}

interface AudioPlayerContextValue {
  track: GlobalAudioTrack | null;
  playing: boolean;
  currentTime: number;
  duration: number;
  rate: number;
  dockVisible: boolean;
  fullPlayerId: string | null;
  loadTrack: (track: GlobalAudioTrack, autoPlay?: boolean, seekToSec?: number) => void;
  togglePlay: () => void;
  pause: () => void;
  seekTo: (sec: number) => void;
  skip: (deltaSec: number) => void;
  setPlaybackRate: (nextRate: number) => void;
  dismissDock: () => void;
  setFullPlayerId: (id: string | null) => void;
}

const AudioPlayerContext = createContext<AudioPlayerContextValue | null>(null);

export function AudioPlayerProvider({ children }: { children: React.ReactNode }) {
  const { state, saveAudioPosition, logStudyMinutes } = useProgress();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [track, setTrack] = useState<GlobalAudioTrack | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(1200);
  const [rate, setRate] = useState(1.0);
  const [dockVisible, setDockVisible] = useState(false);
  const [fullPlayerId, setFullPlayerId] = useState<string | null>(null);

  const trackRef = useRef<GlobalAudioTrack | null>(null);
  const rateRef = useRef(1.0);
  const pendingSeekRef = useRef<number | null>(null);
  const lastSavedSecRef = useRef(0);
  const savedMapRef = useRef(state.audioProgress);

  useEffect(() => {
    savedMapRef.current = state.audioProgress;
  }, [state.audioProgress]);

  useEffect(() => {
    trackRef.current = track;
  }, [track]);

  useEffect(() => {
    rateRef.current = rate;
    if (audioRef.current) audioRef.current.playbackRate = rate;
  }, [rate]);

  // Phone lock-screen MediaSession integration
  useEffect(() => {
    if (!track || typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: `${track.code}: ${track.title}`,
      artist: "Dr. Maya & Sam · CAMLPR Studio",
      album: track.album,
    });
    navigator.mediaSession.setActionHandler("play", () => audioRef.current?.play().catch(() => {}));
    navigator.mediaSession.setActionHandler("pause", () => audioRef.current?.pause());
    navigator.mediaSession.setActionHandler("seekbackward", () => {
      if (audioRef.current) {
        audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 15);
      }
    });
    navigator.mediaSession.setActionHandler("seekforward", () => {
      if (audioRef.current) {
        audioRef.current.currentTime = Math.min(
          audioRef.current.duration || duration,
          audioRef.current.currentTime + 15
        );
      }
    });
  }, [track, duration]);

  const loadTrack = useCallback(
    (next: GlobalAudioTrack, autoPlay = false, seekToSec?: number) => {
      const el = audioRef.current;
      const isSame = trackRef.current?.id === next.id;
      const savedSec = savedMapRef.current[next.id] || 0;
      const startSec = seekToSec !== undefined ? seekToSec : savedSec > 5 && savedSec < next.durationSec - 10 ? savedSec : 0;

      if (isSame && el) {
        if (seekToSec !== undefined) {
          el.currentTime = Math.max(0, Math.min(el.duration || next.durationSec, seekToSec));
          setCurrentTime(el.currentTime);
        }
        setDockVisible(true);
        if (autoPlay) {
          el.playbackRate = rateRef.current;
          el.play().catch(() => {});
        }
        return;
      }

      trackRef.current = next;
      setTrack(next);
      setDuration(next.durationSec || 1200);
      setCurrentTime(startSec);
      lastSavedSecRef.current = startSec;
      pendingSeekRef.current = startSec;
      setDockVisible(true);

      if (el) {
        el.src = next.audioUrl;
        el.load();
        el.playbackRate = rateRef.current;
        if (autoPlay) {
          el.play().catch(() => {});
        } else {
          setPlaying(false);
        }
      }
    },
    []
  );

  const togglePlay = useCallback(() => {
    const el = audioRef.current;
    if (!el || !trackRef.current) return;
    if (el.paused) {
      el.playbackRate = rateRef.current;
      setDockVisible(true);
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, []);

  const pause = useCallback(() => {
    audioRef.current?.pause();
  }, []);

  const seekTo = useCallback((sec: number) => {
    const el = audioRef.current;
    if (!el) return;
    const maxDur = Number.isFinite(el.duration) && el.duration > 0 ? el.duration : duration;
    const clamped = Math.max(0, Math.min(maxDur, sec));
    el.currentTime = clamped;
    setCurrentTime(clamped);
  }, [duration]);

  const skip = useCallback((deltaSec: number) => {
    const el = audioRef.current;
    if (!el) return;
    const maxDur = Number.isFinite(el.duration) && el.duration > 0 ? el.duration : duration;
    const clamped = Math.max(0, Math.min(maxDur, el.currentTime + deltaSec));
    el.currentTime = clamped;
    setCurrentTime(clamped);
  }, [duration]);

  const setPlaybackRate = useCallback((nextRate: number) => {
    setRate(nextRate);
    if (audioRef.current) audioRef.current.playbackRate = nextRate;
  }, []);

  const dismissDock = useCallback(() => {
    audioRef.current?.pause();
    setDockVisible(false);
  }, []);

  return (
    <AudioPlayerContext.Provider
      value={{
        track,
        playing,
        currentTime,
        duration,
        rate,
        dockVisible,
        fullPlayerId,
        loadTrack,
        togglePlay,
        pause,
        seekTo,
        skip,
        setPlaybackRate,
        dismissDock,
        setFullPlayerId,
      }}
    >
      <audio
        ref={audioRef}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 10) setDuration(d);
          if (pendingSeekRef.current !== null && pendingSeekRef.current > 0) {
            const target = Math.min(d > 10 ? d - 5 : pendingSeekRef.current, pendingSeekRef.current);
            e.currentTarget.currentTime = Math.max(0, target);
            setCurrentTime(Math.max(0, target));
            pendingSeekRef.current = null;
          }
          e.currentTarget.playbackRate = rateRef.current;
        }}
        onTimeUpdate={(e) => {
          const t = e.currentTarget.currentTime;
          setCurrentTime(t);
          if (trackRef.current && Math.abs(t - lastSavedSecRef.current) >= 10) {
            lastSavedSecRef.current = t;
            saveAudioPosition(trackRef.current.id, Math.floor(t));
          }
        }}
        onPlay={() => setPlaying(true)}
        onPause={() => {
          setPlaying(false);
          const el = audioRef.current;
          if (el && trackRef.current && el.currentTime > 5) {
            saveAudioPosition(trackRef.current.id, Math.floor(el.currentTime));
            logStudyMinutes(1, trackRef.current.id);
          }
        }}
        onEnded={() => {
          setPlaying(false);
          if (trackRef.current) {
            saveAudioPosition(trackRef.current.id, Math.floor(duration));
            logStudyMinutes(Math.max(5, Math.round(duration / 60)), trackRef.current.id);
          }
        }}
      />
      {children}
    </AudioPlayerContext.Provider>
  );
}

export function useAudioPlayer() {
  const ctx = useContext(AudioPlayerContext);
  if (!ctx) throw new Error("useAudioPlayer must be used inside AudioPlayerProvider");
  return ctx;
}

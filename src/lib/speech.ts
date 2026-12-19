"use client";

let currentUtterance: SpeechSynthesisUtterance | null = null;

export function isSpeechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function stopSpeaking(): void {
  if (!isSpeechSupported()) return;
  window.speechSynthesis.cancel();
  currentUtterance = null;
}

export function speakText(
  text: string,
  opts?: { rate?: number; onEnd?: () => void; onStart?: () => void }
): void {
  if (!isSpeechSupported()) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";
  utter.rate = opts?.rate ?? 0.96;

  // Prefer natural US English female/conversational voice available on Windows/Mac/iOS/Android
  const voices = window.speechSynthesis.getVoices();
  const preferred =
    voices.find((v) => v.lang === "en-US" && /ava|aria|jenny|samantha|natural|google us/i.test(v.name)) ||
    voices.find((v) => v.lang === "en-US") ||
    voices.find((v) => v.lang.startsWith("en"));
  if (preferred) utter.voice = preferred;

  utter.onstart = () => opts?.onStart?.();
  utter.onend = () => {
    currentUtterance = null;
    opts?.onEnd?.();
  };
  utter.onerror = () => {
    currentUtterance = null;
    opts?.onEnd?.();
  };
  currentUtterance = utter;
  window.speechSynthesis.speak(utter);
}

export function getActiveUtterance(): SpeechSynthesisUtterance | null {
  return currentUtterance;
}

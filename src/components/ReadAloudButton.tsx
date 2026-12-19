"use client";

import React, { useEffect, useState } from "react";
import { Volume2, Square } from "lucide-react";
import { isSpeechSupported, speakText, stopSpeaking } from "@/lib/speech";

interface ReadAloudButtonProps {
  text: string;
  label?: string;
  compact?: boolean;
  className?: string;
}

export function ReadAloudButton({
  text,
  label = "Listen",
  compact = false,
  className = "",
}: ReadAloudButtonProps) {
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    setSupported(isSpeechSupported());
    return () => {
      if (speaking) stopSpeaking();
    };
  }, [speaking]);

  if (!supported) return null;

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
    } else {
      speakText(text, {
        onStart: () => setSpeaking(true),
        onEnd: () => setSpeaking(false),
      });
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      title={speaking ? "Stop reading aloud" : "Click to read aloud"}
      className={`inline-flex items-center gap-1.5 rounded-full border transition-all text-xs font-medium ${
        speaking
          ? "bg-teal-700 text-white border-teal-700 shadow-sm"
          : "bg-[#F3EDE2] dark:bg-slate-800 text-[#1F2937] dark:text-slate-100 border-[#E6DDD0] dark:border-slate-700 hover:bg-[#EAE1D2] dark:hover:bg-slate-700"
      } ${compact ? "px-2.5 py-1" : "px-3 py-1.5"} ${className}`}
    >
      {speaking ? (
        <>
          <Square className="w-3 h-3 fill-current" />
          <span>Stop</span>
        </>
      ) : (
        <>
          <Volume2 className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

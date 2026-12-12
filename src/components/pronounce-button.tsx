"use client";

import { useEffect, useState } from "react";
import styles from "./pronounce-button.module.css";

type PronounceButtonProps = {
  text: string;
  label?: string;
  compact?: boolean;
  playingLabel?: string;
  deviceVoiceTitle?: string;
  unavailableTitle?: string;
};

export function PronounceButton({
  text,
  label = "Hear it",
  compact = false,
  playingLabel = "Playing",
  deviceVoiceTitle = "Play with your device's Korean voice",
  unavailableTitle = "Speech is unavailable in this browser",
}: PronounceButtonProps) {
  const [isAvailable, setIsAvailable] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setIsAvailable("speechSynthesis" in window && "SpeechSynthesisUtterance" in window);
    });

    return () => {
      window.cancelAnimationFrame(frame);
      window.speechSynthesis?.cancel();
    };
  }, []);

  function pronounce() {
    if (!isAvailable) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const koreanVoice = window.speechSynthesis
      .getVoices()
      .find((voice) => voice.lang.toLowerCase().startsWith("ko"));

    utterance.lang = "ko-KR";
    utterance.rate = 0.78;
    if (koreanVoice) utterance.voice = koreanVoice;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }

  return (
    <button
      className={styles.button}
      data-compact={compact}
      data-speaking={isSpeaking}
      type="button"
      disabled={!isAvailable}
      onClick={pronounce}
      aria-label={`${label}: ${text}, using your device voice`}
      title={isAvailable ? deviceVoiceTitle : unavailableTitle}
    >
      <span aria-hidden="true">{isSpeaking ? "◼" : "▶"}</span>
      {isSpeaking ? playingLabel : label}
    </button>
  );
}

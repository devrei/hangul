"use client";

import { useMemo, useState } from "react";
import { PronounceButton } from "./pronounce-button";
import styles from "./syllable-builder.module.css";

type Jamo = {
  character: string;
  name: string;
  sound: string;
  index: number;
};

const INITIALS: Jamo[] = [
  { character: "ㄱ", name: "giyeok", sound: "g / k", index: 0 },
  { character: "ㄴ", name: "nieun", sound: "n", index: 2 },
  { character: "ㄷ", name: "digeut", sound: "d / t", index: 3 },
  { character: "ㄹ", name: "rieul", sound: "r / l", index: 5 },
  { character: "ㅁ", name: "mieum", sound: "m", index: 6 },
  { character: "ㅂ", name: "bieup", sound: "b / p", index: 7 },
  { character: "ㅅ", name: "siot", sound: "s", index: 9 },
  { character: "ㅇ", name: "ieung", sound: "silent", index: 11 },
];

const VOWELS: Jamo[] = [
  { character: "ㅏ", name: "a", sound: "a", index: 0 },
  { character: "ㅑ", name: "ya", sound: "ya", index: 2 },
  { character: "ㅓ", name: "eo", sound: "eo", index: 4 },
  { character: "ㅕ", name: "yeo", sound: "yeo", index: 6 },
  { character: "ㅗ", name: "o", sound: "o", index: 8 },
  { character: "ㅜ", name: "u", sound: "u", index: 13 },
  { character: "ㅡ", name: "eu", sound: "eu", index: 18 },
  { character: "ㅣ", name: "i", sound: "i", index: 20 },
];

const FINALS: Jamo[] = [
  { character: "—", name: "no final", sound: "open", index: 0 },
  { character: "ㄱ", name: "giyeok", sound: "k", index: 1 },
  { character: "ㄴ", name: "nieun", sound: "n", index: 4 },
  { character: "ㄹ", name: "rieul", sound: "l", index: 8 },
  { character: "ㅁ", name: "mieum", sound: "m", index: 16 },
];

function composeSyllable(initial: Jamo, vowel: Jamo, final: Jamo) {
  const codePoint = 0xac00 + (initial.index * 21 + vowel.index) * 28 + final.index;
  return String.fromCodePoint(codePoint);
}

export function SyllableBuilder() {
  const [initial, setInitial] = useState(INITIALS[0]);
  const [vowel, setVowel] = useState(VOWELS[0]);
  const [final, setFinal] = useState(FINALS[0]);
  const syllable = useMemo(() => composeSyllable(initial, vowel, final), [initial, vowel, final]);

  return (
    <div className={styles.builder}>
      <div className={styles.controls}>
        <JamoGroup label="1 · Starting sound" items={INITIALS} selected={initial} onSelect={setInitial} />
        <JamoGroup label="2 · Vowel" items={VOWELS} selected={vowel} onSelect={setVowel} />
        <JamoGroup label="3 · Final sound (optional)" items={FINALS} selected={final} onSelect={setFinal} />
      </div>

      <div className={styles.resultPanel}>
        <p className={styles.resultLabel}>Your syllable</p>
        <div className={styles.result} aria-live="polite" aria-label={`Composed syllable ${syllable}`}>
          {syllable}
        </div>
        <div className={styles.equation} aria-hidden="true">
          <span>{initial.character}</span>
          <b>+</b>
          <span>{vowel.character}</span>
          {final.index > 0 && <><b>+</b><span>{final.character}</span></>}
          <b>=</b>
          <strong>{syllable}</strong>
        </div>
        <p className={styles.explanation}>
          <strong>{initial.name}</strong> begins the block, <strong>{vowel.name}</strong> gives it a voice
          {final.index > 0 ? <>, and <strong>{final.name}</strong> closes it.</> : "."}
        </p>
        <div className={styles.actions}>
          <PronounceButton label={`Hear ${syllable}`} text={syllable} />
          <button
            className={styles.reset}
            type="button"
            onClick={() => { setInitial(INITIALS[0]); setVowel(VOWELS[0]); setFinal(FINALS[0]); }}
          >
            Reset to 가
          </button>
        </div>
      </div>
    </div>
  );
}

function JamoGroup({
  label,
  items,
  selected,
  onSelect,
}: {
  label: string;
  items: Jamo[];
  selected: Jamo;
  onSelect: (item: Jamo) => void;
}) {
  return (
    <fieldset className={styles.group}>
      <legend>{label}</legend>
      <div className={styles.options}>
        {items.map((item) => (
          <button
            className={styles.jamoButton}
            data-selected={selected === item}
            key={`${item.character}-${item.index}`}
            type="button"
            aria-pressed={selected === item}
            aria-label={`${item.name}, sound ${item.sound}`}
            onClick={() => onSelect(item)}
          >
            <span>{item.character}</span>
            <small>{item.sound}</small>
          </button>
        ))}
      </div>
    </fieldset>
  );
}

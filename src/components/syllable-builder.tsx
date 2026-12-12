"use client";

import { startTransition, useMemo, useState, ViewTransition } from "react";
import type { BuilderCopy } from "@/lib/i18n";
import { PronounceButton } from "./pronounce-button";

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
  // Unicode orders modern Hangul as 19 initials × 21 vowels × 28 finals.
  // Each jamo's index is its position in that complete table, not in the curated arrays above.
  const codePoint = 0xac00 + (initial.index * 21 + vowel.index) * 28 + final.index;
  return String.fromCodePoint(codePoint);
}

export function SyllableBuilder({
  copy,
  audioCopy,
  composedSyllableLabel,
}: {
  copy: BuilderCopy;
  audioCopy: { playing: string; deviceVoice: string; unavailable: string };
  composedSyllableLabel: string;
}) {
  const [initial, setInitial] = useState(INITIALS[0]);
  const [vowel, setVowel] = useState(VOWELS[0]);
  const [final, setFinal] = useState(FINALS[0]);
  const syllable = useMemo(() => composeSyllable(initial, vowel, final), [initial, vowel, final]);
  const finalItems = useMemo(
    () => FINALS.map((item) => item.index === 0 ? { ...item, name: copy.noFinal, sound: copy.open } : item),
    [copy.noFinal, copy.open],
  );

  return (
    <div className="syllable-builder">
      <div className="controls">
        <JamoGroup label={`1 · ${copy.startingSound}`} items={INITIALS} selected={initial} onSelect={(j) => startTransition(() => setInitial(j))} />
        <JamoGroup label={`2 · ${copy.vowel}`} items={VOWELS} selected={vowel} onSelect={(j) => startTransition(() => setVowel(j))} />
        <JamoGroup label={`3 · ${copy.finalSound} (${copy.optional})`} items={finalItems} selected={final} onSelect={(j) => startTransition(() => setFinal(j))} />
      </div>

      <div className="result-panel">
        <p className="result-label">{copy.yourSyllable}</p>
        <div
          className="result"
          lang="ko"
          aria-live="polite"
          aria-label={composedSyllableLabel.replace("{syllable}", syllable)}
        >
          {/* The live region stays; only the glyph inside is swapped, so each new block snaps in
              while screen readers still hear it. */}
          <ViewTransition key={syllable} enter="snap" exit="fade-out" default="none">
            <span className="glyph">{syllable}</span>
          </ViewTransition>
        </div>
        <div className="equation" aria-hidden="true">
          <span>{initial.character}</span>
          <b>+</b>
          <span>{vowel.character}</span>
          {final.index > 0 && <><b>+</b><span>{final.character}</span></>}
          <b>=</b>
          <strong>{syllable}</strong>
        </div>
        <TemplateExplanation
          template={final.index > 0 ? copy.explanationFinal : copy.explanationOpen}
          values={{ initial: initial.name, vowel: vowel.name, final: final.name }}
        />
        <div className="actions">
          <PronounceButton
            label={copy.hear.replace("{syllable}", syllable)}
            text={syllable}
            playingLabel={audioCopy.playing}
            deviceVoiceTitle={audioCopy.deviceVoice}
            unavailableTitle={audioCopy.unavailable}
          />
          <button
            className="reset"
            type="button"
            onClick={() => startTransition(() => { setInitial(INITIALS[0]); setVowel(VOWELS[0]); setFinal(FINALS[0]); })}
          >
            {copy.reset}
          </button>
        </div>
      </div>
    </div>
  );
}

function TemplateExplanation({
  template,
  values,
}: {
  template: string;
  values: Record<"initial" | "vowel" | "final", string>;
}) {
  const parts = template.split(/(\{initial\}|\{vowel\}|\{final\})/g);

  return (
    <p className="explanation">
      {parts.map((part, index) => {
        const key = part.slice(1, -1) as keyof typeof values;
        return part in { "{initial}": true, "{vowel}": true, "{final}": true }
          ? <strong key={`${part}-${index}`}>{values[key]}</strong>
          : part;
      })}
    </p>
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
    <fieldset className="group">
      <legend>{label}</legend>
      <div className="options">
        {items.map((item) => (
          <button
            className="jamo"
            key={`${item.character}-${item.index}`}
            type="button"
            aria-pressed={selected.index === item.index}
            aria-label={`${item.name}, sound ${item.sound}`}
            onClick={() => onSelect(item)}
          >
            <span lang="ko">{item.character}</span>
            <small>{item.sound}</small>
          </button>
        ))}
      </div>
    </fieldset>
  );
}

"use client";

import { useState } from "react";
import { lettersOf, split } from "@/lib/hangul/jamo.ts";
import styles from "@/app/ai/ai.module.css";

export interface Mistake {
  id: string;
  task: "split" | "spell" | "build" | "final" | "swap";
  pool: string;
  /** The block or word asked about; for build, the letters. */
  subject: string;
  /** For swap: which letter changes to what. */
  change: string;
  answer: string;
  got: string;
  /** True when the model gave no answer it could be graded on. */
  noAnswer: boolean;
}

const taskName: Record<Mistake["task"], string> = {
  split: "Split a block", spell: "Spell a word", build: "Build a block", final: "Final letter", swap: "Swap a letter",
};

/** Cards shown before "Show all": enough to see the pattern without burying the page. */
const FIRST = 12;

const filters = [
  { key: "all", label: "All wrong" },
  { key: "split", label: "Split" },
  { key: "spell", label: "Spell" },
  { key: "build", label: "Build" },
  { key: "final", label: "Final" },
  { key: "swap", label: "Swap" },
  { key: "none", label: "No answer" },
] as const;

type FilterKey = (typeof filters)[number]["key"];

/** Build and swap answer with a block: show its letters too, so the wrong one can be marked. */
function letters(task: Mistake["task"], text: string): string[] {
  if (task === "build" || task === "swap") {
    const b = split(text);
    return b ? lettersOf(b) : [text];
  }
  return text.split(" ").filter(Boolean);
}

/** Which of `got` are not in the longest run the two lists share, in order. A dropped
 * letter then marks only itself, not every letter after it. */
function strays(got: string[], right: string[]): boolean[] {
  const n = got.length, m = right.length;
  const L = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      L[i][j] = got[i] === right[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = new Array<boolean>(n).fill(true);
  for (let i = 0, j = 0; i < n && j < m;) {
    if (got[i] === right[j]) { out[i] = false; i++; j++; }
    else if (L[i + 1][j] >= L[i][j + 1]) i++;
    else j++;
  }
  return out;
}

function Letters({ items, against }: { items: string[]; against?: string[] }) {
  const wrong = against ? strays(items, against) : [];
  return (
    <span className={styles.letters} lang="ko">
      {items.map((l, i) => (
        <span className={wrong[i] ? styles.letterWrong : undefined} key={i}>{l}</span>
      ))}
    </span>
  );
}

function Card({ m }: { m: Mistake }) {
  const blockAnswer = m.task === "build" || m.task === "swap";
  const right = letters(m.task, m.answer);
  const got = m.noAnswer ? [] : letters(m.task, m.got);
  return (
    <li className={styles.mistake}>
      <div className={styles.mistakeTop}>
        <span>{taskName[m.task]}</span>
        <span>{m.pool === "common" ? "everyday" : "rare"}</span>
      </div>
      <p className={styles.mistakeSubject} lang="ko">
        {m.subject}{m.change && <small> {m.change}</small>}
      </p>
      <dl className={styles.mistakeRows}>
        <div>
          <dt>Right</dt>
          <dd>{blockAnswer && <b lang="ko">{m.answer}</b>}<Letters items={right} /></dd>
        </div>
        <div>
          <dt>Model</dt>
          <dd>
            {m.noAnswer ? <em>no answer: ran out of room while thinking</em> : (
              <>{blockAnswer && <b lang="ko">{m.got}</b>}<Letters items={got} against={right} /></>
            )}
          </dd>
        </div>
      </dl>
    </li>
  );
}

/** Takes one of each question type in turn, so the first cards show every kind of slip. */
function interleave(list: Mistake[]): Mistake[] {
  const groups = new Map<string, Mistake[]>();
  for (const m of list) groups.set(m.task, [...(groups.get(m.task) ?? []), m]);
  const out: Mistake[] = [];
  for (let i = 0; out.length < list.length; i++) {
    for (const g of groups.values()) if (g[i]) out.push(g[i]);
  }
  return out;
}

/** Every wrong or missing answer, filterable by question type. */
export function AiMistakes({ mistakes }: { mistakes: Mistake[] }) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [open, setOpen] = useState(false);
  const matches = (m: Mistake, key: FilterKey) =>
    key === "none" ? m.noAnswer : !m.noAnswer && (key === "all" || m.task === key);
  const filtered = mistakes.filter((m) => matches(m, filter));
  const picked = filter === "all" ? interleave(filtered) : filtered;
  const shown = open ? picked : picked.slice(0, FIRST);
  const count = (key: FilterKey) => mistakes.filter((m) => matches(m, key)).length;

  return (
    <div>
      <div className={styles.filters} role="group" aria-label="Show mistakes for">
        {filters.map(({ key, label }) => (
          <button type="button" key={key} aria-pressed={filter === key} onClick={() => { setFilter(key); setOpen(false); }}>
            {label} <span>{count(key)}</span>
          </button>
        ))}
      </div>
      <ul className={styles.mistakes} aria-live="polite">
        {shown.map((m) => <Card key={m.id} m={m} />)}
      </ul>
      {picked.length > shown.length && (
        <button type="button" className={styles.more} onClick={() => setOpen(true)}>
          Show all {picked.length}
        </button>
      )}
    </div>
  );
}

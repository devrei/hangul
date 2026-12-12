// Reads the recorded runs in bench/runs/ when the site is built, for the AI results page.
// Nothing here is typed in by hand: every figure on the page is counted from these files.

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Difference } from "../hangul/compare.ts";
import type { Verdict } from "./grade.ts";
import type { LetterQuestion, LetterTask } from "./letters.ts";
import type { SpellingItem } from "./spelling.ts";
import { blockLetters, options } from "./distractors.ts";
import type { QuizQuestion } from "./quiz.ts";

const BENCH = join(process.cwd(), "bench");

export interface RunRecord {
  id: string;
  model: string;
  date: string;
  task: string;
  pool: string;
  subject: string;
  answer: string;
  verdict: Verdict;
  got: string;
  differences?: Difference[];
  cut_off: "length" | "time" | null;
}

export interface Run {
  file: string;
  track: "letters" | "spelling";
  model: string;
  /** The day the run was made, YYYY-MM-DD. */
  day: string;
  records: RunRecord[];
}

export interface Tally {
  right: number;
  wrong: number;
  unread: number;
  total: number;
}

export function tally(records: RunRecord[]): Tally {
  const count = (v: Verdict) => records.filter((r) => r.verdict === v).length;
  return { right: count("correct"), wrong: count("wrong"), unread: count("unparsed"), total: records.length };
}

/** Percent right, rounded. */
export function score(t: Tally): number {
  return t.total === 0 ? 0 : Math.round((100 * t.right) / t.total);
}

function readJsonl(path: string): RunRecord[] {
  return readFileSync(path, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line));
}

/** Every recorded run, newest first within each track. File names: <track>_<model>_<day>.jsonl. */
export function runs(): Run[] {
  const dir = join(BENCH, "runs");
  return readdirSync(dir)
    .filter((f) => f.endsWith(".jsonl"))
    .map((file) => {
      const records = readJsonl(join(dir, file));
      const track = file.split("_")[0] as Run["track"];
      return { file, track, model: records[0]?.model ?? "", day: (records[0]?.date ?? "").slice(0, 10), records };
    })
    .sort((a, b) => b.day.localeCompare(a.day));
}

/** What a letter question asked, in a few words: for swap, which letter changes to what. */
export interface LetterAsk {
  id: string;
  task: LetterTask;
  /** For swap: "vowel → ㅔ". Empty for the other tasks, whose subject says it all. */
  change: string;
  /** For swap: the place that changes ("first consonant", "vowel", "final consonant") and the new letter. */
  slot: string;
  letter: string;
}

export function letterAsks(): Map<string, LetterAsk> {
  const { questions } = JSON.parse(readFileSync(join(BENCH, "questions", "letters.json"), "utf8")) as { questions: LetterQuestion[] };
  return new Map(questions.map((q) => {
    const m = /replace its (.+?) with (\S+)\./.exec(q.prompt);
    const slot = m?.[1].replace(" (받침)", "") ?? "";
    return [q.id, { id: q.id, task: q.task, change: m ? `${slot} → ${m[2]}` : "", slot, letter: m?.[2] ?? "" }];
  }));
}

export function spellingItems(): SpellingItem[] {
  return (JSON.parse(readFileSync(join(BENCH, "spelling-items.json"), "utf8")) as { items: SpellingItem[] }).items;
}

const quizAsk: Record<LetterTask, (a: LetterAsk) => string> = {
  split: () => "Which letters make up this block?",
  spell: () => "Which letters spell this word, in order?",
  build: () => "Which block do these letters make?",
  final: () => "What is this block’s final letter (받침)?",
  swap: (a) => `Change its ${a.slot} to ${a.letter}. Which block do you get?`,
};

const quizLabel: Record<LetterTask, string> = {
  split: "Split a block", spell: "Spell a word", build: "Build a block", final: "Final letter", swap: "Swap a letter",
};

/** Every recorded question, as a quiz question with options and the model's answer. */
export function quizQuestions(): QuizQuestion[] {
  const all = runs();
  const letters = all.find((r) => r.track === "letters");
  const spelling = all.find((r) => r.track === "spelling");
  const asks = letterAsks();
  const out: QuizQuestion[] = [];

  for (const r of letters?.records ?? []) {
    const ask = asks.get(r.id);
    if (!ask) continue;
    const kind = ask.task === "build" || ask.task === "swap" ? "block" : ask.task === "final" ? "final" : "letters";
    const modelGot = r.verdict === "wrong" ? r.got : undefined;
    out.push({
      id: r.id,
      round: "letters",
      label: quizLabel[ask.task],
      pool: r.pool === "common" ? "everyday" : "rare",
      ask: quizAsk[ask.task](ask),
      subject: r.subject,
      options: options(r.id, kind, r.answer, modelGot).map((value) =>
        kind === "block" ? { value, sub: blockLetters(value) } : { value }),
      answer: r.answer,
      model: { verdict: r.verdict, got: r.got },
    });
  }

  // Spelling: the English-instruction run, since the page is written for English readers.
  const items = new Map(spellingItems().map((i) => [i.id, i]));
  for (const r of spelling?.records.filter((x) => x.pool === "en") ?? []) {
    const item = items.get(r.id.replace(/^spelling-en-/, ""));
    if (!item) continue;
    out.push({
      id: r.id,
      round: "spelling",
      label: "Spelling",
      ask: "Which spelling is right for the blank?",
      subject: item.sentence,
      options: item.choices.map((value) => ({ value })),
      answer: item.answer,
      model: { verdict: r.verdict, got: r.got },
    });
  }
  return out;
}

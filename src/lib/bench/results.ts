// Reads the recorded runs in bench/runs/ when the site is built, for the AI results page.
// Nothing here is typed in by hand: every figure on the page is counted from these files.

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Difference } from "../hangul/compare.ts";
import type { Verdict } from "./grade.ts";
import type { LetterQuestion, LetterTask } from "./letters.ts";
import type { SpellingItem } from "./spelling.ts";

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
}

export function letterAsks(): Map<string, LetterAsk> {
  const { questions } = JSON.parse(readFileSync(join(BENCH, "questions", "letters.json"), "utf8")) as { questions: LetterQuestion[] };
  return new Map(questions.map((q) => {
    const m = /replace its (.+?) with (\S+)\./.exec(q.prompt);
    const slot = m?.[1].replace(" (받침)", "") ?? "";
    return [q.id, { id: q.id, task: q.task, change: m ? `${slot} → ${m[2]}` : "" }];
  }));
}

export function spellingItems(): SpellingItem[] {
  return (JSON.parse(readFileSync(join(BENCH, "spelling-items.json"), "utf8")) as { items: SpellingItem[] }).items;
}

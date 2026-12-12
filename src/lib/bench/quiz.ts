// The shape of a "Beat the AI" question, shared by the build step that makes them
// (results.ts) and the quiz in the browser (ai-quiz.tsx). Types only: no file access here.

import type { Verdict } from "./grade.ts";

export type Round = "letters" | "spelling";

export interface QuizOption {
  value: string;
  /** For a block option, its letters, so a visitor can compare shapes. */
  sub?: string;
}

export interface QuizQuestion {
  id: string;
  round: Round;
  /** "Split a block", "Spelling"… */
  label: string;
  /** "everyday" or "rare" for letter questions. */
  pool?: "everyday" | "rare";
  /** The question, in English. */
  ask: string;
  /** What it is about, shown large: a block, a word, letters, or a sentence with a blank. */
  subject: string;
  options: QuizOption[];
  answer: string;
  /** What the model answered to this same question, in the recorded run. */
  model: { verdict: Verdict; got: string };
}

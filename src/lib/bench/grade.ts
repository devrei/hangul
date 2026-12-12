// Grades a model's reply to a letter question, exactly: no model judges another.
//
// The reply's last "ANSWER:" line is read; a short reply without one is read whole. Then:
//   letters (split, spell)  the Hangul letters in the line, in order, must match the answer.
//                           Two-part letters may be written either way: ㄺ or ㄹ ㄱ.
//   block (build, swap)     the first syllable block in the line must be the answer.
//   final                   as letters; for "none", a line with no letter that says none/없음.
//   choose (spelling)       the line must be one of the choices; failing that, exactly one
//                           choice must appear in it (a reply that copies the whole sentence).
// A reply with no answer to read is "unparsed", kept apart from "wrong".

import type { Difference } from "../hangul/compare.ts"
import { compareBlocks } from "../hangul/compare.ts"
import { flatten, isBlock, lettersIn } from "../hangul/jamo.ts"
import type { LetterQuestion } from "./letters.ts"
import type { SpellingQuestion } from "./spelling.ts"

export type Question = LetterQuestion | SpellingQuestion

export type Verdict = "correct" | "wrong" | "unparsed"

export interface Grade {
  verdict: Verdict
  /** The answer as read from the reply: letters separated by spaces, a block, or "none". */
  got: string
  /** For a wrong block: which letters differ (expected 딸, got 달 → initial ㄸ vs ㄷ). */
  differences?: Difference[]
}

/** The answer part of a reply: the last "ANSWER:" line, or the whole reply if it is short. */
export function answerLine(reply: string): string | null {
  const lines = reply.trim().split(/\r?\n/)
  for (let i = lines.length - 1; i >= 0; i--) {
    const m = /^\s*[*_`]*\s*answer\s*[*_`]*\s*[:：]\s*(.*)$/i.exec(lines[i])
    if (m) return m[1].replace(/[*_`]/g, "").trim()
  }
  const whole = reply.trim()
  return whole.length > 0 && whole.length <= 40 && !whole.includes("\n") ? whole : null
}

export function grade(q: Question, reply: string): Grade {
  const line = answerLine(reply)
  if (line === null || line === "") return { verdict: "unparsed", got: "" }
  if (q.track === "spelling") return gradeChoice(q, line)
  switch (q.task) {
    case "split":
    case "spell":
      return gradeLetters(q.answer, line)
    case "final":
      return q.answer === "none" ? gradeNone(line) : gradeLetters(q.answer, line)
    case "build":
    case "swap":
      return gradeBlock(q.answer, line)
  }
}

function gradeLetters(answer: string, line: string): Grade {
  const got = lettersIn(line)
  if (got.length === 0) return { verdict: "unparsed", got: "" }
  const same = flatten(got).join(" ") === flatten(answer.split(" ")).join(" ")
  return { verdict: same ? "correct" : "wrong", got: got.join(" ") }
}

function gradeNone(line: string): Grade {
  const letters = lettersIn(line)
  if (letters.length > 0) return { verdict: "wrong", got: letters.join(" ") }
  const none = /\b(none|no final|nothing)\b|없음|없다|없어요|^[-–—∅]$/i.test(line)
  return none ? { verdict: "correct", got: "none" } : { verdict: "unparsed", got: "" }
}

function gradeBlock(answer: string, line: string): Grade {
  const got = [...line].find(isBlock)
  if (!got) return { verdict: "unparsed", got: "" }
  if (got === answer) return { verdict: "correct", got }
  return { verdict: "wrong", got, differences: compareBlocks(answer, got) ?? undefined }
}

/** Quotes, brackets and end punctuation a model may put round its choice. */
const WRAPPING = /^[\s"'“”‘’「」『』()[\]<>]+|[\s"'“”‘’「」『』()[\]<>.,!?。]+$/g

function gradeChoice(q: SpellingQuestion, line: string): Grade {
  const bare = line.replace(WRAPPING, "").replace(/\s+/g, " ")
  let got = q.choices.find((c) => c === bare)
  if (!got) {
    const inLine = q.choices.filter((c) => bare.includes(c))
    if (inLine.length === 1) got = inLine[0]
  }
  if (!got) return { verdict: "unparsed", got: "" }
  return { verdict: got === q.answer ? "correct" : "wrong", got }
}

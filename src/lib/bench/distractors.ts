// Wrong options for the "Beat the AI" quiz. A visitor can't be asked to type Hangul letters,
// so each letter question becomes a choice of four: the right answer and three near misses.
//
// A near miss changes one letter the way people and models actually slip: a doubled
// consonant loses its double (ㅃ → ㅂ), a breathy one its breath (ㅊ → ㅈ), a compound
// vowel loses a part (ㅘ → ㅗ), a two-letter final loses a half (ㄺ → ㄹ), similar vowels
// swap (ㅓ ↔ ㅔ). When the model answered wrongly, its own answer is one of the options.

import { build, FINALS, INITIALS, lettersOf, split, VOWELS } from "../hangul/jamo.ts"
import { seeded } from "./random.ts"

const PAIRS: [string, string][] = [
  // doubled and plain
  ["ㄱ", "ㄲ"], ["ㄷ", "ㄸ"], ["ㅂ", "ㅃ"], ["ㅅ", "ㅆ"], ["ㅈ", "ㅉ"],
  // breathy and plain
  ["ㄱ", "ㅋ"], ["ㄷ", "ㅌ"], ["ㅂ", "ㅍ"], ["ㅈ", "ㅊ"],
  // other look-alikes
  ["ㅇ", "ㅎ"], ["ㅁ", "ㅂ"], ["ㄴ", "ㄹ"],
  // similar vowels
  ["ㅓ", "ㅔ"], ["ㅐ", "ㅔ"], ["ㅗ", "ㅜ"], ["ㅏ", "ㅓ"], ["ㅑ", "ㅕ"], ["ㅛ", "ㅠ"], ["ㅡ", "ㅜ"], ["ㅒ", "ㅖ"],
  // compound vowels and their parts
  ["ㅘ", "ㅗ"], ["ㅘ", "ㅏ"], ["ㅙ", "ㅗ"], ["ㅙ", "ㅐ"], ["ㅙ", "ㅚ"], ["ㅚ", "ㅗ"], ["ㅝ", "ㅜ"], ["ㅝ", "ㅓ"],
  ["ㅞ", "ㅜ"], ["ㅞ", "ㅔ"], ["ㅞ", "ㅟ"], ["ㅟ", "ㅜ"], ["ㅢ", "ㅡ"], ["ㅢ", "ㅣ"], ["ㅒ", "ㅐ"], ["ㅖ", "ㅔ"],
  // two-letter finals and their halves
  ["ㄳ", "ㄱ"], ["ㄳ", "ㅅ"], ["ㄵ", "ㄴ"], ["ㄵ", "ㅈ"], ["ㄶ", "ㄴ"], ["ㄶ", "ㅎ"], ["ㄺ", "ㄹ"], ["ㄺ", "ㄱ"],
  ["ㄻ", "ㄹ"], ["ㄻ", "ㅁ"], ["ㄼ", "ㄹ"], ["ㄼ", "ㅂ"], ["ㄽ", "ㄹ"], ["ㄽ", "ㅅ"], ["ㄾ", "ㄹ"], ["ㄾ", "ㅌ"],
  ["ㄿ", "ㄹ"], ["ㄿ", "ㅍ"], ["ㅀ", "ㄹ"], ["ㅀ", "ㅎ"], ["ㅄ", "ㅂ"], ["ㅄ", "ㅅ"],
]

const NEAR = new Map<string, string[]>()
for (const [a, b] of PAIRS) {
  NEAR.set(a, [...(NEAR.get(a) ?? []), b])
  NEAR.set(b, [...(NEAR.get(b) ?? []), a])
}

/** The letters one slip away from this one. */
export function near(letter: string): string[] {
  return NEAR.get(letter) ?? []
}

/** Every block one slip away: one letter changed to a near one, or the final dropped. */
function blockSlips(block: string): string[] {
  const b = split(block)
  if (!b) return []
  const out: string[] = []
  const add = (x: string | null) => { if (x && x !== block) out.push(x) }
  for (const l of near(b.initial)) if ((INITIALS as readonly string[]).includes(l)) add(build({ ...b, initial: l }))
  for (const l of near(b.vowel)) if ((VOWELS as readonly string[]).includes(l)) add(build({ ...b, vowel: l }))
  for (const l of near(b.final)) if ((FINALS as readonly string[]).includes(l)) add(build({ ...b, final: l }))
  if (b.final) add(build({ ...b, final: "" }))
  return out
}

/** Every letter list one slip away: one letter changed to a near one, or one letter left out
 * (never the first: no one drops the letter a block starts with). */
function listSlips(letters: string[]): string[] {
  const out: string[] = []
  letters.forEach((l, i) => {
    for (const n of near(l)) out.push(letters.with(i, n).join(" "))
    if (i > 0 && letters.length > 2) out.push(letters.toSpliced(i, 1).join(" "))
  })
  return out
}

/** A small, stable number from a question id, so each question always gets the same options. */
function seedOf(id: string): number {
  let h = 2166136261
  for (const c of id) h = Math.imul(h ^ c.codePointAt(0)!, 16777619)
  return h >>> 0
}

export type AnswerKind = "letters" | "block" | "final"

/**
 * Four options, the right answer among them, shuffled the same way every time for one id.
 * `modelGot` is the model's wrong answer, if it gave one: it is kept as an option.
 */
export function options(id: string, kind: AnswerKind, answer: string, modelGot?: string): string[] {
  const rnd = seeded(seedOf(id))
  let pool: string[]
  if (kind === "block") pool = blockSlips(answer)
  else if (kind === "final") pool = answer === "none" ? ["ㄱ", "ㄴ", "ㄹ", "ㅁ", "ㅇ"] : [...near(answer), "none"]
  else pool = listSlips(answer.split(" "))

  const wrong: string[] = []
  const take = (x: string | undefined) => { if (x && x !== answer && !wrong.includes(x) && wrong.length < 3) wrong.push(x) }
  take(modelGot)
  const shuffled = [...new Set(pool)]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = rnd.int(i + 1)
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  for (const x of shuffled) take(x)
  // Rarely too few near misses (a plain letter with few look-alikes): fill with any letters.
  const spare = kind === "block"
    ? [answer].flatMap((a) => { const b = split(a)!; return INITIALS.map((i) => build({ ...b, initial: i })!) })
    : kind === "final" ? FINALS.slice(1) : INITIALS.map((i) => [i, ...answer.split(" ").slice(1)].join(" "))
  for (const x of spare) take(x)

  const all = [answer, ...wrong]
  for (let i = all.length - 1; i > 0; i--) {
    const j = rnd.int(i + 1)
    ;[all[i], all[j]] = [all[j], all[i]]
  }
  return all
}

/** The letters a block option shows under it, so a visitor can compare shapes. */
export function blockLetters(block: string): string {
  const b = split(block)
  return b ? lettersOf(b).join(" ") : ""
}

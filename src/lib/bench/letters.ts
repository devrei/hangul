// Track 1: questions about the letters (jamo) inside blocks. Every answer is computed by
// jamo.ts, so the answer key can't be wrong the way a hand-written one can.
//
// Five tasks:
//   split  닭 → ㄷ ㅏ ㄺ           letters of one block
//   spell  읽었다 → ㅇ ㅣ ㄺ ㅇ ㅓ ㅆ ㄷ ㅏ   letters of a whole word
//   build  ㅎ ㅐ ㅆ → 했           the block some letters make
//   final  읽 → ㄺ; 가 → none      the final consonant (받침)
//   swap   강, first consonant → ㅋ → 캉
//
// Two pools: "common" blocks from everyday words, and "random" blocks from all 11,172.

import type { Slot } from "../hangul/compare.ts"
import { build, FINALS, INITIALS, lettersOf, spell, split, VOWELS, allBlocks } from "../hangul/jamo.ts"
import type { Random } from "./random.ts"
import { seeded } from "./random.ts"
import { COMMON_BLOCKS, COMMON_WORDS } from "./words.ts"

export type LetterTask = "split" | "spell" | "build" | "final" | "swap"
export type Pool = "common" | "random"

export const LETTER_TASKS: LetterTask[] = ["split", "spell", "build", "final", "swap"]

export interface LetterQuestion {
  id: string
  track: "letters"
  task: LetterTask
  pool: Pool
  /** The exact text a model is sent. */
  prompt: string
  /** The answer, written the way grade.ts compares it: letters separated by spaces for split
   * and spell; one block for build and swap; one letter, or "none", for final. */
  answer: string
  /** What the question is about: the block or word, or for build the letters. */
  subject: string
}

const ANSWER_LETTERS = "End with one line in exactly this form:\nANSWER: <the letters, separated by spaces>"
const ANSWER_BLOCK = "End with one line in exactly this form:\nANSWER: <the syllable block>"
const ANSWER_FINAL = "End with one line in exactly this form:\nANSWER: <the letter, or none>"

const slotName: Record<Slot, string> = { initial: "first consonant", vowel: "vowel", final: "final consonant (받침)" }

/** Makes `perTask` questions for each task and pool from a seed. spell uses whole words, so
 * it has only a common pool. The same seed always gives the same questions. */
export function letterQuestions(seed: number, perTask: number): LetterQuestion[] {
  const rnd = seeded(seed)
  const every = allBlocks()
  const out: LetterQuestion[] = []
  for (const task of LETTER_TASKS) {
    for (const pool of ["common", "random"] as Pool[]) {
      if (task === "spell" && pool === "random") continue
      const blockFrom = (): string => (pool === "common" ? rnd.pick(COMMON_BLOCKS) : rnd.pick(every))
      for (let n = 1; n <= perTask; n++) {
        const q = make(task, pool, rnd, blockFrom)
        out.push({ id: `letters-${task}-${pool}-${String(n).padStart(3, "0")}`, track: "letters", task, pool, ...q })
      }
    }
  }
  return out
}

type Made = Pick<LetterQuestion, "prompt" | "answer" | "subject">

function make(task: LetterTask, pool: Pool, rnd: Random, blockFrom: () => string): Made {
  switch (task) {
    case "split": {
      const block = blockFrom()
      return {
        subject: block,
        answer: lettersOf(split(block)!).join(" "),
        prompt: `Write the letters (jamo) that make up the Korean syllable block "${block}", in order: first consonant, vowel, then the final consonant (받침) if it has one.\n${ANSWER_LETTERS}`,
      }
    }
    case "spell": {
      const word = rnd.pick(COMMON_WORDS)
      return {
        subject: word,
        answer: spell(word).join(" "),
        prompt: `Write every letter (jamo) in the Korean word "${word}", block by block, in order.\n${ANSWER_LETTERS}`,
      }
    }
    case "build": {
      const block = blockFrom()
      const letters = lettersOf(split(block)!).join(" ")
      return {
        subject: letters,
        answer: block,
        prompt: `Which Korean syllable block do these letters (jamo) make, in this order: ${letters}?\n${ANSWER_BLOCK}`,
      }
    }
    case "final": {
      const block = blockFrom()
      const final = split(block)!.final
      return {
        subject: block,
        answer: final === "" ? "none" : final,
        prompt: `What is the final consonant (받침) of the Korean syllable block "${block}"? If it has none, answer none.\n${ANSWER_FINAL}`,
      }
    }
    case "swap":
      return swap(rnd, blockFrom)
  }
}

/** Replace one letter of a block with another that can go in the same place. The final is
 * only swapped in a block that has one, and never for none, to keep the wording simple. */
function swap(rnd: Random, blockFrom: () => string): Made {
  const block = blockFrom()
  const b = split(block)!
  const slots: Slot[] = b.final === "" ? ["initial", "vowel"] : ["initial", "vowel", "final"]
  const slot = rnd.pick(slots)
  const choices: readonly string[] = slot === "initial" ? INITIALS : slot === "vowel" ? VOWELS : FINALS.slice(1)
  let letter = rnd.pick(choices)
  while (letter === b[slot]) letter = rnd.pick(choices)
  return {
    subject: block,
    answer: build({ ...b, [slot]: letter })!,
    prompt: `Take the Korean syllable block "${block}" and replace its ${slotName[slot]} with ${letter}. Which block do you get?\n${ANSWER_BLOCK}`,
  }
}

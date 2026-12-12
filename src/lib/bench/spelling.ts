// Track 2: everyday spelling (맞춤법). Hand-picked items, each with the National Institute of
// Korean Language page that states its answer (bench/spelling-items.json). A model picks one
// spelling for the blank in a sentence; grading is by exact choice.
//
// Every item is asked twice, with English instructions and with Korean ones, to see whether
// the language of the instructions matters. The order of the choices is shuffled from a seed.

import { seeded } from "./random.ts"

export interface SpellingItem {
  id: string
  /** A sentence with the blank written as ___. */
  sentence: string
  choices: string[]
  answer: string
  /** The form the source rules on, when it is not the answer itself: -ㄹ게 for 할게. */
  rule?: string
  /** "source" if the sentence is the institute's own example, "written" if made for the item. */
  from: "source" | "written"
  source: { url: string; says: string }
}

/** The language of the instructions. The sentence is Korean either way. */
export type Instructions = "en" | "ko"

export interface SpellingQuestion {
  id: string
  track: "spelling"
  task: "choose"
  pool: Instructions
  prompt: string
  /** The right choice, exactly as written in `choices`. */
  answer: string
  /** The choices in the order the model saw them. */
  choices: string[]
  /** The sentence with its blank. */
  subject: string
}

function promptFor(item: SpellingItem, choices: string[], lang: Instructions): string {
  const list = choices.join(" / ")
  return lang === "en"
    ? `Which spelling is correct standard Korean for the blank (___) in this sentence?\n\n${item.sentence}\n\nChoices: ${list}\n\nEnd with one line in exactly this form:\nANSWER: <your choice, copied exactly>`
    : `다음 문장의 빈칸(___)에 들어갈 말로 한글 맞춤법에 맞는 것을 고르세요.\n\n${item.sentence}\n\n보기: ${list}\n\n마지막 줄은 정확히 이 형식으로 쓰세요.\nANSWER: <고른 보기를 그대로>`
}

/** One question per item and instruction language. The same seed gives the same order. */
export function spellingQuestions(items: SpellingItem[], seed: number): SpellingQuestion[] {
  const rnd = seeded(seed)
  const out: SpellingQuestion[] = []
  for (const lang of ["en", "ko"] as Instructions[]) {
    for (const item of items) {
      const choices = [...item.choices]
      for (let i = choices.length - 1; i > 0; i--) {
        const j = rnd.int(i + 1)
        ;[choices[i], choices[j]] = [choices[j], choices[i]]
      }
      out.push({
        id: `spelling-${lang}-${item.id}`,
        track: "spelling",
        task: "choose",
        pool: lang,
        prompt: promptFor(item, choices, lang),
        answer: item.answer,
        choices,
        subject: item.sentence,
      })
    }
  }
  return out
}

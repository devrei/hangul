// Writes the question sets to bench/questions/. The seeds are recorded in each file, so anyone
// can make the same sets again:
//
//     npm run bench:questions
//
//   letters.json   track 1, generated from Unicode syllable arithmetic
//   spelling.json  track 2, from the sourced items in bench/spelling-items.json

import { readFileSync, writeFileSync } from "node:fs"
import { letterQuestions } from "../src/lib/bench/letters.ts"
import type { SpellingItem } from "../src/lib/bench/spelling.ts"
import { spellingQuestions } from "../src/lib/bench/spelling.ts"

function write(name: string, set: { track: string; questions: unknown[]; [key: string]: unknown }): void {
  writeFileSync(new URL(`./questions/${name}`, import.meta.url), JSON.stringify(set, null, 2) + "\n")
  console.log(`wrote ${set.questions.length} questions to bench/questions/${name}`)
}

{
  const seed = 20261211
  const perTask = 20
  write("letters.json", { track: "letters", seed, perTask, questions: letterQuestions(seed, perTask) })
}

{
  const seed = 20261212
  const { items } = JSON.parse(readFileSync(new URL("./spelling-items.json", import.meta.url), "utf8")) as { items: SpellingItem[] }
  write("spelling.json", { track: "spelling", seed, questions: spellingQuestions(items, seed) })
}

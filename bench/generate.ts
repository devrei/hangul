// Writes the letter questions (track 1) to bench/questions/letters.json. The seed and count
// are recorded in the file, so anyone can make the same set again:
//
//     npm run bench:questions

import { writeFileSync } from "node:fs"
import { letterQuestions } from "../src/lib/bench/letters.ts"

const seed = 20261211
const perTask = 20
const questions = letterQuestions(seed, perTask)

const file = new URL("./questions/letters.json", import.meta.url)
writeFileSync(file, JSON.stringify({ track: "letters", seed, perTask, questions }, null, 2) + "\n")
console.log(`wrote ${questions.length} questions to bench/questions/letters.json`)

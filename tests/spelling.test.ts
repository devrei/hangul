import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import { grade } from "../src/lib/bench/grade.ts"
import type { SpellingItem, SpellingQuestion } from "../src/lib/bench/spelling.ts"
import { spellingQuestions } from "../src/lib/bench/spelling.ts"

const { items } = JSON.parse(readFileSync(new URL("../bench/spelling-items.json", import.meta.url), "utf8")) as { items: SpellingItem[] }

test("every item has one blank, its answer among the choices, and a source that says it", () => {
  assert.equal(new Set(items.map((i) => i.id)).size, items.length)
  for (const i of items) {
    assert.equal(i.sentence.split("___").length, 2, i.id)
    assert.ok(i.choices.includes(i.answer), i.id)
    assert.equal(new Set(i.choices).size, i.choices.length, i.id)
    assert.match(i.source.url, /^https:\/\/(www\.)?korean\.go\.kr\//, i.id)
    assert.ok(i.source.says.includes(i.rule ?? i.answer.slice(0, 2)), `${i.id}: the quote should name the answer`)
  }
})

test("each item is asked in both instruction languages, the same way for the same seed", () => {
  const qs = spellingQuestions(items, 5)
  assert.equal(qs.length, items.length * 2)
  assert.deepEqual(qs, spellingQuestions(items, 5))
  for (const q of qs) assert.deepEqual([...q.choices].sort(), [...items.find((i) => q.id.endsWith(`-${i.id}`))!.choices].sort())
})

test("the right choice is not always in the same place", () => {
  const places = new Set(spellingQuestions(items, 20261212).map((q) => q.choices.indexOf(q.answer)))
  assert.ok(places.size > 1)
})

const q: SpellingQuestion = {
  id: "t", track: "spelling", task: "choose", pool: "en", prompt: "",
  answer: "며칠", choices: ["몇 일", "몇일", "며칠"], subject: "___ 동안 여행을 다녀왔어요.",
}

test("a choice is read from the answer line, quoted or not", () => {
  assert.equal(grade(q, "Because…\nANSWER: 며칠").verdict, "correct")
  assert.equal(grade(q, "ANSWER: “며칠”.").verdict, "correct")
  assert.equal(grade(q, "**ANSWER:** 몇일").verdict, "wrong")
  assert.equal(grade(q, "ANSWER: 몇일").got, "몇일")
  assert.equal(grade(q, "ANSWER: 몇  일").got, "몇 일")
})

test("a copied-out sentence counts when exactly one choice is in it", () => {
  assert.equal(grade(q, "ANSWER: 며칠 동안 여행을 다녀왔어요.").verdict, "correct")
  assert.equal(grade(q, "ANSWER: 며칠 or 몇일").verdict, "unparsed")
  assert.equal(grade(q, "ANSWER: I am not sure").verdict, "unparsed")
})

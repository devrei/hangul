import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import { near, options } from "../src/lib/bench/distractors.ts"
import type { LetterQuestion } from "../src/lib/bench/letters.ts"
import { isBlock } from "../src/lib/hangul/jamo.ts"

const { questions } = JSON.parse(readFileSync(new URL("../bench/questions/letters.json", import.meta.url), "utf8")) as { questions: LetterQuestion[] }
const kindOf = (q: LetterQuestion) => q.task === "build" || q.task === "swap" ? "block" : q.task === "final" ? "final" : "letters"

test("look-alikes go both ways", () => {
  assert.ok(near("ㅃ").includes("ㅂ") && near("ㅂ").includes("ㅃ"))
  assert.ok(near("ㄺ").includes("ㄹ"))
  assert.ok(near("ㅝ").includes("ㅜ"))
})

test("every letter question gets four different options, the answer among them", () => {
  for (const q of questions) {
    const opts = options(q.id, kindOf(q), q.answer)
    assert.equal(opts.length, 4, q.id)
    assert.equal(new Set(opts).size, 4, q.id)
    assert.ok(opts.includes(q.answer), q.id)
    if (kindOf(q) === "block") for (const o of opts) assert.ok(isBlock(o), `${q.id}: ${o}`)
  }
})

test("the same question always gets the same options, in the same order", () => {
  const q = questions[0]
  assert.deepEqual(options(q.id, kindOf(q), q.answer), options(q.id, kindOf(q), q.answer))
})

test("the model's wrong answer is kept as an option", () => {
  assert.ok(options("x", "letters", "ㅃ ㅏ ㄹ", "ㅂ ㅏ ㄹ").includes("ㅂ ㅏ ㄹ"))
  assert.ok(options("y", "block", "낚", "낙").includes("낙"))
  assert.ok(options("z", "final", "ㅆ", "ㅅ").includes("ㅅ"))
})

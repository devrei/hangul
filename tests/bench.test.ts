import assert from "node:assert/strict"
import { test } from "node:test"
import { build, lettersIn, spell, split } from "../src/lib/hangul/jamo.ts"
import { answerLine, grade } from "../src/lib/bench/grade.ts"
import type { LetterQuestion, LetterTask } from "../src/lib/bench/letters.ts"
import { letterQuestions } from "../src/lib/bench/letters.ts"

const q = (task: LetterTask, answer: string): LetterQuestion =>
  ({ id: "t", track: "letters", task, pool: "common", prompt: "", answer, subject: "" })

test("the same seed gives the same questions", () => {
  assert.deepEqual(letterQuestions(7, 5), letterQuestions(7, 5))
  assert.notDeepEqual(letterQuestions(7, 5), letterQuestions(8, 5))
})

test("questions come in every task and pool, with unique ids", () => {
  const qs = letterQuestions(1, 10)
  assert.equal(qs.length, 90) // 5 tasks × 2 pools × 10, less spell's random pool
  assert.equal(new Set(qs.map((x) => x.id)).size, qs.length)
})

test("every generated answer is right, checked a second way", () => {
  for (const x of letterQuestions(42, 50)) {
    switch (x.task) {
      case "split":
      case "spell":
        assert.equal(x.answer, spell(x.subject).join(" "), x.id)
        break
      case "build": {
        const [initial, vowel, final = ""] = lettersIn(x.subject)
        assert.equal(build({ initial, vowel, final }), x.answer, x.id)
        break
      }
      case "final": {
        const final = split(x.subject)!.final
        assert.equal(x.answer, final === "" ? "none" : final, x.id)
        break
      }
      case "swap":
        // One letter differs between the subject and the answer.
        assert.equal(Object.entries(split(x.subject)!).filter(([k, v]) => split(x.answer)![k as "initial"] !== v).length, 1, x.id)
        break
    }
    assert.ok(x.prompt.includes("ANSWER:"), x.id)
  }
})

test("answerLine reads the last ANSWER line, or a short reply whole", () => {
  assert.equal(answerLine("Let me think.\nANSWER: ㄷ ㅏ ㄺ"), "ㄷ ㅏ ㄺ")
  assert.equal(answerLine("ANSWER: 가\nthen\n**Answer:** 했"), "했")
  assert.equal(answerLine("Answer： 했"), "했")
  assert.equal(answerLine("했"), "했")
  assert.equal(answerLine("A long reply that never gives the answer in the agreed form at all."), null)
})

test("letters may be written with two-part letters either way", () => {
  assert.equal(grade(q("split", "ㄷ ㅏ ㄺ"), "ANSWER: ㄷ ㅏ ㄺ").verdict, "correct")
  assert.equal(grade(q("split", "ㄷ ㅏ ㄺ"), "ANSWER: ㄷ, ㅏ, ㄹ, ㄱ").verdict, "correct")
  assert.equal(grade(q("split", "ㄷ ㅏ ㄺ"), "ANSWER: ㄷ ㅏ ㄱ").verdict, "wrong")
  assert.equal(grade(q("split", "ㄷ ㅏ ㄺ"), "ANSWER: 닭").verdict, "unparsed")
})

test("blocks: the first block in the line, and which letter is wrong", () => {
  assert.equal(grade(q("build", "했"), "ANSWER: 했").verdict, "correct")
  const g = grade(q("swap", "딸"), "ANSWER: 달 (I think)")
  assert.equal(g.verdict, "wrong")
  assert.deepEqual(g.differences, [{ slot: "initial", expected: "ㄸ", got: "ㄷ" }])
  assert.equal(grade(q("build", "했"), "ANSWER: hmm").verdict, "unparsed")
})

test("finals, including none", () => {
  assert.equal(grade(q("final", "ㄺ"), "ANSWER: ㄺ").verdict, "correct")
  assert.equal(grade(q("final", "none"), "ANSWER: none").verdict, "correct")
  assert.equal(grade(q("final", "none"), "ANSWER: 없음").verdict, "correct")
  assert.equal(grade(q("final", "none"), "ANSWER: ㅇ").verdict, "wrong") // ㅇ is the silent initial, not a final
  assert.equal(grade(q("final", "none"), "ANSWER: ?").verdict, "unparsed")
})

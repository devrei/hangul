import assert from "node:assert/strict"
import { test } from "node:test"
import { compareBlocks } from "../src/lib/hangul/compare.ts"
import {
  allBlocks, BLOCK_COUNT, build, flatten, isBlock, letter, lettersIn, lettersOf, spell, split,
} from "../src/lib/hangul/jamo.ts"

test("there are 11,172 modern blocks, from 가 to 힣", () => {
  const blocks = allBlocks()
  assert.equal(BLOCK_COUNT, 11172)
  assert.equal(blocks.length, 11172)
  assert.equal(blocks[0], "가")
  assert.equal(blocks.at(-1), "힣")
})

test("split and build undo each other for every block", () => {
  for (const block of allBlocks()) {
    const b = split(block)
    assert.ok(b, block)
    assert.equal(build(b), block)
  }
})

test("split agrees with Unicode's own decomposition for every block", () => {
  // NFD writes a block as conjoining jamo; letter() maps those to the letters split gives.
  for (const block of allBlocks()) {
    const fromUnicode = [...block.normalize("NFD")].map((ch) => letter(ch))
    assert.deepEqual(fromUnicode, lettersOf(split(block)!), block)
  }
})

test("split examples", () => {
  assert.deepEqual(split("닭"), { initial: "ㄷ", vowel: "ㅏ", final: "ㄺ" })
  assert.deepEqual(split("가"), { initial: "ㄱ", vowel: "ㅏ", final: "" })
  assert.deepEqual(split("했"), { initial: "ㅎ", vowel: "ㅐ", final: "ㅆ" })
  assert.deepEqual(split("뷁"), { initial: "ㅂ", vowel: "ㅞ", final: "ㄺ" })
  assert.equal(split("a"), null)
  assert.equal(split("ㄱ"), null)
  assert.equal(isBlock("한"), true)
  assert.equal(isBlock("한국"), false)
})

test("build refuses letters out of place", () => {
  assert.equal(build({ initial: "ㄳ", vowel: "ㅏ", final: "" }), null) // ㄳ is only a final
  assert.equal(build({ initial: "ㄱ", vowel: "ㄱ", final: "" }), null)
  assert.equal(build({ initial: "ㄸ", vowel: "ㅏ", final: "ㄸ" }), null) // ㄸ is never a final
  assert.equal(build({ initial: "ㅎ", vowel: "ㅐ", final: "ㅆ" }), "했")
})

test("spell gives every letter of a word", () => {
  assert.deepEqual(spell("읽었다"), ["ㅇ", "ㅣ", "ㄺ", "ㅇ", "ㅓ", "ㅆ", "ㄷ", "ㅏ"])
  assert.deepEqual(spell("한국 말!"), ["ㅎ", "ㅏ", "ㄴ", "ㄱ", "ㅜ", "ㄱ", "ㅁ", "ㅏ", "ㄹ"])
})

test("flatten writes two-part letters as their parts", () => {
  assert.deepEqual(flatten(["ㄷ", "ㅏ", "ㄺ"]), ["ㄷ", "ㅏ", "ㄹ", "ㄱ"])
  assert.deepEqual(flatten(["ㄱ", "ㅘ"]), ["ㄱ", "ㅗ", "ㅏ"])
  assert.deepEqual(flatten(["ㄲ", "ㅆ"]), ["ㄲ", "ㅆ"]) // doubled consonants are letters of their own
})

test("lettersIn reads letters however they are typed, and skips blocks", () => {
  assert.deepEqual(lettersIn("ㄷ + ㅏ + ㄺ"), ["ㄷ", "ㅏ", "ㄺ"])
  assert.deepEqual(lettersIn("닭".normalize("NFD")), ["ㄷ", "ㅏ", "ㄺ"])
  assert.deepEqual(lettersIn("ㄷ ㅏ ㄺ (닭)"), ["ㄷ", "ㅏ", "ㄺ"])
})

test("compareBlocks says which letters differ", () => {
  assert.deepEqual(compareBlocks("딸", "달"), [{ slot: "initial", expected: "ㄸ", got: "ㄷ" }])
  assert.deepEqual(compareBlocks("닭", "닥"), [{ slot: "final", expected: "ㄺ", got: "ㄱ" }])
  assert.deepEqual(compareBlocks("한", "한"), [])
  assert.equal(compareBlocks("한", "x"), null)
})

// Hangul syllable blocks and the letters (jamo) inside them.
//
// Unicode lists all 11,172 modern blocks in one run from 가 (U+AC00), ordered as
// 19 initials × 21 vowels × 28 finals (the first "final" is none). So a block's letters
// follow from its code point by arithmetic, and the other way round:
//
//     code point = 0xAC00 + (initial × 21 + vowel) × 28 + final
//
// Letters are written here as Hangul Compatibility Jamo (ㄱ, ㅏ), the ones people type.
// Text can also hold the same letters as conjoining jamo (U+1100…), for example after
// "닭".normalize("NFD"); letter() maps those back.

/** The 19 letters that can start a block, in Unicode order. */
export const INITIALS = [
  "ㄱ", "ㄲ", "ㄴ", "ㄷ", "ㄸ", "ㄹ", "ㅁ", "ㅂ", "ㅃ", "ㅅ",
  "ㅆ", "ㅇ", "ㅈ", "ㅉ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ",
] as const

/** The 21 vowels, in Unicode order. */
export const VOWELS = [
  "ㅏ", "ㅐ", "ㅑ", "ㅒ", "ㅓ", "ㅔ", "ㅕ", "ㅖ", "ㅗ", "ㅘ", "ㅙ",
  "ㅚ", "ㅛ", "ㅜ", "ㅝ", "ㅞ", "ㅟ", "ㅠ", "ㅡ", "ㅢ", "ㅣ",
] as const

/** The 28 finals (받침), in Unicode order; "" is no final. */
export const FINALS = [
  "", "ㄱ", "ㄲ", "ㄳ", "ㄴ", "ㄵ", "ㄶ", "ㄷ", "ㄹ", "ㄺ",
  "ㄻ", "ㄼ", "ㄽ", "ㄾ", "ㄿ", "ㅀ", "ㅁ", "ㅂ", "ㅄ", "ㅅ",
  "ㅆ", "ㅇ", "ㅈ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ",
] as const

const FIRST = 0xac00
const LAST = 0xd7a3
export const BLOCK_COUNT = INITIALS.length * VOWELS.length * FINALS.length // 11,172

/** One block's letters. final is "" when the block has none. */
export interface Block {
  initial: string
  vowel: string
  final: string
}

/** Whether ch is one modern Hangul syllable block. */
export function isBlock(ch: string): boolean {
  const c = ch.codePointAt(0)
  return ch.length === 1 && c !== undefined && c >= FIRST && c <= LAST
}

/** The letters of one block: 닭 → { initial: ㄷ, vowel: ㅏ, final: ㄺ }; null if ch isn't a block. */
export function split(ch: string): Block | null {
  if (!isBlock(ch)) return null
  const n = ch.codePointAt(0)! - FIRST
  return {
    initial: INITIALS[Math.floor(n / (21 * 28))],
    vowel: VOWELS[Math.floor(n / 28) % 21],
    final: FINALS[n % 28],
  }
}

/** The block these letters make: ㅎ ㅐ ㅆ → 했; null if a letter can't go in its place. */
export function build(b: Block): string | null {
  const i = (INITIALS as readonly string[]).indexOf(b.initial)
  const v = (VOWELS as readonly string[]).indexOf(b.vowel)
  const f = (FINALS as readonly string[]).indexOf(b.final)
  if (i < 0 || v < 0 || f < 0) return null
  return String.fromCodePoint(FIRST + (i * 21 + v) * 28 + f)
}

/** A block's letters in writing order, without an empty final: 닭 → [ㄷ, ㅏ, ㄺ]. */
export function lettersOf(b: Block): string[] {
  return b.final === "" ? [b.initial, b.vowel] : [b.initial, b.vowel, b.final]
}

/** Every letter of every block in text, in order; other characters are skipped.
 * 읽다 → [ㅇ, ㅣ, ㄺ, ㄷ, ㅏ]. */
export function spell(text: string): string[] {
  return [...text].flatMap((ch) => {
    const b = split(ch)
    return b ? lettersOf(b) : []
  })
}

// Letters written as two: final clusters (ㄺ = ㄹ + ㄱ) and compound vowels (ㅘ = ㅗ + ㅏ).
// Doubled consonants (ㄲ, ㅆ) are letters of their own and are not split.
const PARTS: Record<string, [string, string]> = {
  "ㄳ": ["ㄱ", "ㅅ"], "ㄵ": ["ㄴ", "ㅈ"], "ㄶ": ["ㄴ", "ㅎ"], "ㄺ": ["ㄹ", "ㄱ"],
  "ㄻ": ["ㄹ", "ㅁ"], "ㄼ": ["ㄹ", "ㅂ"], "ㄽ": ["ㄹ", "ㅅ"], "ㄾ": ["ㄹ", "ㅌ"],
  "ㄿ": ["ㄹ", "ㅍ"], "ㅀ": ["ㄹ", "ㅎ"], "ㅄ": ["ㅂ", "ㅅ"],
  "ㅘ": ["ㅗ", "ㅏ"], "ㅙ": ["ㅗ", "ㅐ"], "ㅚ": ["ㅗ", "ㅣ"], "ㅝ": ["ㅜ", "ㅓ"],
  "ㅞ": ["ㅜ", "ㅔ"], "ㅟ": ["ㅜ", "ㅣ"], "ㅢ": ["ㅡ", "ㅣ"],
}

/** A letter's parts: ㄺ → [ㄹ, ㄱ]; a letter that isn't two → [itself]. */
export function parts(letter: string): string[] {
  return PARTS[letter] ?? [letter]
}

/** Letters with every two-part letter written as its parts: [ㄷ, ㅏ, ㄺ] → [ㄷ, ㅏ, ㄹ, ㄱ].
 * Two spellings of the same block compare equal this way. */
export function flatten(letters: string[]): string[] {
  return letters.flatMap(parts)
}

// Conjoining jamo (U+1100…) → compatibility jamo, so letters typed either way compare equal.
const CONJOINING = new Map<string, string>([
  ...INITIALS.map((l, i) => [String.fromCodePoint(0x1100 + i), l] as [string, string]),
  ...VOWELS.map((l, i) => [String.fromCodePoint(0x1161 + i), l] as [string, string]),
  ...FINALS.slice(1).map((l, i) => [String.fromCodePoint(0x11a8 + i), l] as [string, string]),
])

const COMPATIBILITY = new Set<string>([...INITIALS, ...VOWELS, ...FINALS.slice(1)])

/** ch as a compatibility letter (ㄱ), whether written that way or as a conjoining one;
 * null if ch isn't a Hangul letter. */
export function letter(ch: string): string | null {
  if (COMPATIBILITY.has(ch)) return ch
  return CONJOINING.get(ch) ?? null
}

/** The Hangul letters in text, in order, written as compatibility letters. Blocks are not
 * split; use spell() for that. "ㄷ + ㅏ + ㄺ" → [ㄷ, ㅏ, ㄺ]. */
export function lettersIn(text: string): string[] {
  return [...text].flatMap((ch) => {
    const l = letter(ch)
    return l ? [l] : []
  })
}

/** Every modern block, in Unicode order. */
export function allBlocks(): string[] {
  return Array.from({ length: BLOCK_COUNT }, (_, n) => String.fromCodePoint(FIRST + n))
}

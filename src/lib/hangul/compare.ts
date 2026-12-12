// Compares two blocks letter by letter, to say exactly which letter is wrong:
// expected 딸, got 달 → the initial differs (ㄸ, not ㄷ). Used to show a model's mistakes, and
// later by the pronunciation coach.

import type { Block } from "./jamo.ts"
import { split } from "./jamo.ts"

export type Slot = "initial" | "vowel" | "final"

export interface Difference {
  slot: Slot
  expected: string
  got: string
}

/** The letters that differ between two blocks; [] when they are the same block. null when
 * either isn't a block. */
export function compareBlocks(expected: string, got: string): Difference[] | null {
  const e = split(expected)
  const g = split(got)
  if (!e || !g) return null
  return differences(e, g)
}

export function differences(e: Block, g: Block): Difference[] {
  const slots: Slot[] = ["initial", "vowel", "final"]
  return slots.filter((s) => e[s] !== g[s]).map((slot) => ({ slot, expected: e[slot], got: g[slot] }))
}

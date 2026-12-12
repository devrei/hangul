// Summarises a run file from bench/runs/: how often the model was right for each task and
// pool, then every mistake with the letter that was wrong.
//
//     node bench/report.ts bench/runs/letters_gpt-oss-20b_2026-12-12.jsonl

import { readFileSync } from "node:fs"
import type { Difference } from "../src/lib/hangul/compare.ts"
import type { Verdict } from "../src/lib/bench/grade.ts"

interface Row {
  id: string
  task: string
  pool: string
  subject: string
  answer: string
  verdict: Verdict
  got: string
  differences?: Difference[]
  ms: number
}

const path = process.argv[2]
if (!path) {
  console.error("usage: node bench/report.ts <run file>")
  process.exit(2)
}
const rows: Row[] = readFileSync(path, "utf8").trim().split("\n").map((l) => JSON.parse(l))

const pct = (a: number, b: number): string => (b === 0 ? "  –  " : `${((100 * a) / b).toFixed(0).padStart(3)}%`)

console.log(`${rows.length} questions, ${(rows.reduce((s, r) => s + r.ms, 0) / 60000).toFixed(1)} min\n`)
console.log("task    pool     right  wrong  unread  score")
const groups = new Map<string, Row[]>()
for (const r of rows) groups.set(`${r.task}|${r.pool}`, [...(groups.get(`${r.task}|${r.pool}`) ?? []), r])
const line = (label: string, rs: Row[]): void => {
  const c = (v: Verdict): number => rs.filter((r) => r.verdict === v).length
  console.log(`${label}  ${String(c("correct")).padStart(5)}  ${String(c("wrong")).padStart(5)}  ${String(c("unparsed")).padStart(6)}  ${pct(c("correct"), rs.length)}`)
}
for (const [key, rs] of groups) {
  const [task, pool] = key.split("|")
  line(`${task.padEnd(7)} ${pool.padEnd(7)}`, rs)
}
for (const pool of new Set(rows.map((r) => r.pool))) line(`all     ${pool.padEnd(7)}`, rows.filter((r) => r.pool === pool))
line("all     all    ", rows)

console.log("\nMistakes")
for (const r of rows.filter((r) => r.verdict !== "correct")) {
  const diff = r.differences?.map((d) => `${d.slot} ${d.expected || "none"}→${d.got || "none"}`).join(", ")
  console.log(`  ${r.verdict === "wrong" ? "✗" : "?"} ${r.id.padEnd(28)} ${r.subject}  expected ${r.answer}  got ${r.got || "–"}${diff ? `  (${diff})` : ""}`)
}

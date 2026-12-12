// Asks a local Ollama model every question of a track and records each reply, graded, as one
// JSON line in bench/runs/. A run can be stopped and started again: questions already in its
// file are skipped.
//
//     node bench/run.ts gpt-oss:20b                    the letter questions
//     node bench/run.ts gpt-oss:20b --track spelling   the spelling questions
//     node bench/run.ts gpt-oss:20b --limit 5          the first five, to try it out
//
// Options: --think low|medium|high (models that reason, like gpt-oss; recorded in the file),
// --host http://localhost:11434.

import { appendFileSync, existsSync, mkdirSync, readFileSync } from "node:fs"
import { parseArgs } from "node:util"
import type { Question } from "../src/lib/bench/grade.ts"
import { grade } from "../src/lib/bench/grade.ts"

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    track: { type: "string", default: "letters" },
    limit: { type: "string" },
    think: { type: "string" },
    host: { type: "string", default: "http://localhost:11434" },
  },
})

const model = positionals[0]
if (!model) {
  console.error("usage: node bench/run.ts <ollama model> [--track letters|spelling] [--limit n] [--think low|medium|high]")
  process.exit(2)
}

const track = values.track
if (track !== "letters" && track !== "spelling") {
  console.error(`unknown track "${track}": letters or spelling`)
  process.exit(2)
}
const set = JSON.parse(readFileSync(new URL(`./questions/${track}.json`, import.meta.url), "utf8")) as { questions: Question[] }
const questions = set.questions.slice(0, values.limit ? Number(values.limit) : undefined)

const runsDir = new URL("./runs/", import.meta.url)
mkdirSync(runsDir, { recursive: true })
const day = new Date().toISOString().slice(0, 10)
const name = `${track}_${model.replace(/[^a-z0-9.-]+/gi, "-")}${values.think ? `_think-${values.think}` : ""}_${day}.jsonl`
const file = new URL(name, runsDir)

const done = new Set<string>(
  existsSync(file) ? readFileSync(file, "utf8").trim().split("\n").filter(Boolean).map((l) => JSON.parse(l).id) : [],
)

interface OllamaReply {
  message: { content: string; thinking?: string }
  /** Set when the reply was cut off: the model hit the length cap or the time limit. */
  cutOff?: "length" | "time"
}

/** Most tokens a reply may use, thinking included, and the longest it may take. A model that
 * loops in its reasoning is cut off and graded on what it wrote (usually unparsed). */
const MAX_TOKENS = 8192
const MAX_MS = 8 * 60_000

/** Streams the reply, so a long one doesn't hit fetch's wait-for-headers timeout. */
async function ask(prompt: string): Promise<OllamaReply> {
  const res = await fetch(`${values.host}/api/chat`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    signal: AbortSignal.timeout(MAX_MS),
    body: JSON.stringify({
      model,
      messages: [{ role: "user", content: prompt }],
      stream: true,
      options: { temperature: 0, seed: 1, num_predict: MAX_TOKENS },
      ...(values.think ? { think: values.think } : {}),
    }),
  })
  if (!res.ok || !res.body) throw new Error(`Ollama ${res.status}: ${await res.text()}`)

  const reply: OllamaReply = { message: { content: "", thinking: "" } }
  let buffer = ""
  try {
    const reader = res.body.pipeThrough(new TextDecoderStream()).getReader()
    for (;;) {
      const { value: chunk, done } = await reader.read()
      if (done) break
      buffer += chunk
      const lines = buffer.split("\n")
      buffer = lines.pop() ?? ""
      for (const line of lines.filter(Boolean)) {
        const part = JSON.parse(line) as { message?: { content?: string; thinking?: string }; done?: boolean; done_reason?: string }
        reply.message.content += part.message?.content ?? ""
        reply.message.thinking += part.message?.thinking ?? ""
        if (part.done && part.done_reason === "length") reply.cutOff = "length"
      }
    }
  } catch (e) {
    if ((e as Error).name !== "TimeoutError") throw e
    reply.cutOff = "time"
  }
  return reply
}

const tally = { correct: 0, wrong: 0, unparsed: 0 }
let n = 0
for (const q of questions) {
  n++
  if (done.has(q.id)) continue
  const started = Date.now()
  const r = await ask(q.prompt)
  const g = grade(q, r.message.content)
  tally[g.verdict]++
  appendFileSync(file, JSON.stringify({
    id: q.id,
    model,
    think: values.think ?? null,
    date: new Date().toISOString(),
    task: q.task,
    pool: q.pool,
    subject: q.subject,
    answer: q.answer,
    ...g,
    reply: r.message.content,
    thinking: r.message.thinking || null,
    cut_off: r.cutOff ?? null,
    ms: Date.now() - started,
  }) + "\n")
  const mark = g.verdict === "correct" ? "✓" : g.verdict === "wrong" ? "✗" : "?"
  console.log(`${String(n).padStart(3)}/${questions.length} ${mark} ${q.id}  ${q.subject} → ${q.answer}${g.verdict === "correct" ? "" : `  (got ${g.got || "nothing readable"})`}`)
}

console.log(`\n${file.pathname}\ncorrect ${tally.correct}, wrong ${tally.wrong}, unparsed ${tally.unparsed} (this session)`)

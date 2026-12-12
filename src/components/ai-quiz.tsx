"use client";

// "Beat the AI": ten questions the model was asked, as multiple choice. After each answer the
// visitor sees what the model said to the same question; at the end, both scores. Nothing is
// sent or stored: the quiz runs in the browser from questions built into the page.

import { startTransition, useEffect, useRef, useState, ViewTransition } from "react";
import type { QuizQuestion, Round } from "@/lib/bench/quiz.ts";

const LENGTH = 10;

const rounds: Record<Round, { title: string; who: string; about: string }> = {
  letters: {
    title: "Letters",
    who: "For anyone who has read the lessons",
    about: "Split blocks, build them, find the final letter. Half everyday blocks, half rare ones.",
  },
  spelling: {
    title: "Spelling",
    who: "For Korean readers",
    about: "Everyday words even Koreans mix up, each answered by the National Institute of Korean Language.",
  },
};

function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Ten questions for a round. Letters: five everyday and five rare, spread over the question types. */
function pick(all: QuizQuestion[], round: Round): QuizQuestion[] {
  const pool = all.filter((q) => q.round === round);
  if (round === "spelling") return shuffle(pool).slice(0, LENGTH);
  const half = (p: "everyday" | "rare") => {
    const byType = new Map<string, QuizQuestion[]>();
    for (const q of shuffle(pool.filter((x) => x.pool === p))) byType.set(q.label, [...(byType.get(q.label) ?? []), q]);
    const out: QuizQuestion[] = [];
    for (let i = 0; out.length < LENGTH / 2 && i < pool.length; i++) {
      for (const list of shuffle([...byType.values()])) if (list[i] && out.length < LENGTH / 2) out.push(list[i]);
    }
    return out;
  };
  return shuffle([...half("everyday"), ...half("rare")]);
}

function show(value: string): string {
  return value === "none" ? "no final" : value;
}

/** The subject, large; a spelling sentence keeps its blank. */
function Subject({ q, filled }: { q: QuizQuestion; filled?: string }) {
  if (q.round === "spelling") {
    const [before, after] = q.subject.split("___");
    return (
      <p className="quiz-sentence" lang="ko">
        {before}<span className={filled ? "quiz-filled" : "quiz-blank"}>{filled ?? "＿＿"}</span>{after}
      </p>
    );
  }
  return <p className="quiz-subject" lang="ko">{q.subject}</p>;
}

function ModelSaid({ q }: { q: QuizQuestion }) {
  const { verdict, got } = q.model;
  if (verdict === "correct") return <p className="quiz-model" data-result="right"><b>The model got this right.</b></p>;
  if (verdict === "unparsed") return <p className="quiz-model" data-result="none"><b>The model gave no answer:</b> it kept reasoning until it ran out of room.</p>;
  return <p className="quiz-model" data-result="wrong"><b>The model said</b> <span lang="ko">{show(got)}</span>, which is wrong.</p>;
}

export function AiQuiz({ questions, model }: { questions: QuizQuestion[]; model: string }) {
  const [round, setRound] = useState<Round | null>(null);
  const [set, setSet] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<string[]>([]);
  const [step, setStep] = useState(0);
  const feedback = useRef<HTMLDivElement>(null);
  const top = useRef<HTMLDivElement>(null);

  const q = set[step];
  const chosen = answers[step];
  const done = round !== null && step >= set.length;

  useEffect(() => { if (chosen !== undefined) feedback.current?.focus(); }, [chosen]);

  function start(r: Round) {
    setRound(r);
    setSet(pick(questions, r));
    setAnswers([]);
    setStep(0);
    // The address now opens this round directly, so it can be copied and shared.
    history.replaceState(null, "", `#${r}-round`);
    requestAnimationFrame(() => top.current?.scrollIntoView({ block: "nearest" }));
  }

  // A link to #letters-round or #spelling-round opens that round straight away.
  useEffect(() => {
    const open = () => {
      const m = /^#(letters|spelling)-round$/.exec(location.hash);
      if (!m) return;
      start(m[1] as Round);
      document.getElementById("play")?.scrollIntoView({ block: "start", behavior: "instant" });
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
    // start only reads `questions`, which never changes on this page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function next() {
    // A transition, so the question can slide out and the next one in.
    startTransition(() => setStep((s) => s + 1));
    requestAnimationFrame(() => top.current?.focus());
  }

  if (round === null) {
    return (
      <div className="quiz-start">
        {(Object.keys(rounds) as Round[]).map((r) => (
          <button type="button" className="round-card" key={r} onClick={() => start(r)}>
            <span className="round-who">{rounds[r].who}</span>
            <strong>{rounds[r].title}</strong>
            <span>{rounds[r].about}</span>
            <span className="round-go">Start · {LENGTH} questions <span aria-hidden="true">→</span></span>
          </button>
        ))}
      </div>
    );
  }

  if (done) {
    const you = set.filter((x, i) => answers[i] === x.answer).length;
    const ai = set.filter((x) => x.model.verdict === "correct").length;
    const verdict = you > ai ? "You beat the AI." : you === ai ? "A tie." : "The AI wins this round.";
    const other: Round = round === "letters" ? "spelling" : "letters";
    return (
      <div className="quiz-card" ref={top} tabIndex={-1}>
        <p className="kicker">{rounds[round].title} round · done</p>
        <h3 className="quiz-verdict">{verdict}</h3>
        <div className="quiz-scores">
          <p><strong>{you}<small>/{set.length}</small></strong><span>You</span></p>
          <p><strong>{ai}<small>/{set.length}</small></strong><span><code>{model}</code> on the same questions</span></p>
        </div>
        <ol className="quiz-review">
          {set.map((x, i) => {
            const right = answers[i] === x.answer;
            return (
              <li key={x.id}>
                <span className="quiz-review-subject" lang="ko">{x.round === "spelling" ? x.subject.replace("___", x.answer) : x.subject}</span>
                <span className={right ? "pick-right" : "pick-wrong"}>You {right ? "✓" : "✗"}</span>
                <span className={x.model.verdict === "correct" ? "pick-right" : x.model.verdict === "wrong" ? "pick-wrong" : "pick-none"}>
                  AI {x.model.verdict === "correct" ? "✓" : x.model.verdict === "wrong" ? "✗" : "no answer"}
                </span>
              </li>
            );
          })}
        </ol>
        <div className="quiz-actions">
          <button type="button" className="quiz-primary" onClick={() => start(round)}>Play again</button>
          <button type="button" className="quiz-secondary" onClick={() => start(other)}>Try {rounds[other].title.toLowerCase()}</button>
          <a className="quiz-secondary" href="#letters">See all the results</a>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-card" ref={top} tabIndex={-1}>
      <div className="quiz-top">
        <span>{[rounds[round].title, q.label, q.pool].filter((x, i, a) => x && a.indexOf(x) === i).join(" · ")}</span>
        <span>{step + 1} / {set.length}</span>
      </div>
      <div className="quiz-progress" aria-hidden="true"><span style={{ width: `${(100 * step) / set.length}%` }} /></div>

      <ViewTransition key={q.id} enter="forward" exit="forward" default="none">
        <div className="question">
          <h3 className="quiz-ask">{q.ask}</h3>
          <Subject q={q} filled={chosen !== undefined ? q.answer : undefined} />

          <div className="quiz-options" role="group" aria-label="Choices">
            {q.options.map((o) => {
              const state = chosen === undefined ? undefined
                : o.value === q.answer ? "right" : o.value === chosen ? "wrong" : "off";
              return (
                <button
                  type="button"
                  key={o.value}
                  className="quiz-option"
                  data-state={state}
                  disabled={chosen !== undefined}
                  onClick={() => setAnswers((a) => { const n = [...a]; n[step] = o.value; return n; })}
                >
                  <span lang="ko">{show(o.value)}</span>
                  {o.sub && <small lang="ko">{o.sub}</small>}
                </button>
              );
            })}
          </div>

          {chosen !== undefined && (
            <div className="quiz-feedback" ref={feedback} tabIndex={-1} aria-live="polite">
              <p className={chosen === q.answer ? "pick-right" : "pick-wrong"}>
                <b>{chosen === q.answer ? "Right." : "Not quite."}</b> The answer is <span lang="ko">{show(q.answer)}</span>.
              </p>
              <ModelSaid q={q} />
              <button type="button" className="quiz-primary" onClick={next}>
                {step + 1 < set.length ? "Next question" : "See the score"} <span aria-hidden="true">→</span>
              </button>
            </div>
          )}
        </div>
      </ViewTransition>
    </div>
  );
}

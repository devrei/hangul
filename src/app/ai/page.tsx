import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { LetterChart } from "@/components/ai-letter-chart";
import { AiMistakes, type Mistake } from "@/components/ai-mistakes";
import { AiQuiz } from "@/components/ai-quiz";
import { AiSubnav } from "@/components/ai-subnav";
import { SiteHeader } from "@/components/site-header";
import { dictionaries, getLessons } from "@/lib/i18n";
import { letterAsks, quizQuestions, runs, score, spellingItems, tally, type RunRecord } from "@/lib/bench/results.ts";
import { SITE_NAME, SITE_URL, SOCIAL_IMAGE_URL } from "@/lib/site";

const TITLE = "Can AI spell Korean?";
const DESCRIPTION = "A language model's real answers to two kinds of Korean question: the letters inside a syllable block, and everyday spelling. Graded by code, never by another model.";
const REPO = "https://github.com/devrei/hangul/tree/main/bench";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/ai/` },
  openGraph: {
    type: "article", locale: "en_US", url: `${SITE_URL}/ai/`, siteName: SITE_NAME,
    title: `${TITLE} — Hangul`, description: DESCRIPTION,
    images: [{ url: SOCIAL_IMAGE_URL, width: 1200, height: 630, alt: "Hangul — See how Korean fits together" }],
  },
};

function longDate(day: string): string {
  return new Date(`${day}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** Puts the chosen word into the blank, marked. */
function Filled({ sentence, word, className }: { sentence: string; word: string; className?: string }) {
  const [before, after] = sentence.split("___");
  return <span lang="ko">{before}<mark className={className}>{word}</mark>{after}</span>;
}

function Pick({ record }: { record?: RunRecord }) {
  if (!record) return <span className="pick-none">not asked</span>;
  if (record.verdict === "unparsed") return <span className="pick-none">no answer</span>;
  const right = record.verdict === "correct";
  return (
    <span className={right ? "pick-right" : "pick-wrong"}>
      <span aria-hidden="true">{right ? "✓" : "✗"}</span>
      <span className="sr-only">{right ? "right:" : "wrong:"}</span>
      <span lang="ko">{record.got}</span>
    </span>
  );
}

export default function AiPage() {
  const all = runs();
  const letters = all.find((r) => r.track === "letters");
  const spelling = all.find((r) => r.track === "spelling");
  const ui = dictionaries.en.ui;

  if (!letters || !spelling) throw new Error("bench/runs needs a letters run and a spelling run");

  const lettersAll = tally(letters.records);
  const lettersRare = tally(letters.records.filter((r) => r.pool === "random"));
  const lettersCommon = tally(letters.records.filter((r) => r.pool === "common"));
  const spellingAll = tally(spelling.records);
  const unreadLetters = letters.records.filter((r) => r.verdict === "unparsed" && r.cut_off).length;

  const asks = letterAsks();
  const mistakes: Mistake[] = letters.records.filter((r) => r.verdict !== "correct").map((r) => ({
    id: r.id,
    task: r.task as Mistake["task"],
    pool: r.pool,
    subject: r.subject,
    change: asks.get(r.id)?.change ?? "",
    answer: r.answer,
    got: r.got,
    noAnswer: r.verdict === "unparsed",
  }));

  const items = spellingItems();
  const byId = new Map(spelling.records.map((r) => [r.id, r]));
  const rows = items.map((item) => ({
    item,
    en: byId.get(`spelling-en-${item.id}`),
    ko: byId.get(`spelling-ko-${item.id}`),
  }));
  const missedBoth = rows.filter((r) => r.en?.verdict === "wrong" && r.ko?.verdict === "wrong");
  const enScore = score(tally(spelling.records.filter((r) => r.pool === "en")));
  const koScore = score(tally(spelling.records.filter((r) => r.pool === "ko")));

  return (
    <ViewTransition enter="page" exit="page" default="none">
      <main className="ai-page" lang="en">
        <a className="skip-link" href="#main-content">{ui.skipToContent}</a>
        <SiteHeader dictionary={dictionaries.en} lessons={getLessons("en")} locale="en" current="ai" languagePath="/" />
        <AiSubnav />

        <section className="hero" id="main-content" tabIndex={-1}>
          <p className="eyebrow">An experiment · recorded {longDate(letters.day)}</p>
          <h1>Can AI spell Korean?<span>Words, mostly. Letters, barely.</span></h1>
          <p className="intro">
            We asked a language model two kinds of question. Everyday spelling, where Koreans
            themselves slip (되 or 돼?). And the letters inside a syllable block, which any reader
            of Hangul can see. Code checked every answer against a fixed key: no model graded
            another.
          </p>

          <div className="stats">
            <div className="stat">
              <strong>{score(spellingAll)}%</strong>
              <span>Everyday spelling</span>
              <small>{spellingAll.right} of {spellingAll.total} right</small>
            </div>
            <div className="stat">
              <strong>{score(lettersAll)}%</strong>
              <span>Letters inside blocks</span>
              <small>{lettersAll.right} of {lettersAll.total} right</small>
            </div>
            <div className="stat stat-alert">
              <strong>{score(lettersRare)}%</strong>
              <span>Letters of rare blocks</span>
              <small>{lettersRare.right} of {lettersRare.total} right, against {score(lettersCommon)}% on everyday ones</small>
            </div>
          </div>
          <a className="hero-action" href="#play">Beat the AI: try the same questions <span aria-hidden="true">↓</span></a>
          <p className="model-line">
            Model: <code>{letters.model}</code>, run locally with Ollama, temperature 0. One model so far: a first result, not a verdict.
          </p>
        </section>

        <section className="section" id="play">
          <div className="section-head">
            <p className="kicker">Beat the AI</p>
            <h2>Take the same test</h2>
            <p>
              Ten questions the model was asked, picked at random. After each one you see what it
              answered. Your answers stay in your browser: nothing is sent or saved.
            </p>
          </div>
          <AiQuiz questions={quizQuestions()} model={letters.model} />
        </section>

        <section className="band" id="letters">
          <div className="section-head">
            <p className="kicker">Part 1 · Letters</p>
            <h2>It knows the blocks it has seen</h2>
            <p>
              Every Hangul block is built from two or three letters by a fixed rule, so the right
              answer is computed, not looked up. Half the questions use blocks from everyday
              words; half use blocks picked at random from all 11,172, which follow exactly the
              same rule. A reader who sees the letters gets both right.
            </p>
          </div>
          <LetterChart records={letters.records} />
          <p className="note">
            The {unreadLetters} answers counted as “no answer” are replies that ran out of room:
            the model kept reasoning until it hit its limit of 8,192 tokens and never wrote an answer.
          </p>
        </section>

        <section className="section" id="mistakes">
          <div className="section-head">
            <p className="kicker">Every miss</p>
            <h2>What it said, letter by letter</h2>
            <p>
              Red marks the letters it got wrong. The same slips come back: doubled consonants
              lose their double (ㅃ → ㅂ), two-letter finals lose a half (ㄳ → ㄱ), and compound
              vowels get simpler (ㅝ → ㅜ).
            </p>
          </div>
          <AiMistakes mistakes={mistakes} />
        </section>

        <section className="band" id="spelling">
          <div className="section-head">
            <p className="kicker">Part 2 · Spelling</p>
            <h2>Its mistakes are the ones people make</h2>
            <p>
              {items.length} well-known confusions, each answered by the National Institute of
              Korean Language (국립국어원). Each was asked twice, with English and with Korean
              instructions: {enScore}% and {koScore}% right. It missed{" "}
              {missedBoth.map((r, i) => (
                <span key={r.item.id}>{i > 0 && (i === missedBoth.length - 1 ? " and " : ", ")}<b lang="ko">{r.item.answer}</b></span>
              ))}{" "}
              both times.
            </p>
          </div>

          <div className="table-wrap">
            <table className="spelling">
              <thead>
                <tr>
                  <th scope="col">Sentence, with the right spelling</th>
                  <th scope="col">Choices</th>
                  <th scope="col">English instructions</th>
                  <th scope="col">Korean instructions</th>
                  <th scope="col">Source</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ item, en, ko }) => (
                  <tr key={item.id}>
                    <th scope="row"><Filled sentence={item.sentence} word={item.answer} className="filled" /></th>
                    <td lang="ko" className="choices">{item.choices.join(" / ")}</td>
                    <td><Pick record={en} /></td>
                    <td><Pick record={ko} /></td>
                    <td>
                      <a className="source" href={item.source.url} title={item.source.says} target="_blank" rel="noreferrer">
                        국립국어원<span aria-hidden="true"> ↗</span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="section" id="how">
          <div className="section-head">
            <p className="kicker">How it works</p>
            <h2>Checked by code, start to finish</h2>
          </div>
          <ol className="how">
            <li>
              <h3>Letter questions are computed</h3>
              <p>Unicode builds every block from its letters with one formula, so the answer key is
                arithmetic. {lettersAll.total} questions from a fixed seed: anyone can make the same set again.</p>
            </li>
            <li>
              <h3>Spelling answers are sourced</h3>
              <p>Each item quotes the institute’s own answer and links to it. Items with no clear
                ruling were left out. No item comes from memory: each needs a source.</p>
            </li>
            <li>
              <h3>Replies are graded exactly</h3>
              <p>The model ends with an <code>ANSWER:</code> line; code compares it with the key.
                A reply with no answer counts as “no answer”, apart from wrong.</p>
            </li>
            <li>
              <h3>Only recorded runs are shown</h3>
              <p>Every figure here is counted from the saved replies, each with the model, date and
                full text. <a href={`${REPO}/runs`}>Read the raw runs</a> or <a href={`${REPO}`}>the questions</a>.</p>
            </li>
          </ol>
          <p className="note">
            Limits: one model, {lettersAll.total + spellingAll.total} questions, one run each. A
            bigger model, or one that reads images, may do better on letters. That is the next test.
          </p>
        </section>

        <footer className="footer">
          <span lang="ko">천천히, 또렷하게.</span>
          <p><Link href="/">Back to the lessons</Link></p>
        </footer>
      </main>
    </ViewTransition>
  );
}

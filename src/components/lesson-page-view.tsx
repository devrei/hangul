import Link from "next/link";
import { ViewTransition } from "react";
import type { Lesson } from "@/lib/lessons";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";
import { PronounceButton } from "./pronounce-button";
import { ShareButton } from "./share-button";

const slides = { forward: "forward", back: "back", default: "page" };

export function LessonPageView({ lesson, lessons, dictionary, locale }: {
  lesson: Lesson;
  lessons: Lesson[];
  dictionary: Dictionary;
  locale: Locale;
}) {
  const { ui } = dictionary;
  const index = lessons.findIndex((item) => item.slug === lesson.slug);
  const previous = lessons[index - 1];
  const next = lessons[index + 1];

  return (
    // Next → slides forward, ← Previous slides back; any other way in or out crossfades.
    <ViewTransition key={lesson.slug} enter={slides} exit={slides} default="none">
      <article className="lesson-page" data-color={lesson.color} id="main-content" tabIndex={-1}>
        <header className="hero">
          <div>
            <p className="eyebrow">{lesson.number} · {lesson.eyebrow}</p>
            <h1>{lesson.title}</h1>
            <p className="summary">{lesson.summary}</p>
            <ShareButton title={`${lesson.korean}: ${lesson.title}`} text={lesson.summary} label={ui.shareLesson} copiedLabel={ui.linkCopied} errorLabel={ui.copyError} />
          </div>
          <div className="korean" lang="ko" aria-hidden="true">{lesson.korean}</div>
        </header>

        <section className="examples" aria-label={`${lesson.korean} ${ui.reference}`}>
          {lesson.examples.map((example) => (
            <div className="example" key={example.symbol}>
              <strong lang="ko">{example.symbol}</strong>
              <div>
                <h2>{example.label}</h2>
                <p>{example.detail}</p>
                <PronounceButton compact label={ui.hearExample} text={example.audioText} playingLabel={ui.playing} deviceVoiceTitle={ui.deviceVoice} unavailableTitle={ui.audioUnavailable} />
              </div>
            </div>
          ))}
        </section>

        <p className="audio-note">{ui.audioNote}</p>

        {lesson.reference && (
          <section className="reference">
            <div className="introduction">
              <p>{ui.reference}</p><h2>{lesson.reference.title}</h2><div>{lesson.reference.introduction}</div>
            </div>
            <div className="reference-groups">
              {lesson.reference.groups.map((group) => (
                <div key={group.label}><p>{group.label}</p><strong lang="ko">{group.letters}</strong><span>{group.note}</span></div>
              ))}
            </div>
          </section>
        )}

        {lesson.patterns && (
          <section className="patterns">
            {lesson.patterns.map((pattern) => (
              <article key={pattern.label}>
                <p>{pattern.label}</p><h2>{pattern.title}</h2><div>{pattern.explanation}</div>
                <ul>{pattern.forms.map((form) => <li lang="ko" key={form}>{form}</li>)}</ul>
              </article>
            ))}
          </section>
        )}

        {lesson.practice && (
          <details className="practice">
            <summary><span>{ui.checkYourself}</span><strong>{lesson.practice.prompt}</strong><small>{lesson.practice.hint}</small></summary>
            <div><strong lang="ko">{lesson.practice.answer}</strong><p>{lesson.practice.explanation}</p></div>
          </details>
        )}

        <aside className="takeaway"><span>{ui.keepThis}</span><p>{lesson.takeaway}</p></aside>

        {lesson.source && <p className="source">{ui.source}: <a href={lesson.source.href} rel="noreferrer" target="_blank">{lesson.source.label} ↗</a></p>}

        <nav className="pagination" aria-label={ui.lessonNavigation}>
          {previous ? <Link transitionTypes={["back"]} href={localePath(locale, `/learn/${previous.slug}`)}><small>← {ui.previous}</small><span>{previous.name}</span></Link> : <span />}
          {next ? <Link transitionTypes={["forward"]} href={localePath(locale, `/learn/${next.slug}`)}><small>{ui.next} →</small><span>{next.name}</span></Link> : (
            <Link href={`${localePath(locale)}#builder`}><small>{ui.practice} →</small><span>{ui.buildBlock}</span></Link>
          )}
        </nav>

        <p className="disclaimer">{dictionary.disclaimer}</p>
      </article>
    </ViewTransition>
  );
}

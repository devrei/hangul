import Link from "next/link";
import type { Lesson } from "@/lib/lessons";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";
import { PronounceButton } from "./pronounce-button";
import { ShareButton } from "./share-button";
import styles from "@/app/learn/[lesson]/lesson.module.css";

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
    <article className={styles.lesson} data-color={lesson.color} id="main-content" tabIndex={-1}>
      <header className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>{lesson.number} · {lesson.eyebrow}</p>
          <h1>{lesson.title}</h1>
          <p className={styles.summary}>{lesson.summary}</p>
          <ShareButton title={`${lesson.korean}: ${lesson.title}`} text={lesson.summary} label={ui.shareLesson} copiedLabel={ui.linkCopied} errorLabel={ui.copyError} />
        </div>
        <div className={styles.korean} lang="ko" aria-hidden="true">{lesson.korean}</div>
      </header>

      <section className={styles.examples} aria-label={`${lesson.korean} ${ui.reference}`}>
        {lesson.examples.map((example) => (
          <div className={styles.example} key={example.symbol}>
            <strong lang="ko">{example.symbol}</strong>
            <div>
              <h2>{example.label}</h2>
              <p>{example.detail}</p>
              <PronounceButton compact label={ui.hearExample} text={example.audioText} playingLabel={ui.playing} deviceVoiceTitle={ui.deviceVoice} unavailableTitle={ui.audioUnavailable} />
            </div>
          </div>
        ))}
      </section>

      <p className={styles.audioNote}>{ui.audioNote}</p>

      {lesson.reference && (
        <section className={styles.reference}>
          <div className={styles.sectionIntroduction}>
            <p>{ui.reference}</p><h2>{lesson.reference.title}</h2><div>{lesson.reference.introduction}</div>
          </div>
          <div className={styles.referenceGroups}>
            {lesson.reference.groups.map((group) => (
              <div key={group.label}><p>{group.label}</p><strong lang="ko">{group.letters}</strong><span>{group.note}</span></div>
            ))}
          </div>
        </section>
      )}

      {lesson.patterns && (
        <section className={styles.patterns}>
          {lesson.patterns.map((pattern) => (
            <article key={pattern.label}>
              <p>{pattern.label}</p><h2>{pattern.title}</h2><div>{pattern.explanation}</div>
              <ul>{pattern.forms.map((form) => <li lang="ko" key={form}>{form}</li>)}</ul>
            </article>
          ))}
        </section>
      )}

      {lesson.practice && (
        <details className={styles.practice}>
          <summary><span>{ui.checkYourself}</span><strong>{lesson.practice.prompt}</strong><small>{lesson.practice.hint}</small></summary>
          <div><strong lang="ko">{lesson.practice.answer}</strong><p>{lesson.practice.explanation}</p></div>
        </details>
      )}

      <aside className={styles.takeaway}><span>{ui.keepThis}</span><p>{lesson.takeaway}</p></aside>

      {lesson.source && <p className={styles.source}>{ui.source}: <a href={lesson.source.href} rel="noreferrer" target="_blank">{lesson.source.label} ↗</a></p>}

      <nav className={styles.pagination} aria-label={ui.lessonNavigation}>
        {previous ? <Link href={localePath(locale, `/learn/${previous.slug}`)}><small>← {ui.previous}</small><span>{previous.korean}</span></Link> : <span />}
        {next ? <Link href={localePath(locale, `/learn/${next.slug}`)}><small>{ui.next} →</small><span>{next.korean}</span></Link> : (
          <Link href={`${localePath(locale)}#builder`}><small>{ui.practice} →</small><span>{ui.buildBlock}</span></Link>
        )}
      </nav>

      <p className={styles.lessonDisclaimer}>{dictionary.disclaimer}</p>
    </article>
  );
}

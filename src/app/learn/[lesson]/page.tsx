import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PronounceButton } from "@/components/pronounce-button";
import { findLesson, lessons } from "@/lib/lessons";
import styles from "./lesson.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return lessons.map((lesson) => ({ lesson: lesson.slug }));
}

export async function generateMetadata(
  props: PageProps<"/learn/[lesson]">,
): Promise<Metadata> {
  const { lesson: slug } = await props.params;
  const lesson = findLesson(slug);

  if (!lesson) return {};

  return {
    title: `${lesson.korean}: ${lesson.title} — Hangul`,
    description: lesson.summary,
  };
}

export default async function LessonPage(props: PageProps<"/learn/[lesson]">) {
  const { lesson: slug } = await props.params;
  const lesson = findLesson(slug);

  if (!lesson) notFound();

  const index = lessons.findIndex((item) => item.slug === lesson.slug);
  const previous = lessons[index - 1];
  const next = lessons[index + 1];

  return (
    <article className={styles.lesson} data-color={lesson.color}>
      <header className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>{lesson.number} · {lesson.eyebrow}</p>
          <h1>{lesson.title}</h1>
          <p className={styles.summary}>{lesson.summary}</p>
        </div>
        <div className={styles.korean} lang="ko" aria-hidden="true">{lesson.korean}</div>
      </header>

      <section className={styles.examples} aria-label={`${lesson.korean} examples`}>
        {lesson.examples.map((example) => (
          <div className={styles.example} key={example.symbol}>
            <strong lang="ko">{example.symbol}</strong>
            <div>
              <h2>{example.label}</h2>
              <p>{example.detail}</p>
              <PronounceButton compact label="Hear example" text={example.audioText} />
            </div>
          </div>
        ))}
      </section>

      <p className={styles.audioNote}>Audio previews use your device&apos;s Korean voice, so voice quality varies by browser and operating system.</p>

      {lesson.reference && (
        <section className={styles.reference}>
          <div className={styles.sectionIntroduction}>
            <p>Reference</p>
            <h2>{lesson.reference.title}</h2>
            <div>{lesson.reference.introduction}</div>
          </div>
          <div className={styles.referenceGroups}>
            {lesson.reference.groups.map((group) => (
              <div key={group.label}>
                <p>{group.label}</p>
                <strong lang="ko">{group.letters}</strong>
                <span>{group.note}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {lesson.patterns && (
        <section className={styles.patterns}>
          {lesson.patterns.map((pattern) => (
            <article key={pattern.label}>
              <p>{pattern.label}</p>
              <h2>{pattern.title}</h2>
              <div>{pattern.explanation}</div>
              <ul>
                {pattern.forms.map((form) => <li lang="ko" key={form}>{form}</li>)}
              </ul>
            </article>
          ))}
        </section>
      )}

      {lesson.practice && (
        <details className={styles.practice}>
          <summary>
            <span>Check yourself</span>
            <strong>{lesson.practice.prompt}</strong>
            <small>{lesson.practice.hint}</small>
          </summary>
          <div>
            <strong lang="ko">{lesson.practice.answer}</strong>
            <p>{lesson.practice.explanation}</p>
          </div>
        </details>
      )}

      <aside className={styles.takeaway}>
        <span>Keep this</span>
        <p>{lesson.takeaway}</p>
      </aside>

      {lesson.source && (
        <p className={styles.source}>
          Source: <a href={lesson.source.href} rel="noreferrer" target="_blank">{lesson.source.label} ↗</a>
        </p>
      )}

      <nav className={styles.pagination} aria-label="Lesson pagination">
        {previous ? (
          <Link href={`/learn/${previous.slug}`}>
            <small>← Previous</small>
            <span>{previous.korean}</span>
          </Link>
        ) : <span />}
        {next ? (
          <Link href={`/learn/${next.slug}`}>
            <small>Next →</small>
            <span>{next.korean}</span>
          </Link>
        ) : (
          <Link href="/#builder">
            <small>Practice →</small>
            <span>Build a block</span>
          </Link>
        )}
      </nav>
    </article>
  );
}

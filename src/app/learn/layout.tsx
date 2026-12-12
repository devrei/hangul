import Link from "next/link";
import { lessons } from "@/lib/lessons";
import styles from "./learn.module.css";

export default function LearnLayout({ children }: LayoutProps<"/learn">) {
  return (
    <main className={styles.shell}>
      <header className={styles.header}>
        <Link className={styles.brand} href="/" aria-label="Back to Hangul home">
          <span aria-hidden="true">한</span>
          <strong>Hangul</strong>
        </Link>
        <nav aria-label="Hangul lessons">
          {lessons.map((lesson) => (
            <Link href={`/learn/${lesson.slug}`} key={lesson.slug}>
              <small>{lesson.number}</small>
              {lesson.korean}
            </Link>
          ))}
        </nav>
      </header>
      {children}
    </main>
  );
}

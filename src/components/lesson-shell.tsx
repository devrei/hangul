import Link from "next/link";
import type { Lesson } from "@/lib/lessons";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "./theme-toggle";
import styles from "@/app/learn/learn.module.css";

export function LessonShell({ children, dictionary, lessons, locale }: {
  children: React.ReactNode;
  dictionary: Dictionary;
  lessons: Lesson[];
  locale: Locale;
}) {
  return (
    <main className={styles.shell} lang={locale === "es-mx" ? "es-MX" : locale}>
      <a className="skip-link" href="#main-content">{dictionary.ui.skipToContent}</a>
      <header className={styles.header}>
        <Link className={styles.brand} href={localePath(locale)} aria-label={dictionary.ui.homeAria}>
          <span aria-hidden="true">한</span><strong>Hangul</strong>
        </Link>
        <nav aria-label={dictionary.ui.lessonNavigation}>
          {lessons.map((lesson) => (
            <Link href={localePath(locale, `/learn/${lesson.slug}`)} key={lesson.slug}>
              <small>{lesson.number}</small>{lesson.korean}
            </Link>
          ))}
        </nav>
        <div className={styles.headerActions}>
          <ThemeToggle lightLabel={dictionary.ui.switchToLightTheme} darkLabel={dictionary.ui.switchToDarkTheme} />
          <LanguageSwitcher locale={locale} label={dictionary.ui.language} />
        </div>
      </header>
      {children}
    </main>
  );
}

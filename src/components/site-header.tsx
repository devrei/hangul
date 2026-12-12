import Link from "next/link";
import type { Lesson } from "@/lib/lessons";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "./theme-toggle";
import styles from "@/app/learn/learn.module.css";

/** The header on every page but the home page: brand, the lessons, the AI test, theme and
 * language. `languagePath` sends the language menu elsewhere when a page has no translations.
 * `names` replaces the lessons' Korean names (자음…), for pages written for English readers. */
export function SiteHeader({ dictionary, lessons, locale, current, languagePath, names }: {
  dictionary: Dictionary;
  lessons: Lesson[];
  locale: Locale;
  current?: "ai";
  languagePath?: string;
  names?: Partial<Record<Lesson["slug"], string>>;
}) {
  return (
    <header className={styles.header}>
      <Link className={styles.brand} href={localePath(locale)} aria-label={dictionary.ui.homeAria}>
        <span aria-hidden="true">한</span><strong>Hangul</strong>
      </Link>
      <nav aria-label={dictionary.ui.lessonNavigation}>
        {lessons.map((lesson) => (
          <Link href={localePath(locale, `/learn/${lesson.slug}`)} key={lesson.slug}>
            <small>{lesson.number}</small>{names?.[lesson.slug] ?? lesson.korean}
          </Link>
        ))}
        <Link className={styles.aiLink} href="/ai" aria-current={current === "ai" ? "page" : undefined}>
          <small>AI</small><span>{dictionary.home.ai.link}</span>
        </Link>
      </nav>
      <div className={styles.headerActions}>
        <ThemeToggle lightLabel={dictionary.ui.switchToLightTheme} darkLabel={dictionary.ui.switchToDarkTheme} />
        <LanguageSwitcher locale={locale} path={languagePath} label={dictionary.ui.language} />
      </div>
    </header>
  );
}

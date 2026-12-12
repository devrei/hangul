import type { Lesson } from "@/lib/lessons";
import type { Dictionary, Locale } from "@/lib/i18n";
import { SiteHeader } from "./site-header";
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
      <SiteHeader dictionary={dictionary} lessons={lessons} locale={locale} />
      {children}
    </main>
  );
}

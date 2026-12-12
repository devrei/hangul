import { ViewTransition } from "react";
import type { Lesson } from "@/lib/lessons";
import type { Dictionary, Locale } from "@/lib/i18n";
import { SiteHeader } from "./site-header";

export function LessonShell({ children, dictionary, lessons, locale }: {
  children: React.ReactNode;
  dictionary: Dictionary;
  lessons: Lesson[];
  locale: Locale;
}) {
  // The shell stays while moving between lessons; it fades only on the way to or from another page.
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <main className="lesson-shell" lang={locale === "es-mx" ? "es-MX" : locale}>
        <a className="skip-link" href="#main-content">{dictionary.ui.skipToContent}</a>
        <SiteHeader dictionary={dictionary} lessons={lessons} locale={locale} />
        {children}
      </main>
    </ViewTransition>
  );
}

import { notFound } from "next/navigation";
import { LessonShell } from "@/components/lesson-shell";
import { dictionaries, getLessons, isLocale } from "@/lib/i18n";

export default async function LocalizedLearnLayout({ children, params }: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale) || locale === "en") notFound();
  return <LessonShell dictionary={dictionaries[locale]} lessons={getLessons(locale)} locale={locale}>{children}</LessonShell>;
}

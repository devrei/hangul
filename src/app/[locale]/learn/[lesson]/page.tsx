import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonPageView } from "@/components/lesson-page-view";
import { dictionaries, getLessons, isLocale, localeInfo, localePath, locales } from "@/lib/i18n";
import { lessons as baseLessons } from "@/lib/lessons";
import { SITE_NAME, SITE_URL, SOCIAL_IMAGE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return baseLessons.map((lesson) => ({ lesson: lesson.slug }));
}

function resolveLocale(value: string) {
  if (!isLocale(value) || value === "en") notFound();
  return value;
}

function pageUrl(locale: string, slug: string) {
  return `${SITE_URL}/${locale}/learn/${slug}/`;
}

export async function generateMetadata({ params }: {
  params: Promise<{ locale: string; lesson: string }>;
}): Promise<Metadata> {
  const values = await params;
  const locale = resolveLocale(values.locale);
  const lesson = getLessons(locale).find((item) => item.slug === values.lesson);
  if (!lesson) return {};
  const title = `${lesson.korean}: ${lesson.title}`;
  const url = pageUrl(locale, lesson.slug);

  return {
    title,
    description: lesson.summary,
    alternates: {
      canonical: url,
      languages: Object.fromEntries(locales.map((item) => [
        localeInfo[item].htmlLang,
        `${SITE_URL}${localePath(item, `/learn/${lesson.slug}`)}/`,
      ])),
    },
    openGraph: {
      type: "article", locale: localeInfo[locale].ogLocale, url, siteName: SITE_NAME,
      title: `${title} — Hangul`, description: lesson.summary,
      images: [{ url: SOCIAL_IMAGE_URL, width: 1200, height: 630, alt: "Hangul" }],
    },
    twitter: { card: "summary_large_image", title: `${title} — Hangul`, description: lesson.summary, images: [SOCIAL_IMAGE_URL] },
  };
}

export default async function LocalizedLessonPage({ params }: {
  params: Promise<{ locale: string; lesson: string }>;
}) {
  const values = await params;
  const locale = resolveLocale(values.locale);
  const lessons = getLessons(locale);
  const lesson = lessons.find((item) => item.slug === values.lesson);
  if (!lesson) notFound();

  return <LessonPageView dictionary={dictionaries[locale]} lesson={lesson} lessons={lessons} locale={locale} />;
}

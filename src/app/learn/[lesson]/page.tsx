import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonPageView } from "@/components/lesson-page-view";
import { dictionaries, getLessons, localeInfo, localePath, locales } from "@/lib/i18n";
import { lessonUrl, SITE_NAME, SITE_URL, SOCIAL_IMAGE_URL } from "@/lib/site";

const lessons = getLessons("en");

export const dynamicParams = false;

export function generateStaticParams() {
  return lessons.map((lesson) => ({ lesson: lesson.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ lesson: string }> }): Promise<Metadata> {
  const { lesson: slug } = await params;
  const lesson = lessons.find((item) => item.slug === slug);
  if (!lesson) return {};
  const title = `${lesson.korean}: ${lesson.title}`;

  return {
    title,
    description: lesson.summary,
    alternates: {
      canonical: lessonUrl(lesson.slug),
      languages: Object.fromEntries(locales.map((locale) => [
        localeInfo[locale].htmlLang,
        `${SITE_URL}${localePath(locale, `/learn/${lesson.slug}`)}/`,
      ])),
    },
    openGraph: {
      type: "article", locale: "en_US", url: lessonUrl(lesson.slug), siteName: SITE_NAME,
      title: `${title} — Hangul`, description: lesson.summary,
      images: [{ url: SOCIAL_IMAGE_URL, width: 1200, height: 630, alt: "Hangul — See how Korean fits together" }],
    },
    twitter: { card: "summary_large_image", title: `${title} — Hangul`, description: lesson.summary, images: [SOCIAL_IMAGE_URL] },
  };
}

export default async function LessonPage({ params }: { params: Promise<{ lesson: string }> }) {
  const { lesson: slug } = await params;
  const lesson = lessons.find((item) => item.slug === slug);
  if (!lesson) notFound();

  const structuredData = {
    "@context": "https://schema.org", "@type": "LearningResource", name: lesson.title,
    description: lesson.summary, url: lessonUrl(lesson.slug), inLanguage: ["en", "ko"],
    educationalLevel: "Beginner", learningResourceType: "Lesson",
    isPartOf: { "@type": "Course", name: "A visual introduction to Hangul", url: `${SITE_URL}/` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <LessonPageView dictionary={dictionaries.en} lesson={lesson} lessons={lessons} locale="en" />
    </>
  );
}

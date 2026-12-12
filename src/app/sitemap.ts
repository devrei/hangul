import type { MetadataRoute } from "next";
import { localePath, locales } from "@/lib/i18n";
import { lessons } from "@/lib/lessons";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/ai/`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...locales.flatMap((locale) => [
      ...(locale === "en" ? [] : [{
        url: `${SITE_URL}${localePath(locale)}/`,
        changeFrequency: "monthly" as const,
        priority: 0.9,
      }]),
      ...lessons.map((lesson) => ({
        url: `${SITE_URL}${localePath(locale, `/learn/${lesson.slug}`)}/`,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
    ]),
  ];
}

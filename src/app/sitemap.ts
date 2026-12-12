import type { MetadataRoute } from "next";
import { lessons } from "@/lib/lessons";
import { lessonUrl, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...lessons.map((lesson) => ({
      url: lessonUrl(lesson.slug),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomePageView } from "@/components/home-page-view";
import { dictionaries, isLocale, localeInfo, localePath, locales } from "@/lib/i18n";
import { SITE_NAME, SITE_URL, SOCIAL_IMAGE_URL } from "@/lib/site";

function resolveLocale(value: string) {
  if (!isLocale(value) || value === "en") notFound();
  return value;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const copy = dictionaries[locale];
  const url = `${SITE_URL}/${locale}/`;
  const title = `${copy.home.heroLead} ${copy.home.heroAccent}`;

  return {
    title,
    description: copy.home.intro,
    alternates: {
      canonical: url,
      languages: Object.fromEntries(locales.map((item) => [
        localeInfo[item].htmlLang,
        `${SITE_URL}${localePath(item)}${item === "en" ? "" : "/"}`,
      ])),
    },
    openGraph: {
      type: "website",
      locale: localeInfo[locale].ogLocale,
      url,
      siteName: SITE_NAME,
      title: `${title} — Hangul`,
      description: copy.home.intro,
      images: [{ url: SOCIAL_IMAGE_URL, width: 1200, height: 630, alt: "Hangul" }],
    },
    twitter: { card: "summary_large_image", title: `${title} — Hangul`, description: copy.home.intro, images: [SOCIAL_IMAGE_URL] },
  };
}

export default async function LocalizedHome({ params }: { params: Promise<{ locale: string }> }) {
  const locale = resolveLocale((await params).locale);
  return <HomePageView dictionary={dictionaries[locale]} locale={locale} />;
}

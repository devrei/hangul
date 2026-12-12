import type { Metadata, Viewport } from "next";
import { localeInfo, localePath, locales } from "@/lib/i18n";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, SOCIAL_IMAGE_URL } from "@/lib/site";
import "@/styles/index.css";

const basePath = process.env.PAGES_BASE_PATH || "";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Hangul — See how Korean fits together",
    template: "%s — Hangul",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: ["Hangul", "Korean alphabet", "learn Korean", "Korean syllables", "한글"],
  creator: "reah",
  category: "education",
  robots: { index: true, follow: true },
  alternates: {
    canonical: `${SITE_URL}/`,
    languages: Object.fromEntries(locales.map((locale) => [
      localeInfo[locale].htmlLang,
      `${SITE_URL}${localePath(locale)}${locale === "en" ? "" : "/"}`,
    ])),
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    title: "Hangul — See how Korean fits together",
    description: SITE_DESCRIPTION,
    images: [{
      url: SOCIAL_IMAGE_URL,
      width: 1200,
      height: 630,
      alt: "Hangul — See how Korean fits together",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hangul — See how Korean fits together",
    description: SITE_DESCRIPTION,
    images: [SOCIAL_IMAGE_URL],
  },
  icons: {
    icon: [
      { url: `${basePath}/icon.svg`, type: "image/svg+xml" },
      { url: `${basePath}/icon-192.png`, sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: `${basePath}/apple-touch-icon.png`, sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f0e6" },
    { media: "(prefers-color-scheme: dark)", color: "#121916" },
  ],
  colorScheme: "light dark",
};

const themeScript = `
  try {
    const savedTheme = localStorage.getItem("hangul-theme");
    const theme = savedTheme === "light" || savedTheme === "dark"
      ? savedTheme
      : matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  } catch {}
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        description: SITE_DESCRIPTION,
        inLanguage: ["en", "ko"],
      },
      {
        "@type": "Course",
        name: "A visual introduction to Hangul",
        description: SITE_DESCRIPTION,
        url: `${SITE_URL}/`,
        inLanguage: ["en", "ko"],
        educationalLevel: "Beginner",
        provider: { "@type": "Person", name: "reah" },
      },
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeInfo, localePath, locales, type Locale } from "@/lib/i18n";
import styles from "./language-switcher.module.css";

export function LanguageSwitcher({
  locale,
  path: providedPath,
  label,
}: {
  locale: Locale;
  path?: string;
  label: string;
}) {
  const pathname = usePathname();
  const path = providedPath ?? stripLocale(pathname, locale);

  return (
    <details className={styles.switcher}>
      <summary aria-label={label} title={label}>
        <span aria-hidden="true">文</span>
        <span>{localeInfo[locale].label}</span>
      </summary>
      <div>
        {locales.map((option) => (
          <Link
            aria-current={option === locale ? "page" : undefined}
            href={localePath(option, path)}
            hrefLang={localeInfo[option].htmlLang}
            key={option}
            lang={localeInfo[option].htmlLang}
          >
            {localeInfo[option].label}
          </Link>
        ))}
      </div>
    </details>
  );
}

function stripLocale(pathname: string, locale: Locale) {
  if (locale === "en") return pathname;
  const prefix = `/${locale}`;
  if (pathname === prefix) return "/";
  return pathname.startsWith(`${prefix}/`) ? pathname.slice(prefix.length) : pathname;
}

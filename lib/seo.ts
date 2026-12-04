import type { Metadata } from "next";
import { LOCALE_INFO, type Locale } from "./i18n/locales";
import { SITE_NAME, SITE_URL } from "./site";

// Title, description, canonical URL and social cards for one page. Every
// page calls this, so each gets its own Open Graph and Twitter details.
// `languages` lists the page's other language versions for hreflang.
export function pageMeta({
  title,
  description,
  path,
  locale = "en",
  languages,
}: {
  title: string;
  description: string;
  path: string;
  locale?: Locale;
  languages?: Record<string, string>;
}): Metadata {
  return {
    title,
    description,
    alternates: languages ? { canonical: path, languages } : { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      locale: LOCALE_INFO[locale].ogLocale,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString();

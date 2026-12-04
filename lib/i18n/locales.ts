// The languages the site is written in. English lives at the root
// addresses. Every other language lives under its own prefix, like /es/.

export const LOCALES = ["en", "es", "pt", "fr", "de"] as const;
export type Locale = (typeof LOCALES)[number];

export const FOREIGN_LOCALES = ["es", "pt", "fr", "de"] as const;
export type ForeignLocale = (typeof FOREIGN_LOCALES)[number];

export const LOCALE_INFO: Record<
  Locale,
  // `name` is the language's own name, for the language links.
  { name: string; htmlLang: string; hreflang: string; ogLocale: string }
> = {
  en: { name: "English", htmlLang: "en", hreflang: "en", ogLocale: "en_US" },
  es: { name: "Español", htmlLang: "es", hreflang: "es", ogLocale: "es_ES" },
  pt: { name: "Português", htmlLang: "pt-BR", hreflang: "pt", ogLocale: "pt_BR" },
  fr: { name: "Français", htmlLang: "fr", hreflang: "fr", ogLocale: "fr_FR" },
  de: { name: "Deutsch", htmlLang: "de", hreflang: "de", ogLocale: "de_DE" },
};

// "/es" for Spanish, "" for English.
export function localePrefix(locale: Locale): string {
  return locale === "en" ? "" : `/${locale}`;
}

export function isForeignLocale(value: string): value is ForeignLocale {
  return (FOREIGN_LOCALES as readonly string[]).includes(value);
}

import Link from "next/link";
import { versionsOf } from "@/lib/i18n/content";
import { LOCALE_INFO, type Locale } from "@/lib/i18n/locales";
import { UI } from "@/lib/i18n/ui";

// "This page in: Español, Português ..." at the end of a page that has
// translations. Renders nothing for English-only pages.
export function LanguageLinks({ locale, englishSlug }: { locale: Locale; englishSlug?: string }) {
  const others = versionsOf(englishSlug).filter((version) => version.locale !== locale);
  if (others.length === 0) return null;
  return (
    <p className="mt-12 border-t border-line pt-6 text-sm text-muted">
      {UI[locale].alsoIn}:{" "}
      {others.map((version, index) => (
        <span key={version.locale}>
          {index > 0 && ", "}
          <Link
            href={version.path}
            hrefLang={LOCALE_INFO[version.locale].htmlLang}
            lang={LOCALE_INFO[version.locale].htmlLang}
          >
            {LOCALE_INFO[version.locale].name}
          </Link>
        </span>
      ))}
    </p>
  );
}

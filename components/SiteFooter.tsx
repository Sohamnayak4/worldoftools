import Link from "next/link";
import { AdSlot } from "./AdSlot";
import { LogoMark } from "./Logo";
import { localLimitPages } from "@/lib/i18n/content";
import type { Locale } from "@/lib/i18n/locales";
import { UI } from "@/lib/i18n/ui";
import { CATEGORIES, tools } from "@/lib/tools";

export function SiteFooter({ locale = "en" }: { locale?: Locale }) {
  const ui = UI[locale];
  return (
    <footer className="border-t border-line px-4 py-8 text-sm text-muted sm:px-6 lg:px-10">
      <AdSlot position="footer" />
      <div className="mx-auto max-w-[1120px]">
        <p className="flex items-center gap-2 text-text">
          <LogoMark size={18} />
          {ui.promise}
        </p>
        <nav aria-label="Footer" className="mt-3 flex flex-wrap justify-between gap-4">
          <ul className="flex flex-wrap gap-x-4">
            {locale === "en" ? (
              <>
                <li>
                  <Link href="/" className="inline-block py-1">
                    {ui.allTools}
                  </Link>
                </li>
                {CATEGORIES.map((category) => (
                  <li key={category.id}>
                    <Link href={`/${category.id}`} className="inline-block py-1">
                      {category.h1}
                    </Link>
                  </li>
                ))}
              </>
            ) : (
              <>
                <li>
                  <Link href={`/${locale}`} className="inline-block py-1">
                    {ui.allTools}
                  </Link>
                </li>
                {localLimitPages(locale).map((page) => (
                  <li key={page.slug}>
                    <Link href={`/${locale}/${page.localSlug}`} className="inline-block py-1">
                      {page.h1}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/" hrefLang="en" className="inline-block py-1">
                    {ui.allToolsInEnglish(tools.length)}
                  </Link>
                </li>
              </>
            )}
          </ul>
          <ul className="flex flex-wrap gap-x-4">
            <li>
              <Link href="/about" className="inline-block py-1">
                {ui.about}
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="inline-block py-1">
                {ui.privacy}
              </Link>
            </li>
            <li>
              <Link href="/advertise" className="inline-block py-1">
                {ui.advertise}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}

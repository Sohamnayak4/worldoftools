import Link from "next/link";
import { type Locale, localePrefix } from "@/lib/i18n/locales";
import { UI } from "@/lib/i18n/ui";

// "All tools / Video" above a page title. The current page is not repeated,
// since the title right below names it.
export function Breadcrumb({
  trail,
  locale = "en",
}: {
  trail: { href: string; label: string }[];
  locale?: Locale;
}) {
  const items = [{ href: localePrefix(locale) || "/", label: UI[locale].allTools }, ...trail];
  return (
    <nav aria-label="Breadcrumb" className="mt-8 text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-x-2">
        {items.map((item, index) => (
          <li key={item.href} className="flex items-center gap-x-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            <Link href={item.href} className="no-underline hover:text-accent-ink">
              {item.label}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}

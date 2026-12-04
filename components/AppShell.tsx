import Link from "next/link";
import type { ReactNode } from "react";
import { LogoMark } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { SearchButton } from "./SearchButton";
import { SearchDialog } from "./SearchDialog";
import { SidebarNav } from "./SidebarNav";
import { AdDialog } from "./AdDialog";
import { AdSlots } from "./AdSlots";
import { HideOnHome } from "./HideOnHome";
import { ThemeToggle } from "./ThemeToggle";
import { CategoryIcon, ToolIcon } from "./ToolIcon";
import { MAX_SPONSORS } from "@/lib/ads";
import { navCategories, navTools } from "@/lib/nav";
import type { NavCategory, NavTool } from "@/lib/navMatch";
import { localNav } from "@/lib/i18n/nav";
import { LOCALES, LOCALE_INFO, type Locale, localePrefix } from "@/lib/i18n/locales";
import { UI } from "@/lib/i18n/ui";
import { getSponsors } from "@/lib/sponsors";
import { getTraffic } from "@/lib/traffic";
import { SITE_NAME } from "@/lib/site";
import { tools as allTools } from "@/lib/tools";

function Brand({ locale }: { locale: Locale }) {
  return (
    <Link
      href={localePrefix(locale) || "/"}
      className="flex items-center gap-2 font-heading text-lg font-semibold tracking-tight no-underline"
    >
      <LogoMark />
      {SITE_NAME}
    </Link>
  );
}

const linkClass = "text-muted no-underline hover:text-text";

// The language list at the bottom of the sidebar. Each goes to that
// language's homepage.
function LanguageList({ locale }: { locale: Locale }) {
  return (
    <li className="pt-2">
      <span className="text-muted">{UI[locale].language}: </span>
      {LOCALES.map((item, index) => (
        <span key={item}>
          {index > 0 && <span className="text-muted"> · </span>}
          {item === locale ? (
            <span className="text-text">{LOCALE_INFO[item].name}</span>
          ) : (
            <Link
              href={localePrefix(item) || "/"}
              hrefLang={LOCALE_INFO[item].htmlLang}
              lang={LOCALE_INFO[item].htmlLang}
              className={linkClass}
            >
              {LOCALE_INFO[item].name}
            </Link>
          )}
        </span>
      ))}
    </li>
  );
}

function FooterLinks({
  locale,
  limitPages,
}: {
  locale: Locale;
  limitPages: { href: string; label: string }[];
}) {
  const ui = UI[locale];
  return (
    <ul className="space-y-1 text-sm">
      {locale === "en" ? (
        <li>
          <Link href="/file-size-limits" className={linkClass}>
            {ui.fileSizeLimits}
          </Link>
        </li>
      ) : (
        <>
          {limitPages.map((page) => (
            <li key={page.href}>
              <Link href={page.href} className={linkClass}>
                {page.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/" hrefLang="en" className={linkClass}>
              {ui.allToolsInEnglish(allTools.length)}
            </Link>
          </li>
        </>
      )}
      <li>
        <Link href="/about" className={linkClass}>
          {ui.about}
        </Link>
      </li>
      <li>
        <Link href="/privacy" className={linkClass}>
          {ui.privacy}
        </Link>
      </li>
      <li>
        <Link href="/advertise" className={linkClass}>
          {ui.advertise}
        </Link>
      </li>
      <LanguageList locale={locale} />
      <li className="pt-2">
        <a href="https://x.com/soham_nayak04" target="_blank" rel="noopener" className={linkClass}>
          {ui.madeBy} <span className="text-text">@soham_nayak04</span>
        </a>
      </li>
    </ul>
  );
}

// The frame around every page: a sidebar on wide screens, a top bar with a
// menu on phones, and one search dialog for the whole site. A translated
// site lists only its translated tools.
export async function AppShell({ children, locale }: { children: ReactNode; locale: Locale }) {
  let categories: NavCategory[] = navCategories;
  let searchTools: NavTool[] = navTools;
  let iconSlug: Record<string, string> = {};
  let limitPages: { href: string; label: string }[] = [];
  if (locale !== "en") {
    const nav = localNav(locale);
    categories = nav.categories;
    searchTools = nav.tools;
    iconSlug = nav.englishSlug;
    limitPages = nav.limitPages;
  }
  const icons: Record<string, ReactNode> = {};
  for (const tool of searchTools) {
    icons[tool.slug] = <ToolIcon slug={iconSlug[tool.slug] ?? tool.slug} size={15} />;
  }
  for (const category of categories) {
    icons[`category:${category.id}`] = <CategoryIcon id={category.id} size={16} />;
  }
  const footer = <FooterLinks locale={locale} limitPages={limitPages} />;

  return (
    <div className="lg:grid lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-dvh flex-col border-r border-line lg:flex">
        <div className="px-4 pt-4 pb-3">
          <Brand locale={locale} />
          <SearchButton className="mt-4" />
        </div>
        <div className="flex-1 overflow-y-auto px-2 pb-4">
          <SidebarNav categories={categories} icons={icons} />
          <HideOnHome>
            <div className="mt-5 px-2">
              <AdSlots compact />
            </div>
          </HideOnHome>
        </div>
        <div className="border-t border-line px-4 py-3">{footer}</div>
      </aside>

      <div className="flex min-h-dvh min-w-0 flex-col">
        <header className="sticky top-0 z-20 border-b border-line bg-bg">
          <div className="flex items-center gap-3 px-4 py-2.5 lg:justify-end lg:px-8">
            <div className="lg:hidden">
              <MobileMenu categories={categories} icons={icons} footer={footer} />
            </div>
            <div className="flex-1 lg:hidden">
              <Brand locale={locale} />
            </div>
            <ThemeToggle />
          </div>
        </header>
        {children}
      </div>

      <SearchDialog tools={searchTools} icons={icons} />
      <AdDialog
        placesLeft={MAX_SPONSORS - (await getSponsors()).length}
        users={(await getTraffic())?.allTime ?? null}
      />
    </div>
  );
}

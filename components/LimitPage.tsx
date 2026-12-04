import Link from "next/link";
import { Breadcrumb } from "./Breadcrumb";
import { LimitGauge } from "./LimitGauge";
import { LanguageLinks } from "./LanguageLinks";
import { jsonLdHtml, limitPageJsonLd, localLimitPageJsonLd } from "@/lib/jsonld";
import { localLimitPages, localTools } from "@/lib/i18n/content";
import type { Locale } from "@/lib/i18n/locales";
import type { LocalLimitPage } from "@/lib/i18n/types";
import { UI } from "@/lib/i18n/ui";
import { LIMIT_PAGES, type LimitPage as Page, limitsFor } from "@/lib/limitPages";
import { getTool } from "@/lib/tools";

// One platform's file size limits, with the official source for each
// number, what to do when a file is too big, and the tools that help.
// With `local`, the page is shown in that language, and only translated
// tools and limit pages are linked.
export function LimitPage({
  page,
  locale = "en",
  local,
}: {
  page: Page;
  locale?: Locale;
  local?: LocalLimitPage;
}) {
  const ui = UI[locale];
  const foreign = locale !== "en" && local ? locale : undefined;
  const text = local ?? page;
  const rows = limitsFor(page).map((row) => {
    const translated = local?.rows[row.id];
    return translated ? { ...row, appliesTo: translated.appliesTo, note: translated.note } : row;
  });
  const tools = foreign
    ? (local?.toolSlugs ?? []).flatMap((slug) => {
        const item = localTools(foreign).find((entry) => entry.slug === slug);
        return item ? [{ key: slug, href: `/${foreign}/${item.localSlug}`, name: item.h1, blurb: item.blurb }] : [];
      })
    : page.toolSlugs.flatMap((slug) => {
        const tool = getTool(slug);
        return tool ? [{ key: slug, href: `/${tool.slug}`, name: tool.h1, blurb: tool.blurb }] : [];
      });
  const others = foreign
    ? localLimitPages(foreign)
        .filter((item) => item.slug !== page.slug)
        .map((item) => ({ key: item.slug, href: `/${foreign}/${item.localSlug}`, label: item.h1 }))
    : LIMIT_PAGES.filter((item) => item.slug !== page.slug).map((item) => ({
        key: item.slug,
        href: `/${item.slug}`,
        label: item.h1,
      }));
  const jsonLd =
    foreign && local
      ? localLimitPageJsonLd(local, page.updatedAt, foreign, ui.allTools)
      : limitPageJsonLd(page);
  return (
    <article className="mx-auto max-w-[880px]">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(jsonLd)} />
      <Breadcrumb
        locale={locale}
        trail={foreign ? [] : [{ href: "/file-size-limits", label: "File size limits" }]}
      />
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">{text.h1}</h1>
      <p className="mt-3 max-w-[65ch]">{text.shortAnswer}</p>

      <div className="mt-6 rounded-ctl border border-line bg-surface px-4 pt-3 pb-1">
        <LimitGauge limitBytes={rows[0].bytes} locale={locale} />
      </div>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">{ui.limitsOf(page.platform)}</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm sm:text-base">
            <thead>
              <tr className="border-b border-line text-muted">
                <th scope="col" className="py-2 pr-4 font-medium">{ui.what}</th>
                <th scope="col" className="py-2 pr-4 font-medium">{ui.limit}</th>
                <th scope="col" className="py-2 font-medium">{ui.source}</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {rows.map((row) => (
                <tr key={row.id} className="border-b border-line align-top last:border-b-0">
                  <td className="py-2.5 pr-4">
                    {row.appliesTo}
                    {row.note && <span className="mt-0.5 block text-sm text-muted">{row.note}</span>}
                  </td>
                  <td className="py-2.5 pr-4 font-semibold whitespace-nowrap">{row.display}</td>
                  <td className="py-2.5 text-sm">
                    <a href={row.sourceUrl} rel="noopener">
                      {ui.officialPage}
                    </a>
                    <span className="block text-muted">
                      {ui.checked} <span className="whitespace-nowrap">{row.checked}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12 border-t border-line pt-8">
        <h2 className="text-2xl font-semibold">{ui.ifTooBig}</h2>
        <ol className="mt-3 max-w-[65ch] list-decimal space-y-2 pl-5">
          {text.tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ol>
        <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
          {tools.map((tool) => (
            <li key={tool.key}>
              <Link href={tool.href} className="group block py-2 no-underline">
                <span className="font-medium underline decoration-line underline-offset-[3px] group-hover:text-accent-ink">
                  {tool.name}
                </span>
                <span className="mt-0.5 block text-sm text-muted">{tool.blurb}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 border-t border-line pt-8">
        <h2 className="text-2xl font-semibold">{ui.questions}</h2>
        {text.faqs.map((faq) => (
          <div key={faq.q} className="mt-5 max-w-[65ch]">
            <h3 className="font-sans text-base font-semibold">{faq.q}</h3>
            <p className="mt-1">{faq.a}</p>
          </div>
        ))}
      </section>

      {others.length > 0 && (
        <section className="mt-12 border-t border-line pt-8">
          <h2 className="text-xl font-semibold">{ui.otherLimits}</h2>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
            {others.map((item) => (
              <li key={item.key}>
                <Link href={item.href} className="inline-block py-1.5">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <LanguageLinks locale={locale} englishSlug={page.slug} />
    </article>
  );
}

// Every platform on one page, main limit first.
export function LimitsIndex() {
  return (
    <article className="mx-auto max-w-[880px]">
      <Breadcrumb trail={[]} />
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">File size limits by platform</h1>
      <p className="mt-3 max-w-[65ch]">
        The largest file each app or email service accepts, read on its own help
        or developer page. Each number links to its source and shows the date it
        was checked.
      </p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm sm:text-base">
          <thead>
            <tr className="border-b border-line text-muted">
              <th scope="col" className="py-2 pr-4 font-medium">Platform</th>
              <th scope="col" className="py-2 pr-4 font-medium">What</th>
              <th scope="col" className="py-2 font-medium">Limit</th>
            </tr>
          </thead>
          <tbody className="tabular-nums">
            {LIMIT_PAGES.flatMap((page) =>
              limitsFor(page).map((row, index) => (
                <tr key={row.id} className="border-b border-line align-top last:border-b-0">
                  <td className="py-2.5 pr-4 font-medium">
                    {index === 0 ? <Link href={`/${page.slug}`}>{page.platform}</Link> : null}
                  </td>
                  <td className="py-2.5 pr-4">{row.appliesTo}</td>
                  <td className="py-2.5 font-semibold whitespace-nowrap">
                    <a href={row.sourceUrl} rel="noopener" className="font-semibold">
                      {row.display}
                    </a>
                  </td>
                </tr>
              )),
            )}
          </tbody>
        </table>
      </div>
    </article>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { AdSlot } from "./AdSlot";
import { AdSlots } from "./AdSlots";
import { Breadcrumb } from "./Breadcrumb";
import { FileDrop } from "./FileDrop";
import { LanguageLinks } from "./LanguageLinks";
import { LimitGauge } from "./LimitGauge";
import { LimitPage } from "./LimitPage";
import { RecordVisit } from "./RecordVisit";
import { ToolIndex } from "./ToolIndex";
import { ToolShell } from "./ToolShell";
import { CategoryIcon, ToolIcon } from "./ToolIcon";
import {
  CONTENT,
  findLocalLimitPage,
  findLocalTool,
  hreflangFor,
  localLimitPages,
  localTools,
  toolForPanel,
} from "@/lib/i18n/content";
import { localNav } from "@/lib/i18n/nav";
import type { ForeignLocale } from "@/lib/i18n/locales";
import { UI } from "@/lib/i18n/ui";
import { jsonLdHtml, localHomeJsonLd, localToolJsonLd } from "@/lib/jsonld";
import { specsFor } from "@/lib/photoSpecs";
import { pageMeta } from "@/lib/seo";
import { getTool, tools as allTools } from "@/lib/tools";

// Pages of a translated site. Each language's routes in app/(es) and so on
// call these with their language. Numbers, engines and file rules come
// from the English registry. Only the text is translated.

export function localStaticParams(locale: ForeignLocale) {
  return [
    ...localTools(locale).map((item) => ({ slug: item.localSlug })),
    ...localLimitPages(locale).map((item) => ({ slug: item.localSlug })),
  ];
}

export function localHomeMetadata(locale: ForeignLocale): Metadata {
  const home = CONTENT[locale].home;
  return pageMeta({
    title: home.title,
    description: home.metaDescription,
    path: `/${locale}`,
    locale,
    languages: hreflangFor(),
  });
}

export function localPageMetadata(locale: ForeignLocale, slug: string): Metadata {
  const found = findLocalTool(locale, slug);
  if (found) {
    return pageMeta({
      title: found.local.title,
      description: found.local.metaDescription,
      path: `/${locale}/${found.local.localSlug}`,
      locale,
      languages: hreflangFor(found.tool.slug),
    });
  }
  const limit = findLocalLimitPage(locale, slug);
  if (limit) {
    return pageMeta({
      title: limit.local.title,
      description: limit.local.metaDescription,
      path: `/${locale}/${limit.local.localSlug}`,
      locale,
      languages: hreflangFor(limit.page.slug),
    });
  }
  return {};
}

export function LocalHome({ locale }: { locale: ForeignLocale }) {
  const ui = UI[locale];
  const home = CONTENT[locale].home;
  const nav = localNav(locale);
  const icons: Record<string, ReactNode> = {};
  for (const tool of nav.tools) {
    icons[tool.slug] = <ToolIcon slug={nav.englishSlug[tool.slug]} size={16} />;
  }
  for (const category of nav.categories) {
    icons[`category:${category.id}`] = <CategoryIcon id={category.id} size={18} />;
  }
  const more = (
    <section className="mt-2 border-t border-line pt-6">
      <h2 className="text-base font-semibold">{ui.fileSizeLimits}</h2>
      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
        {nav.limitPages.map((page) => (
          <li key={page.href}>
            <Link href={page.href} className="inline-block py-1.5">
              {page.label}
            </Link>
          </li>
        ))}
        <li>
          <Link href="/" hrefLang="en" className="inline-block py-1.5">
            {ui.allToolsInEnglish(allTools.length)}
          </Link>
        </li>
      </ul>
    </section>
  );
  return (
    <div className="mx-auto max-w-[1120px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdHtml(localHomeJsonLd(locale, home.title, home.metaDescription))}
      />
      <div className="mt-10 lg:mt-14">
        <ToolIndex
          categories={nav.categories}
          icons={icons}
          intro={
            <>
              <h1 className="max-w-[760px] text-4xl font-semibold leading-[1.05] sm:text-5xl">
                {home.h1}
              </h1>
              <p className="mt-4 max-w-[640px] text-lg text-muted">{home.intro}</p>
            </>
          }
          aside={<AdSlots />}
          drop={<FileDrop tools={nav.drop} icons={icons} />}
        />
        {more}
        <LanguageLinks locale={locale} />
      </div>
    </div>
  );
}

export function LocalPage({ locale, slug }: { locale: ForeignLocale; slug: string }) {
  const limit = findLocalLimitPage(locale, slug);
  if (limit) return <LimitPage page={limit.page} locale={locale} local={limit.local} />;
  const found = findLocalTool(locale, slug);
  if (!found) notFound();
  const { local, tool: english } = found;
  const tool = toolForPanel(english, local);
  const ui = UI[locale];
  const path = `${locale}/${local.localSlug}`;
  const related = localTools(locale)
    .filter((item) => item.slug !== local.slug)
    .map((item) => ({ item, tool: getTool(item.slug) }))
    .sort(
      (a, b) =>
        Number(b.tool?.category === english.category) - Number(a.tool?.category === english.category),
    )
    .slice(0, 4)
    .map(({ item }) => item);
  const limitBytes = tool.preset.kind === "target-size" ? tool.preset.targetBytes : undefined;

  return (
    <article className="mx-auto max-w-[880px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdHtml(localToolJsonLd(english, local, locale, ui.allTools))}
      />
      <RecordVisit slug={path} />
      <Breadcrumb locale={locale} trail={[]} />
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">{local.h1}</h1>
      <p className="mt-3 max-w-[65ch]">{local.shortAnswer}</p>
      <div className="mt-6">
        {tool.input ? (
          <ToolShell
            engine={tool.engine}
            input={tool.input}
            actionLabel={tool.actionLabel}
            preset={tool.preset}
            slug={path}
            options={tool.options}
            range={tool.range}
            sizePicker={tool.sizePicker}
            batch={tool.batch}
            cropPicker={tool.cropPicker}
            cropSpecs={
              tool.preset.kind === "crop" && tool.preset.specs ? specsFor(tool.preset.specs) : undefined
            }
          />
        ) : (
          limitBytes !== undefined && <LimitGauge limitBytes={limitBytes} locale={locale} />
        )}
      </div>

      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {local.strip.map((tile) => (
          <li key={tile.title} className="rounded-ctl border border-line px-4 py-3">
            <p className="font-semibold">{tile.title}</p>
            <p className="text-sm text-muted">{tile.detail}</p>
          </li>
        ))}
      </ul>

      <AdSlot position="below-tool" />

      <section className="mt-12 border-t border-line pt-8">
        <h2 className="text-2xl font-semibold">{ui.howItWorks}</h2>
        <ol className="mt-3 max-w-[65ch] list-decimal space-y-2 pl-5">
          {local.howItWorks.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="mt-12 border-t border-line pt-8">
        <h2 className="text-2xl font-semibold">{ui.facts}</h2>
        <dl className="mt-3">
          {local.facts.map((fact) => (
            <div
              key={fact.label}
              className="border-b border-line py-2.5 last:border-b-0 sm:grid sm:grid-cols-[14rem_1fr] sm:gap-4"
            >
              <dt className="text-sm text-muted sm:text-base">{fact.label}</dt>
              <dd>
                {fact.value}
                {fact.sourceUrl && (
                  <>
                    {" "}
                    <a href={fact.sourceUrl} rel="noopener" className="text-sm">
                      {ui.source}
                    </a>
                  </>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-12 border-t border-line pt-8">
        <h2 className="text-2xl font-semibold">{ui.questions}</h2>
        {local.faqs.map((faq) => (
          <div key={faq.q} className="mt-5 max-w-[65ch]">
            <h3 className="font-sans text-base font-semibold">{faq.q}</h3>
            <p className="mt-1">{faq.a}</p>
          </div>
        ))}
      </section>

      <section className="mt-12 border-t border-line pt-8">
        <h2 className="text-2xl font-semibold">{ui.relatedTools}</h2>
        <ul className="mt-2 grid gap-x-8 sm:grid-cols-2">
          {related.map((item) => (
            <li key={item.slug}>
              <Link href={`/${locale}/${item.localSlug}`} className="group block py-2 no-underline">
                <span className="font-medium underline decoration-line underline-offset-[3px] group-hover:text-accent-ink">
                  {item.h1}
                </span>
                <span className="mt-0.5 block text-sm text-muted">{item.blurb}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <LanguageLinks locale={locale} englishSlug={english.slug} />
    </article>
  );
}

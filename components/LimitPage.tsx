import Link from "next/link";
import { Breadcrumb } from "./Breadcrumb";
import { LimitGauge } from "./LimitGauge";
import { jsonLdHtml, limitPageJsonLd } from "@/lib/jsonld";
import { LIMIT_PAGES, type LimitPage as Page, limitsFor } from "@/lib/limitPages";
import { getTool } from "@/lib/tools";

// One platform's file size limits, with the official source for each
// number, what to do when a file is too big, and the tools that help.
export function LimitPage({ page }: { page: Page }) {
  const rows = limitsFor(page);
  const tools = page.toolSlugs.map((slug) => getTool(slug)).filter((tool) => tool !== undefined);
  const others = LIMIT_PAGES.filter((item) => item.slug !== page.slug);
  return (
    <article className="mx-auto max-w-[880px]">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(limitPageJsonLd(page))} />
      <Breadcrumb trail={[{ href: "/file-size-limits", label: "File size limits" }]} />
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">{page.h1}</h1>
      <p className="mt-3 max-w-[65ch]">{page.shortAnswer}</p>

      <div className="mt-6 rounded-ctl border border-line bg-surface px-4 pt-3 pb-1">
        <LimitGauge limitBytes={rows[0].bytes} />
      </div>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">{page.platform} limits</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm sm:text-base">
            <thead>
              <tr className="border-b border-line text-muted">
                <th scope="col" className="py-2 pr-4 font-medium">What</th>
                <th scope="col" className="py-2 pr-4 font-medium">Limit</th>
                <th scope="col" className="py-2 font-medium">Source</th>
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
                      Official page
                    </a>
                    <span className="block text-muted">
                      Checked <span className="whitespace-nowrap">{row.checked}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12 border-t border-line pt-8">
        <h2 className="text-2xl font-semibold">If your file is too big</h2>
        <ol className="mt-3 max-w-[65ch] list-decimal space-y-2 pl-5">
          {page.tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ol>
        <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
          {tools.map((tool) => (
            <li key={tool.slug}>
              <Link href={`/${tool.slug}`} className="group block py-2 no-underline">
                <span className="font-medium underline decoration-line underline-offset-[3px] group-hover:text-accent-ink">
                  {tool.h1}
                </span>
                <span className="mt-0.5 block text-sm text-muted">{tool.blurb}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 border-t border-line pt-8">
        <h2 className="text-2xl font-semibold">Questions</h2>
        {page.faqs.map((faq) => (
          <div key={faq.q} className="mt-5 max-w-[65ch]">
            <h3 className="font-sans text-base font-semibold">{faq.q}</h3>
            <p className="mt-1">{faq.a}</p>
          </div>
        ))}
      </section>

      <section className="mt-12 border-t border-line pt-8">
        <h2 className="text-xl font-semibold">Other platform limits</h2>
        <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
          {others.map((item) => (
            <li key={item.slug}>
              <Link href={`/${item.slug}`} className="inline-block py-1.5">
                {item.h1}
              </Link>
            </li>
          ))}
        </ul>
      </section>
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

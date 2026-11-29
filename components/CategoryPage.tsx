import Link from "next/link";
import { Breadcrumb } from "./Breadcrumb";
import { categoryJsonLd, jsonLdHtml } from "@/lib/jsonld";
import { SITE_PROMISE } from "@/lib/site";
import { type CategoryInfo, CATEGORIES, toolsIn } from "@/lib/tools";

// One page per category: a short intro and every tool in it.
export function CategoryPage({ category }: { category: CategoryInfo }) {
  const list = toolsIn(category.id);
  const others = CATEGORIES.filter((item) => item.id !== category.id);
  return (
    <article className="mx-auto max-w-[880px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdHtml(categoryJsonLd(category, list))}
      />
      <Breadcrumb trail={[]} />
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">{category.h1}</h1>
      <p className="mt-3 max-w-[65ch]">{category.intro}</p>
      <p className="mt-1 text-sm text-muted">{SITE_PROMISE}</p>

      <ul className="mt-6 border-t border-line">
        {list.map((tool) => (
          <li key={tool.slug} className="border-b border-line py-3">
            <Link href={`/${tool.slug}`} className="font-semibold">
              {tool.h1}
            </Link>
            <p className="mt-0.5 text-sm text-muted">{tool.blurb}</p>
          </li>
        ))}
      </ul>

      {category.comparison && (
        <section className="mt-12 border-t border-line pt-8">
          <h2 className="text-2xl font-semibold">{category.comparison.heading}</h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line text-muted">
                  {category.comparison.columns.map((column) => (
                    <th key={column} scope="col" className="py-2 pr-4 font-medium">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="tabular-nums">
                {category.comparison.rows.map((row) => (
                  <tr key={row[0]} className="border-b border-line last:border-b-0">
                    {row.map((cell, index) => (
                      <td
                        key={`${row[0]}-${index}`}
                        className={`py-2.5 pr-4 ${index === 0 ? "font-medium" : "text-muted"}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {category.faqs && category.faqs.length > 0 && (
        <section className="mt-12 border-t border-line pt-8">
          <h2 className="text-2xl font-semibold">Questions</h2>
          {category.faqs.map((faq) => (
            <div key={faq.q} className="mt-5 max-w-[65ch]">
              <h3 className="font-sans text-base font-semibold">{faq.q}</h3>
              <p className="mt-1">{faq.a}</p>
            </div>
          ))}
        </section>
      )}

      <section className="mt-12 border-t border-line pt-8">
        <h2 className="text-xl font-semibold">Other tools</h2>
        <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
          {others.map((item) => (
            <li key={item.id}>
              <Link href={`/${item.id}`} className="inline-block py-1.5">
                {item.h1}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

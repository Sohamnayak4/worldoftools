import { CATEGORIES, getTool } from "../tools";
import type { DropTool, NavCategory, NavTool } from "../navMatch";
import { localLimitPages, localTools } from "./content";
import type { ForeignLocale } from "./locales";
import { UI } from "./ui";

// Sidebar, search and drop box data for a translated site. Only translated
// tools are listed. Their `slug` carries the language, like "es/unir-pdf",
// so the shared components link to the right address. `englishSlug` maps
// each one back to its icon.
export function localNav(locale: ForeignLocale) {
  const ui = UI[locale];
  const entries = localTools(locale).flatMap((local) => {
    const tool = getTool(local.slug);
    return tool ? [{ local, tool }] : [];
  });
  const tools: NavTool[] = entries.map(({ local, tool }) => ({
    slug: `${locale}/${local.localSlug}`,
    name: local.h1,
    blurb: local.blurb,
    category: tool.category,
    keywords: [local.primaryKeyword, ...local.secondaryKeywords, tool.primaryKeyword].join(" "),
  }));
  const categories: NavCategory[] = CATEGORIES.map((category) => ({
    id: category.id,
    label: ui.categories[category.id],
    tools: tools.filter((tool) => tool.category === category.id),
    linked: false,
  })).filter((category) => category.tools.length > 0);
  const drop: DropTool[] = entries.flatMap(({ local, tool }) =>
    tool.input
      ? [
          {
            slug: `${locale}/${local.localSlug}`,
            name: local.h1,
            mimePrefixes: tool.input.mimePrefixes,
            extensions: tool.input.extensions,
            maxBytes: tool.input.maxBytes,
            multiple: tool.input.multiple === true,
          },
        ]
      : [],
  );
  const englishSlug: Record<string, string> = {};
  for (const { local, tool } of entries) englishSlug[`${locale}/${local.localSlug}`] = tool.slug;
  const limitPages = localLimitPages(locale).map((page) => ({
    href: `/${locale}/${page.localSlug}`,
    label: page.h1,
  }));
  return { tools, categories, drop, englishSlug, limitPages };
}

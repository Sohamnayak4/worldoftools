import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { CONTENT, hreflangFor } from "@/lib/i18n/content";
import { FOREIGN_LOCALES } from "@/lib/i18n/locales";
import { getLimitPage } from "@/lib/limitPages";
import { LIMIT_PAGES } from "@/lib/limitPages";
import {
  CATEGORIES,
  SITE_UPDATED_AT,
  categoryUpdatedAt,
  toolUpdatedAt,
  tools,
} from "@/lib/tools";

// hreflang links for a page with translations, as absolute URLs.
function alternates(englishSlug?: string) {
  const languages = hreflangFor(englishSlug);
  if (!languages) return {};
  return {
    alternates: {
      languages: Object.fromEntries(
        Object.entries(languages).map(([lang, path]) => [lang, absoluteUrl(path)]),
      ),
    },
  };
}

// Translated pages, with the same dates as their English versions.
function translatedPages(): MetadataRoute.Sitemap {
  return FOREIGN_LOCALES.flatMap((locale) => [
    {
      url: absoluteUrl(`/${locale}`),
      lastModified: new Date(SITE_UPDATED_AT),
      changeFrequency: "weekly" as const,
      priority: 0.9,
      ...alternates(),
    },
    ...CONTENT[locale].tools.flatMap((local) => {
      const tool = tools.find((item) => item.slug === local.slug);
      return tool
        ? [
            {
              url: absoluteUrl(`/${locale}/${local.localSlug}`),
              lastModified: new Date(toolUpdatedAt(tool)),
              changeFrequency: "monthly" as const,
              priority: 0.8,
              ...alternates(tool.slug),
            },
          ]
        : [];
    }),
    ...CONTENT[locale].limitPages.flatMap((local) => {
      const page = getLimitPage(local.slug);
      return page
        ? [
            {
              url: absoluteUrl(`/${locale}/${local.localSlug}`),
              lastModified: new Date(page.updatedAt),
              changeFrequency: "monthly" as const,
              priority: 0.7,
              ...alternates(page.slug),
            },
          ]
        : [];
    }),
  ]);
}

// Every public page. Built from the registry, so a new tool is listed
// automatically with a deterministic lastModified date.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      lastModified: new Date(SITE_UPDATED_AT),
      changeFrequency: "weekly",
      priority: 1,
      ...alternates(),
    },
    ...CATEGORIES.map((category) => ({
      url: absoluteUrl(`/${category.id}`),
      lastModified: new Date(categoryUpdatedAt(category)),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...tools.map((tool) => ({
      url: absoluteUrl(`/${tool.slug}`),
      lastModified: new Date(toolUpdatedAt(tool)),
      changeFrequency: "monthly" as const,
      priority: 0.9,
      ...alternates(tool.slug),
    })),
    ...LIMIT_PAGES.map((page) => ({
      url: absoluteUrl(`/${page.slug}`),
      lastModified: new Date(page.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.8,
      ...alternates(page.slug),
    })),
    {
      url: absoluteUrl("/file-size-limits"),
      lastModified: new Date("2026-12-02"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/about"),
      lastModified: new Date(SITE_UPDATED_AT),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: absoluteUrl("/privacy"),
      lastModified: new Date("2026-11-12"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: absoluteUrl("/advertise"),
      lastModified: new Date(SITE_UPDATED_AT),
      changeFrequency: "monthly",
      priority: 0.3,
    },
    ...translatedPages(),
  ];
}

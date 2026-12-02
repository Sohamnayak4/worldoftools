import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { LIMIT_PAGES } from "@/lib/limitPages";
import {
  CATEGORIES,
  SITE_UPDATED_AT,
  categoryUpdatedAt,
  toolUpdatedAt,
  tools,
} from "@/lib/tools";

// Every public page. Built from the registry, so a new tool is listed
// automatically with a deterministic lastModified date.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      lastModified: new Date(SITE_UPDATED_AT),
      changeFrequency: "weekly",
      priority: 1,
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
    })),
    ...LIMIT_PAGES.map((page) => ({
      url: absoluteUrl(`/${page.slug}`),
      lastModified: new Date(page.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.8,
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
  ];
}

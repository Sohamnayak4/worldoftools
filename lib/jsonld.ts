import { type ForeignLocale, LOCALE_INFO } from "./i18n/locales";
import type { LocalLimitPage, LocalTool } from "./i18n/types";
import { absoluteUrl } from "./seo";
import { SITE_NAME, SITE_URL } from "./site";
import {
  type CategoryInfo,
  type Tool,
  categoryUpdatedAt,
  getCategory,
  toolUpdatedAt,
} from "./tools";

// Structured data (schema.org JSON-LD) built from the registry.

type Json = Record<string, unknown>;

const APP_CATEGORY: Record<Tool["category"], string> = {
  video: "MultimediaApplication",
  audio: "MultimediaApplication",
  image: "MultimediaApplication",
  pdf: "UtilitiesApplication",
  text: "UtilitiesApplication",
  developer: "DeveloperApplication",
  utility: "UtilitiesApplication",
};

function breadcrumb(items: { name: string; path: string }[]): Json {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function toolJsonLd(tool: Tool): Json {
  const category = getCategory(tool.category);
  const url = absoluteUrl(`/${tool.slug}`);
  const modified = toolUpdatedAt(tool);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${url}#app`,
        name: tool.h1,
        url,
        description: tool.metaDescription,
        applicationCategory: APP_CATEGORY[tool.category],
        operatingSystem: "Any",
        browserRequirements: "Requires a current web browser with JavaScript",
        inLanguage: "en",
        dateModified: modified,
        screenshot: absoluteUrl(`/${tool.slug}/opengraph-image`),
        featureList: tool.facts.slice(0, 6).map((fact) => `${fact.label}: ${fact.value}`),
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      },
      {
        "@type": "HowTo",
        "@id": `${url}#howto`,
        name: tool.h1,
        description: tool.shortAnswer,
        step: tool.howItWorks.map((text, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          text,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: tool.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
      breadcrumb([
        { name: "All tools", path: "/" },
        { name: category?.h1 ?? "Tools", path: `/${tool.category}` },
        { name: tool.h1, path: `/${tool.slug}` },
      ]),
    ],
  };
}

export function categoryJsonLd(category: CategoryInfo, list: Tool[]): Json {
  const url = absoluteUrl(`/${category.id}`);
  const graph: Json[] = [
    {
      "@type": "CollectionPage",
      "@id": `${url}#page`,
      name: category.h1,
      url,
      description: category.metaDescription,
      inLanguage: "en",
      dateModified: categoryUpdatedAt(category),
      mainEntity: {
        "@type": "ItemList",
        itemListElement: list.map((tool, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: tool.h1,
          url: absoluteUrl(`/${tool.slug}`),
        })),
      },
    },
    breadcrumb([
      { name: "All tools", path: "/" },
      { name: category.h1, path: `/${category.id}` },
    ]),
  ];
  if (category.faqs && category.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: category.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

export function siteJsonLd(): Json {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: "en",
        description: "Free file tools that run in your browser. Your files never leave your device.",
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE_URL}/?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: absoluteUrl("/icon-512.png"),
      },
    ],
  };
}

export function pageJsonLd({
  type = "WebPage",
  title,
  description,
  path,
  dateModified,
}: {
  type?: "WebPage" | "AboutPage";
  title: string;
  description: string;
  path: string;
  dateModified?: string;
}): Json {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${url}#page`,
        name: title,
        url,
        description,
        inLanguage: "en",
        ...(dateModified ? { dateModified } : {}),
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
      breadcrumb([
        { name: "All tools", path: "/" },
        { name: title, path },
      ]),
    ],
  };
}

// The safe way to put JSON-LD in a script tag: "<" is escaped so the data
// can never close the tag early.
export function jsonLdHtml(data: Json): { __html: string } {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}

// A platform limit page: the page, its questions, and where it sits.
export function limitPageJsonLd(page: {
  slug: string;
  title: string;
  metaDescription: string;
  updatedAt: string;
  faqs: { q: string; a: string }[];
}): Json {
  const path = `/${page.slug}`;
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#page`,
        name: page.title,
        url,
        description: page.metaDescription,
        inLanguage: "en",
        dateModified: page.updatedAt,
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: page.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
      breadcrumb([
        { name: "All tools", path: "/" },
        { name: "File size limits", path: "/file-size-limits" },
        { name: page.title, path },
      ]),
    ],
  };
}

// A translated tool page. Same graph as toolJsonLd, with the translated
// text, the page's own address and its language.
export function localToolJsonLd(
  tool: Tool,
  local: LocalTool,
  locale: ForeignLocale,
  homeName: string,
): Json {
  const path = `/${locale}/${local.localSlug}`;
  const url = absoluteUrl(path);
  const inLanguage = LOCALE_INFO[locale].htmlLang;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${url}#app`,
        name: local.h1,
        url,
        description: local.metaDescription,
        applicationCategory: APP_CATEGORY[tool.category],
        operatingSystem: "Any",
        browserRequirements: "Requires a current web browser with JavaScript",
        inLanguage,
        dateModified: toolUpdatedAt(tool),
        featureList: local.facts.slice(0, 6).map((fact) => `${fact.label}: ${fact.value}`),
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      },
      {
        "@type": "HowTo",
        "@id": `${url}#howto`,
        name: local.h1,
        description: local.shortAnswer,
        inLanguage,
        step: local.howItWorks.map((text, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          text,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage,
        mainEntity: local.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
      breadcrumb([
        { name: homeName, path: `/${locale}` },
        { name: local.h1, path },
      ]),
    ],
  };
}

// A translated platform limit page.
export function localLimitPageJsonLd(
  local: LocalLimitPage,
  updatedAt: string,
  locale: ForeignLocale,
  homeName: string,
): Json {
  const path = `/${locale}/${local.localSlug}`;
  const url = absoluteUrl(path);
  const inLanguage = LOCALE_INFO[locale].htmlLang;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#page`,
        name: local.title,
        url,
        description: local.metaDescription,
        inLanguage,
        dateModified: updatedAt,
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage,
        mainEntity: local.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
      breadcrumb([
        { name: homeName, path: `/${locale}` },
        { name: local.h1, path },
      ]),
    ],
  };
}

// A translated homepage.
export function localHomeJsonLd(locale: ForeignLocale, title: string, description: string): Json {
  const url = absoluteUrl(`/${locale}`);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#page`,
    name: title,
    url,
    description,
    inLanguage: LOCALE_INFO[locale].htmlLang,
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };
}

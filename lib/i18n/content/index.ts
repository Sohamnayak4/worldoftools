import { getLimitPage } from "../../limitPages";
import { getTool, type Tool } from "../../tools";
import { FOREIGN_LOCALES, type ForeignLocale, LOCALE_INFO, type Locale } from "../locales";
import type { LocalLimitPage, LocaleContent, LocalTool } from "../types";
import de from "./de";
import es from "./es";
import fr from "./fr";
import pt from "./pt";

// Translated pages. Server only: this holds every language's page text.
export const CONTENT: Record<ForeignLocale, LocaleContent> = { es, pt, fr, de };

export function localTools(locale: ForeignLocale): LocalTool[] {
  return CONTENT[locale].tools.filter((item) => getTool(item.slug) !== undefined);
}

export function localLimitPages(locale: ForeignLocale): LocalLimitPage[] {
  return CONTENT[locale].limitPages.filter((item) => getLimitPage(item.slug) !== undefined);
}

export function findLocalTool(locale: ForeignLocale, localSlug: string) {
  const local = localTools(locale).find((item) => item.localSlug === localSlug);
  const tool = local ? getTool(local.slug) : undefined;
  return local && tool ? { local, tool } : undefined;
}

export function findLocalLimitPage(locale: ForeignLocale, localSlug: string) {
  const local = localLimitPages(locale).find((item) => item.localSlug === localSlug);
  const page = local ? getLimitPage(local.slug) : undefined;
  return local && page ? { local, page } : undefined;
}

// Address of an English tool or limit page in one language, if it has been
// translated. English always exists.
export function pathIn(locale: Locale, englishSlug: string): string | undefined {
  if (locale === "en") return `/${englishSlug}`;
  const tool = CONTENT[locale].tools.find((item) => item.slug === englishSlug);
  if (tool) return `/${locale}/${tool.localSlug}`;
  const page = CONTENT[locale].limitPages.find((item) => item.slug === englishSlug);
  return page ? `/${locale}/${page.localSlug}` : undefined;
}

export function homePath(locale: Locale): string {
  return locale === "en" ? "/" : `/${locale}`;
}

// Every language version of one page, for hreflang tags and the language
// links. `englishSlug` undefined means the homepage.
export function versionsOf(englishSlug?: string): { locale: Locale; path: string }[] {
  const list: { locale: Locale; path: string }[] = [
    { locale: "en", path: englishSlug ? `/${englishSlug}` : "/" },
  ];
  for (const locale of FOREIGN_LOCALES) {
    const path = englishSlug ? pathIn(locale, englishSlug) : homePath(locale);
    if (path) list.push({ locale, path });
  }
  return list;
}

// hreflang map for page metadata. Empty when the page is English only.
export function hreflangFor(englishSlug?: string): Record<string, string> | undefined {
  const versions = versionsOf(englishSlug);
  if (versions.length < 2) return undefined;
  const languages: Record<string, string> = {};
  for (const version of versions) languages[LOCALE_INFO[version.locale].hreflang] = version.path;
  languages["x-default"] = versions[0].path;
  return languages;
}

// The English tool with this language's text laid over it, for the tool
// panel: button label, option labels and the common mistake message.
export function toolForPanel(tool: Tool, local: LocalTool): Tool {
  return {
    ...tool,
    actionLabel: local.actionLabel,
    options: tool.options?.map((option) => {
      const text = local.options?.[option.id];
      if (!text) return option;
      return {
        ...option,
        label: text.label,
        hint: text.hint ?? option.hint,
        placeholder: text.placeholder ?? option.placeholder,
        choices: option.choices?.map((choice) => ({
          ...choice,
          label: text.choices?.[choice.value] ?? choice.label,
        })),
      };
    }),
    input:
      tool.input && tool.input.commonMistake && local.commonMistake
        ? { ...tool.input, commonMistake: { ...tool.input.commonMistake, ...local.commonMistake } }
        : tool.input,
  };
}

import type { LimitId } from "../limits";

// Translated page text for one language. Each entry points at an English
// registry entry by its English slug. Everything that is not text (engine,
// preset, file types, limits) still comes from lib/tools.ts and
// lib/limits.ts, so the numbers never drift between languages.

export type LocalOption = {
  label: string;
  hint?: string;
  placeholder?: string;
  // Choice value (as in lib/tools.ts) to its translated label.
  choices?: Record<string, string>;
};

export type LocalTool = {
  // English slug in lib/tools.ts.
  slug: string;
  // Address in this language, without the language prefix.
  localSlug: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  title: string;
  h1: string;
  blurb: string;
  metaDescription: string;
  shortAnswer: string;
  actionLabel: string;
  howItWorks: string[];
  facts: { label: string; value: string; sourceUrl?: string }[];
  faqs: { q: string; a: string }[];
  // The three tiles under the tool, in the same order as in English.
  strip: { title: string; detail: string }[];
  // Option id (as in lib/tools.ts) to its translated text.
  options?: Record<string, LocalOption>;
  // Only for tools whose English input has a commonMistake.
  commonMistake?: { message: string; hint: string };
};

export type LocalLimitPage = {
  // English slug in lib/limitPages.ts.
  slug: string;
  localSlug: string;
  platform: string;
  primaryKeyword: string;
  title: string;
  h1: string;
  metaDescription: string;
  shortAnswer: string;
  tips: string[];
  faqs: { q: string; a: string }[];
  // Limit id to the translated "what it applies to" text and note.
  rows: Partial<Record<LimitId, { appliesTo: string; note?: string }>>;
  // English tool slugs to link, translated tools only.
  toolSlugs: string[];
};

export type LocalHome = {
  title: string;
  metaDescription: string;
  h1: string;
  intro: string;
};

export type LocaleContent = {
  home: LocalHome;
  tools: LocalTool[];
  limitPages: LocalLimitPage[];
};

"use client";

import { type ReactNode, createContext, useContext } from "react";
import type { Locale } from "./locales";
import { UI } from "./ui";

const LocaleContext = createContext<Locale>("en");

// Set once in each language's root layout. Client components read the
// interface text for that language with useUi().
export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

export function useUi() {
  return UI[useContext(LocaleContext)];
}

import type { Locale } from "../locales";
import de from "./de";
import en from "./en";
import es from "./es";
import fr from "./fr";
import pt from "./pt";
import type { UiText } from "./types";

export type { UiText } from "./types";

// Interface text for every language. Small enough to ship to the browser.
export const UI: Record<Locale, UiText> = { en, es, pt, fr, de };

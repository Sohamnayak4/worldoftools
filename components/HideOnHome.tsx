"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// Hides its content on the homepage, which shows the same thing in a
// bigger place. Each language has its own homepage.
export function HideOnHome({ children }: { children: ReactNode }) {
  return /^\/(es|pt|fr|de)?$/.test(usePathname()) ? null : <>{children}</>;
}

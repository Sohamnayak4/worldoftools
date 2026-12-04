"use client";

import { useUi } from "@/lib/i18n/LocaleProvider";

export function ThemeToggle() {
  const ui = useUi();
  function toggle() {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked. The theme still changes for this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="rounded-ctl border border-line px-3 py-1.5 text-sm text-muted hover:text-text"
    >
      <span className="when-dark">{ui.lightTheme}</span>
      <span className="when-light">{ui.darkTheme}</span>
    </button>
  );
}

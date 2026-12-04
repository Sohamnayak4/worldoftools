"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { type ReactNode, useSyncExternalStore } from "react";
import type { NavCategory } from "@/lib/navMatch";
import { useUi } from "@/lib/i18n/LocaleProvider";
import { clearRecent, getRecentSnapshot, parseRecent, subscribeRecent } from "@/lib/recent";

const noRecent = () => "";

// Every category with its tools. The current tool is marked, and its
// category is open. Icons arrive as rendered elements from the server.
export function SidebarNav({
  categories,
  icons,
  onNavigate,
}: {
  categories: NavCategory[];
  icons: Record<string, ReactNode>;
  onNavigate?: () => void;
}) {
  const ui = useUi();
  const pathname = usePathname();
  const current = pathname.replace(/^\//, "");
  // Recent tools live in this browser only, so the server renders none.
  const recentRaw = useSyncExternalStore(subscribeRecent, getRecentSnapshot, noRecent);
  const bySlug = new Map(categories.flatMap((category) => category.tools).map((tool) => [tool.slug, tool]));
  const recent = parseRecent(recentRaw)
    .map((slug) => bySlug.get(slug))
    .filter((tool) => tool !== undefined);
  return (
    <nav aria-label={ui.toolsHeading}>
      {recent.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center justify-between px-2">
            <p className="text-xs text-muted">{ui.recent}</p>
            <button
              type="button"
              onClick={clearRecent}
              className="text-xs text-muted hover:text-text"
            >
              {ui.clear}
            </button>
          </div>
          <ul className="mt-1">
            {recent.map((tool) => (
              <li key={tool.slug}>
                <Link
                  href={`/${tool.slug}`}
                  onClick={onNavigate}
                  aria-current={current === tool.slug ? "page" : undefined}
                  className="flex items-center gap-2 rounded-ctl px-2 py-1 text-sm text-muted no-underline hover:text-text aria-[current=page]:bg-surface aria-[current=page]:text-text"
                >
                  <span className="shrink-0">{icons[tool.slug]}</span>
                  <span className="truncate">{tool.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="px-2 text-xs text-muted">{ui.toolsHeading}</p>
      <ul className="mt-1">
        {categories.map((category) => {
          const open =
            current === category.id ||
            category.tools.some((tool) => tool.slug === current);
          return (
            <li key={category.id}>
              <details open={open} className="group">
                <summary className="flex cursor-pointer list-none items-center gap-2 rounded-ctl px-2 py-1.5 text-sm hover:text-accent-ink [&::-webkit-details-marker]:hidden">
                  <span className="text-muted">{icons[`category:${category.id}`]}</span>
                  <span className="flex-1">{category.label}</span>
                  <span className="text-xs text-muted">{category.tools.length}</span>
                  <ChevronRight
                    size={14}
                    aria-hidden="true"
                    className="text-muted group-open:rotate-90"
                  />
                </summary>
                <ul className="mb-1 ml-3 border-l border-line pl-2">
                  {category.linked !== false && (
                    <li>
                      <Link
                        href={`/${category.id}`}
                        onClick={onNavigate}
                        aria-current={current === category.id ? "page" : undefined}
                        className="block rounded-ctl px-2 py-1 text-sm text-muted no-underline hover:text-text aria-[current=page]:bg-surface aria-[current=page]:text-text"
                      >
                        {ui.allInCategory(category.label)}
                      </Link>
                    </li>
                  )}
                  {category.tools.map((tool) => (
                    <li key={tool.slug}>
                      <Link
                        href={`/${tool.slug}`}
                        onClick={onNavigate}
                        aria-current={current === tool.slug ? "page" : undefined}
                        className="flex items-center gap-2 rounded-ctl px-2 py-1 text-sm text-muted no-underline hover:text-text aria-[current=page]:bg-surface aria-[current=page]:text-text"
                      >
                        <span className="shrink-0">{icons[tool.slug]}</span>
                        <span className="truncate">{tool.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

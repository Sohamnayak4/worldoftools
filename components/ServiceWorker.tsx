"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Must match PAGES in public/sw.js.
const PAGES_CACHE = "pages-v1";

// Registers public/sw.js, which keeps the site's own pages and code on the
// device so tools that were used before keep working offline.
export function ServiceWorker() {
  const pathname = usePathname();

  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Offline use is a bonus. The site works the same without it.
    });
  }, []);

  // Pages opened by a link inside the site load without a full page
  // request, so the service worker never sees them. Save a copy here, when
  // the browser is idle, so they open offline too.
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("caches" in window)) return;
    if (!navigator.serviceWorker?.controller) return;
    const save = () => {
      caches
        .open(PAGES_CACHE)
        .then(async (cache) => {
          const key = window.location.origin + pathname;
          if (!(await cache.match(key))) await cache.add(key);
        })
        .catch(() => {});
    };
    // Safari has no requestIdleCallback.
    if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(save, { timeout: 5000 });
    else setTimeout(save, 2000);
  }, [pathname]);

  return null;
}

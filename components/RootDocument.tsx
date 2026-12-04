import type { ReactNode } from "react";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { ServiceWorker } from "@/components/ServiceWorker";
import { AppShell } from "@/components/AppShell";
import { SiteFooter } from "@/components/SiteFooter";
import { LocaleProvider } from "@/lib/i18n/LocaleProvider";
import { LOCALE_INFO, type Locale } from "@/lib/i18n/locales";
import { bricolage, hanken } from "@/lib/fonts";
import { PIXELMOTH_SRC, PIXELMOTH_WEBSITE_ID } from "@/lib/site";
import "@/app/globals.css";

// Runs before first paint. Dark is the default. A saved choice wins.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

// The whole HTML document for one language. Each language has its own
// root layout so the page's lang attribute and the site frame match it.
export function RootDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html
      lang={LOCALE_INFO[locale].htmlLang}
      data-theme="dark"
      suppressHydrationWarning
      className={`${bricolage.variable} ${hanken.variable} antialiased`}
    >
      {/* This is the root layout's document, shared by every language, so a
          plain head element is right here. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <LocaleProvider locale={locale}>
          <AppShell locale={locale}>
            <main className="w-full flex-1 px-4 pb-16 sm:px-6 lg:px-10">{children}</main>
            <SiteFooter locale={locale} />
          </AppShell>
        </LocaleProvider>
        {/* Analytics. Loads once for the whole site and follows page changes
            by itself, so no manual pageview calls are needed. */}
        <Script
          defer
          data-website-id={PIXELMOTH_WEBSITE_ID}
          src={PIXELMOTH_SRC}
          strategy="afterInteractive"
        />
        {/* Vercel Web Analytics, cookieless and served from this domain. A
            backup visitor count for when Pixelmoth is down (lib/traffic.ts). */}
        <Analytics />
        <ServiceWorker />
      </body>
    </html>
  );
}

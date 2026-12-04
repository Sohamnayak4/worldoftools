import type { Metadata, Viewport } from "next";
import { RootDocument } from "@/components/RootDocument";
import { hreflangFor } from "@/lib/i18n/content";
import { SITE_NAME, SITE_PROMISE, SITE_URL } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMeta({
    title: `${SITE_NAME}: free file tools that run in your browser`,
    description: `Free tools to compress, convert and resize video, images, audio and PDFs. Everything runs in your browser. ${SITE_PROMISE}`,
    path: "/",
    languages: hreflangFor(),
  }),
  // Search Console and Bing Webmaster Tools ownership tags. Set the codes as
  // env vars in Vercel. Not needed if you verify with a DNS record instead.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
};

// Pages show current sponsor ads, so they refresh every 10 minutes. The Dodo
// webhook refreshes them at once after a payment or refund.
export const revalidate = 600;

export const viewport: Viewport = {
  themeColor: "#16181d",
};

// English root layout. The other languages have their own, in app/(es) and
// so on, so each page's lang attribute matches its text.
export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="en">{children}</RootDocument>;
}

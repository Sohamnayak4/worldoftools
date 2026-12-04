import type { Metadata, Viewport } from "next";
import { RootDocument } from "@/components/RootDocument";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = { metadataBase: new URL(SITE_URL) };

// Same refresh as the English site, for the sponsor ads.
export const revalidate = 600;

export const viewport: Viewport = { themeColor: "#16181d" };

// Root layout for the de pages, so the page's lang attribute and the site
// frame are in this language.
export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="de">{children}</RootDocument>;
}

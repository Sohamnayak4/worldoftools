import type { Metadata } from "next";
import { LocalPage, localPageMetadata, localStaticParams } from "@/components/LocalPages";

// Only translated pages exist. Any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return localStaticParams("fr");
}

export async function generateMetadata({ params }: PageProps<"/fr/[slug]">): Promise<Metadata> {
  return localPageMetadata("fr", (await params).slug);
}

export default async function Page({ params }: PageProps<"/fr/[slug]">) {
  return <LocalPage locale="fr" slug={(await params).slug} />;
}

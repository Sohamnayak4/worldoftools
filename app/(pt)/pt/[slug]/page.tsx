import type { Metadata } from "next";
import { LocalPage, localPageMetadata, localStaticParams } from "@/components/LocalPages";

// Only translated pages exist. Any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return localStaticParams("pt");
}

export async function generateMetadata({ params }: PageProps<"/pt/[slug]">): Promise<Metadata> {
  return localPageMetadata("pt", (await params).slug);
}

export default async function Page({ params }: PageProps<"/pt/[slug]">) {
  return <LocalPage locale="pt" slug={(await params).slug} />;
}

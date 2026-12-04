import type { Metadata } from "next";
import { LocalPage, localPageMetadata, localStaticParams } from "@/components/LocalPages";

// Only translated pages exist. Any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return localStaticParams("de");
}

export async function generateMetadata({ params }: PageProps<"/de/[slug]">): Promise<Metadata> {
  return localPageMetadata("de", (await params).slug);
}

export default async function Page({ params }: PageProps<"/de/[slug]">) {
  return <LocalPage locale="de" slug={(await params).slug} />;
}

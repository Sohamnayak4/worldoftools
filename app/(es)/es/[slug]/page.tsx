import type { Metadata } from "next";
import { LocalPage, localPageMetadata, localStaticParams } from "@/components/LocalPages";

// Only translated pages exist. Any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return localStaticParams("es");
}

export async function generateMetadata({ params }: PageProps<"/es/[slug]">): Promise<Metadata> {
  return localPageMetadata("es", (await params).slug);
}

export default async function Page({ params }: PageProps<"/es/[slug]">) {
  return <LocalPage locale="es" slug={(await params).slug} />;
}

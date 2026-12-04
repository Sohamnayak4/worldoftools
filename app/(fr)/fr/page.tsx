import { LocalHome, localHomeMetadata } from "@/components/LocalPages";

export const metadata = localHomeMetadata("fr");

export default function Page() {
  return <LocalHome locale="fr" />;
}

import { LocalHome, localHomeMetadata } from "@/components/LocalPages";

export const metadata = localHomeMetadata("pt");

export default function Page() {
  return <LocalHome locale="pt" />;
}

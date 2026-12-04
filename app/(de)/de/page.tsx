import { LocalHome, localHomeMetadata } from "@/components/LocalPages";

export const metadata = localHomeMetadata("de");

export default function Page() {
  return <LocalHome locale="de" />;
}

import { LocalHome, localHomeMetadata } from "@/components/LocalPages";

export const metadata = localHomeMetadata("es");

export default function Page() {
  return <LocalHome locale="es" />;
}

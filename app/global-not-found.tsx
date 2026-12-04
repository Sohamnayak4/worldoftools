import type { Metadata } from "next";
import NotFound from "./(en)/not-found";
import { RootDocument } from "@/components/RootDocument";

export const metadata: Metadata = {
  title: "Page not found",
};

// Shown for any address no route matches. Each language has its own root
// layout, so this page brings the whole document with it.
export default function GlobalNotFound() {
  return (
    <RootDocument locale="en">
      <NotFound />
    </RootDocument>
  );
}

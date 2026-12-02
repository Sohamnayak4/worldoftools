"use client";

import { useEffect } from "react";
import { addRecent } from "@/lib/recent";

// Adds this tool to the visitor's recent tools, kept in their browser.
export function RecordVisit({ slug }: { slug: string }) {
  useEffect(() => addRecent(slug), [slug]);
  return null;
}

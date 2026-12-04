import { CONTENT } from "@/lib/i18n/content";
import { FOREIGN_LOCALES, LOCALE_INFO } from "@/lib/i18n/locales";
import { absoluteUrl } from "@/lib/seo";
import { SITE_NAME, SITE_PROMISE } from "@/lib/site";
import { CATEGORIES, toolsIn } from "@/lib/tools";
import { LIMIT_PAGES, limitsFor } from "@/lib/limitPages";

// llms.txt: a plain list of every tool for AI assistants, built from the
// registry. See https://llmstxt.org
export const dynamic = "force-static";

export function GET() {
  const lines: string[] = [
    `# ${SITE_NAME}`,
    "",
    `> Free file tools that run in the browser: compress, convert and edit video, audio, images, PDFs and text. ${SITE_PROMISE} No account, no upload, no watermark.`,
    "",
    "Every tool processes files on the visitor's own device with browser APIs (WebCodecs, canvas, PDF.js). Pages that name a platform limit link to the official source and the date it was checked.",
    "",
  ];
  for (const category of CATEGORIES) {
    const list = toolsIn(category.id);
    if (list.length === 0) continue;
    lines.push(`## ${category.h1}`, "");
    for (const tool of list) {
      const sourced = tool.facts.filter((fact) => fact.sourceUrl).map((fact) => `${fact.label}: ${fact.value} (${fact.sourceUrl})`);
      const extra = sourced.length > 0 ? ` Verified limits: ${sourced.join("; ")}.` : "";
      lines.push(`- [${tool.h1}](${absoluteUrl(`/${tool.slug}`)}): ${tool.shortAnswer}${extra}`);
    }
    lines.push("");
  }
  lines.push("## File size limits by platform", "");
  for (const page of LIMIT_PAGES) {
    const sourced = limitsFor(page)
      .map((row) => `${row.appliesTo}: ${row.display} (${row.sourceUrl}, checked ${row.checked})`)
      .join("; ");
    lines.push(`- [${page.h1}](${absoluteUrl(`/${page.slug}`)}): ${sourced}.`);
  }
  lines.push("");
  // Translated pages, by language. Same tools, same numbers.
  for (const locale of FOREIGN_LOCALES) {
    lines.push(`## ${LOCALE_INFO[locale].name}`, "");
    for (const local of [...CONTENT[locale].tools, ...CONTENT[locale].limitPages]) {
      lines.push(`- [${local.h1}](${absoluteUrl(`/${locale}/${local.localSlug}`)}): ${local.shortAnswer}`);
    }
    lines.push("");
  }
  lines.push(
    "## Optional",
    "",
    `- [About](${absoluteUrl("/about")}): how the tools work and the open source code they use`,
    `- [Privacy](${absoluteUrl("/privacy")}): what runs in the browser, analytics and cookies`,
    `- [Advertise](${absoluteUrl("/advertise")}): fixed-price 30 and 7 day sponsor slots with live visitor counts`,
    "",
  );
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

// Audits the translated pages in lib/i18n/content for the same SEO and copy
// rules as the English registry. Run with: npm run audit:i18n
import { getTool } from "../.audit/tools.js";
import { getLimitPage } from "../.audit/limitPages.js";
import { CONTENT } from "../.audit/i18n/content/index.js";

const problems = [];
const problem = (where, text) => problems.push(`${where}: ${text}`);
// Lowercase, accents removed, punctuation to spaces.
const norm = (text) =>
  text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const hasWords = (text, keyword) => norm(keyword).split(" ").every((word) => ` ${norm(text)} `.includes(` ${word} `) || norm(text).includes(word));
const DASH = /[–—]/;

function checkText(where, value) {
  if (typeof value === "string") {
    if (DASH.test(value)) problem(where, "has an em or en dash");
    if (value.includes("!")) problem(where, "has an exclamation mark");
  } else if (Array.isArray(value)) value.forEach((item, i) => checkText(`${where}[${i}]`, item));
  else if (value && typeof value === "object") for (const [k, v] of Object.entries(value)) checkText(`${where}.${k}`, v);
}

for (const [locale, content] of Object.entries(CONTENT)) {
  checkText(`${locale}.home`, content.home);
  const keywords = new Map();
  const seen = { title: new Map(), metaDescription: new Map(), localSlug: new Map() };
  const pages = [...content.tools.map((t) => ["tool", t]), ...content.limitPages.map((p) => ["limit", p])];
  for (const [kind, page] of pages) {
    const where = `${locale}/${page.localSlug}`;
    checkText(where, page);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(page.localSlug)) problem(where, "slug is not plain lowercase words");
    const key = norm(page.primaryKeyword);
    if (keywords.has(key)) problem(where, `primary keyword shared with ${keywords.get(key)}`);
    keywords.set(key, where);
    for (const field of ["title", "metaDescription", "localSlug"]) {
      const value = norm(page[field]);
      if (seen[field].has(value)) problem(where, `same ${field} as ${seen[field].get(value)}`);
      seen[field].set(value, where);
    }
    for (const field of ["title", "h1", "metaDescription"]) {
      if (!hasWords(page[field], page.primaryKeyword)) problem(where, `${field} misses "${page.primaryKeyword}"`);
    }
    // German addresses spell ä, ö, ü and ß as ae, oe, ue and ss.
    const spelled = page.primaryKeyword
      .toLowerCase()
      .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");
    if (kind === "tool" && !hasWords(page.localSlug.replace(/-/g, " "), spelled)) {
      problem(where, "slug does not carry the primary keyword");
    }
    if (page.title.length > 65) problem(where, `title is ${page.title.length} characters`);
    if (page.metaDescription.length < 110 || page.metaDescription.length > 165) {
      problem(where, `metaDescription is ${page.metaDescription.length} characters`);
    }
    if (kind === "tool") {
      const tool = getTool(page.slug);
      if (!tool) { problem(where, `no English tool ${page.slug}`); continue; }
      if (!norm(page.shortAnswer).includes(norm(page.actionLabel))) {
        problem(where, `shortAnswer does not name the button "${page.actionLabel}"`);
      }
      if (page.blurb.length > 56) problem(where, `blurb is ${page.blurb.length} characters`);
      if (page.howItWorks.length !== tool.howItWorks.length) problem(where, "howItWorks count differs from English");
      if (page.facts.length !== tool.facts.length) problem(where, "facts count differs from English");
      if (page.faqs.length !== tool.faqs.length) problem(where, "faqs count differs from English");
      if (page.strip.length !== 3) problem(where, "strip must have 3 tiles");
      page.facts.forEach((fact, i) => {
        if ((fact.sourceUrl ?? "") !== (tool.facts[i].sourceUrl ?? "")) problem(where, `fact ${i + 1} source differs from English`);
      });
      for (const option of tool.options ?? []) {
        const local = page.options?.[option.id];
        if (!local) { problem(where, `option ${option.id} is not translated`); continue; }
        for (const choice of option.choices ?? []) {
          if (!local.choices?.[choice.value]) problem(where, `choice ${option.id}=${choice.value} is not translated`);
        }
      }
      if (tool.input?.commonMistake && !page.commonMistake) problem(where, "commonMistake is not translated");
    } else {
      const english = getLimitPage(page.slug);
      if (!english) { problem(where, `no English limit page ${page.slug}`); continue; }
      for (const id of english.limitIds) if (!page.rows[id]) problem(where, `row ${id} is not translated`);
      for (const slug of page.toolSlugs) {
        if (!content.tools.some((t) => t.slug === slug)) problem(where, `links ${slug}, which is not translated`);
      }
    }
  }
}

console.log(`Languages: ${Object.keys(CONTENT).length}, pages: ${Object.values(CONTENT).reduce((n, c) => n + c.tools.length + c.limitPages.length, 0)}`);
console.log(`\nProblems (${problems.length}):`);
for (const line of problems) console.log(`- ${line}`);
process.exitCode = problems.length > 0 ? 1 : 0;

import type { Category } from "./tools";

// Types and search used by client components. This file must not import
// the registry itself, or every tool's page text ships in the browser bundle.
export type NavTool = {
  // The address without the leading slash. For a translated tool this
  // includes the language, like "es/comprimir-pdf".
  slug: string;
  name: string;
  blurb: string;
  category: Category;
  keywords: string;
};

export type NavCategory = {
  id: Category;
  label: string;
  tools: NavTool[];
  // False when the category has no page of its own, as in a translated
  // site. Its heading is then plain text.
  linked?: boolean;
};

// Words that must all appear in a tool's name, blurb or keywords.
export function matchTools(list: NavTool[], query: string): NavTool[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return list;
  return list.filter((tool) => {
    const haystack = `${tool.name} ${tool.blurb} ${tool.keywords}`.toLowerCase();
    return words.every((word) => haystack.includes(word));
  });
}

// What each file tool takes, for the homepage drop box.
export type DropTool = {
  slug: string;
  name: string;
  mimePrefixes: string[];
  extensions: string[];
  maxBytes: number;
  multiple: boolean;
};

function takes(tool: DropTool, file: File): boolean {
  const name = file.name.toLowerCase();
  const typeOk =
    (file.type !== "" && tool.mimePrefixes.some((prefix) => file.type.startsWith(prefix))) ||
    tool.extensions.some((extension) => name.endsWith(extension));
  return typeOk && file.size <= tool.maxBytes;
}

// Tools that can open every one of these files. Several files only match
// tools that take several. Tools made for one format come first.
export function toolsForFiles(list: DropTool[], files: File[]): DropTool[] {
  return list
    .filter((tool) => (files.length === 1 || tool.multiple) && files.every((file) => takes(tool, file)))
    .map((tool, index) => ({ tool, index }))
    .sort((a, b) => a.tool.extensions.length - b.tool.extensions.length || a.index - b.index)
    .map(({ tool }) => tool);
}

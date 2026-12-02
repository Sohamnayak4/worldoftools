// Files dropped on the homepage, passed to the tool page the visitor picks.
// Kept in memory only, for one page change in the same tab. Nothing is
// stored or sent anywhere.

let pending: { slug: string; files: File[] } | null = null;

export function handOff(slug: string, files: File[]): void {
  pending = { slug, files };
}

// Returns the files meant for this tool, once. Anything else is dropped.
export function takeHandoff(slug: string): File[] | null {
  const handed = pending;
  pending = null;
  return handed && handed.slug === slug ? handed.files : null;
}

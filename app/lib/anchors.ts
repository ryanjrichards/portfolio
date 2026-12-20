/**
 * Section anchors: the `#id` part of a link that opens a page at one section. Ids come from the
 * heading text, so they read well in a shared URL. Once a page is public, keep an id stable even
 * if the heading changes (posts can pin one with WritingSection.anchor), or old links break.
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Ids for a list of headings, in order, with -2, -3 ... added where two would collide. */
export function uniqueSlugs(headings: string[]): string[] {
  const seen = new Map<string, number>();
  return headings.map((heading) => {
    const base = slugify(heading) || "section";
    const count = (seen.get(base) ?? 0) + 1;
    seen.set(base, count);
    return count === 1 ? base : `${base}-${count}`;
  });
}

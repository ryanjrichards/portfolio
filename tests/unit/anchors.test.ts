import { describe, expect, it } from "vitest";
import { slugify, uniqueSlugs } from "../../app/lib/anchors";
import { getAllPosts, sectionIds } from "../../app/lib/writing";

describe("section anchors", () => {
  it("turn headings into readable ids", () => {
    expect(slugify("Step 0: a fresh snapshot, and a false positive")).toBe("step-0-a-fresh-snapshot-and-a-false-positive");
    expect(slugify("Cars & motorcycles")).toBe("cars-and-motorcycles");
    expect(slugify("Places I've called home")).toBe("places-i-ve-called-home");
  });

  it("never repeat on one page", () => {
    expect(uniqueSlugs(["Notes", "Notes", "Other"])).toEqual(["notes", "notes-2", "other"]);
  });

  it.each(getAllPosts())("gives every section of $slug its own id", (post) => {
    const ids = sectionIds(post);
    expect(ids.every((id) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(id))).toBe(true);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

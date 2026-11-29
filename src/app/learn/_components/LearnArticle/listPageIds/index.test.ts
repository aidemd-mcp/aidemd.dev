import { describe, expect, it } from "vitest";
import copyBySlug from "@/data/learn/copyBySlug";
import listPageIds from ".";

describe("listPageIds", () => {
  const ids = listPageIds(copyBySlug["intent-driven-engineering"]);

  it("includes the section id, the glossary heading and a glossary term id", () => {
    expect(ids).toContain("glossary");
    expect(ids).toContain("intent-spec");
  });

  it("ends with the FAQ and Related heading ids", () => {
    expect(ids.slice(-2)).toEqual(["faq", "related"]);
  });

  it("lists every section id before the FAQ id", () => {
    for (const section of copyBySlug["intent-driven-engineering"].sections) {
      expect(ids.indexOf(section.id)).toBeGreaterThanOrEqual(0);
      expect(ids.indexOf(section.id)).toBeLessThan(ids.indexOf("faq"));
    }
  });
});

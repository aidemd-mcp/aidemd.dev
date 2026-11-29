import { describe, expect, it } from "vitest";
import copyBySlug from "@/data/learn/copyBySlug";
import templateLabels from "@/data/learn/templateLabels";
import listContents from ".";

describe("listContents", () => {
  it("ends with the FAQ then Related on a record with FAQ items", () => {
    const contents = listContents(copyBySlug["open-source-agentic-sdlc-framework"]);
    expect(contents.slice(-2)).toEqual([
      { id: templateLabels.faqId, heading: templateLabels.faqHeading },
      { id: templateLabels.relatedId, heading: templateLabels.relatedHeading },
    ]);
  });

  it("has no FAQ entry on a record without FAQ items and ends with Related", () => {
    const contents = listContents(copyBySlug["spec-kit-alternatives"]);
    expect(contents.map((entry) => entry.id)).not.toContain(templateLabels.faqId);
    expect(contents[contents.length - 1]).toEqual({
      id: templateLabels.relatedId,
      heading: templateLabels.relatedHeading,
    });
  });

  it("lists every record section first, in record order", () => {
    const copy = copyBySlug["intent-driven-engineering"];
    const contents = listContents(copy);
    expect(contents.slice(0, copy.sections.length)).toEqual(
      copy.sections.map(({ id, heading }) => ({ id, heading })),
    );
  });
});

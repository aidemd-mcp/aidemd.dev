import { describe, it, expect } from "vitest";
import splitReviewMarkers from "./index";

describe("splitReviewMarkers", () => {
  it.each([
    {
      name: "no marker is one text piece",
      input: "Plain sentence with no marker.",
      pieces: [{ kind: "text", text: "Plain sentence with no marker." }],
    },
    {
      name: "a lone [VERIFY]",
      input: "[VERIFY]",
      pieces: [{ kind: "marker", text: "[VERIFY]" }],
    },
    {
      name: "[NEEDS COLLECTION] at the start of a list item",
      input: "BMAD-METHOD: [NEEDS COLLECTION] how its own users…",
      pieces: [
        { kind: "text", text: "BMAD-METHOD: " },
        { kind: "marker", text: "[NEEDS COLLECTION]" },
        { kind: "text", text: " how its own users…" },
      ],
    },
    {
      name: "a [VERIFY] marker with a note",
      input: "[VERIFY: exact Gartner document and date]",
      pieces: [{ kind: "marker", text: "[VERIFY: exact Gartner document and date]" }],
    },
    {
      name: "a [NEEDS COLLECTION] marker with a note",
      input: "[NEEDS COLLECTION: review time per feature under each approach.]",
      pieces: [
        {
          kind: "marker",
          text: "[NEEDS COLLECTION: review time per feature under each approach.]",
        },
      ],
    },
    {
      name: "two markers in one string",
      input: "A [VERIFY] then B [NEEDS COLLECTION: note] end",
      pieces: [
        { kind: "text", text: "A " },
        { kind: "marker", text: "[VERIFY]" },
        { kind: "text", text: " then B " },
        { kind: "marker", text: "[NEEDS COLLECTION: note]" },
        { kind: "text", text: " end" },
      ],
    },
    {
      name: "a marker at the end",
      input: "None found. [NEEDS COLLECTION]",
      pieces: [
        { kind: "text", text: "None found. " },
        { kind: "marker", text: "[NEEDS COLLECTION]" },
      ],
    },
    {
      name: "a bracketed non-marker stays text",
      input: "[draft]",
      pieces: [{ kind: "text", text: "[draft]" }],
    },
  ])("$name", ({ input, pieces }) => {
    const result = splitReviewMarkers(input);

    expect(result).toEqual(pieces);
    expect(result.map((piece) => piece.text).join("")).toBe(input);
  });
});

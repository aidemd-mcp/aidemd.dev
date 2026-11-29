import { describe, expect, it } from "vitest";
import assignQuestionIds from ".";

describe("assignQuestionIds", () => {
  it.each([
    ["What is intent-driven engineering?", "what-is-intent-driven-engineering"],
    [
      "Is intent-driven AIDE open source, and under what license?",
      "is-intent-driven-aide-open-source-and-under-what-license",
    ],
    ["???", "section"],
  ])("slugs %s", (question, expected) => {
    expect(assignQuestionIds({ questions: [question], takenIds: [] })).toEqual([expected]);
  });

  it("adds -2 when the slug is already taken on the page", () => {
    expect(assignQuestionIds({ questions: ["Glossary"], takenIds: ["glossary"] })).toEqual([
      "glossary-2",
    ]);
  });

  it("de-duplicates identical questions against each other", () => {
    expect(assignQuestionIds({ questions: ["x", "x", "x"], takenIds: [] })).toEqual([
      "x",
      "x-2",
      "x-3",
    ]);
  });
});

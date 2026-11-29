import { describe, expect, it } from "vitest";
import copyBySlug from "@/data/learn/copyBySlug";
import type { ComparisonTable } from "@/types/learn";
import findNumericColumns from ".";

function makeTable(overrides: Partial<ComparisonTable> = {}): ComparisonTable {
  return {
    caption: "Caption",
    columns: ["Tool", "Value"],
    rows: [{ cells: [{ text: "Alpha" }, { text: "unknown" }] }],
    ...overrides,
  };
}

describe("findNumericColumns", () => {
  it("flags only the GitHub stars column of the spec-kit record", () => {
    expect(findNumericColumns(copyBySlug["spec-kit-alternatives"].comparison!)).toEqual([
      false,
      false,
      false,
      false,
      true,
      false,
    ]);
  });

  it("flags no column of the spec-driven record", () => {
    const table = copyBySlug["spec-driven-vs-intent-driven-development"].comparison!;
    expect(findNumericColumns(table)).toEqual(table.columns.map(() => false));
  });

  it("does not flag a column of only unknown cells", () => {
    expect(findNumericColumns(makeTable())).toEqual([false, false]);
  });

  it("flags a column of dated counts mixed with unknown", () => {
    const table = makeTable({
      rows: [
        { cells: [{ text: "A" }, { text: "1,000", asOf: "2026-11-25" }] },
        { cells: [{ text: "B" }, { text: "unknown" }] },
      ],
    });
    expect(findNumericColumns(table)).toEqual([false, true]);
  });
});

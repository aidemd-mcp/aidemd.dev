import { describe, expect, it } from "vitest";
import type { SitePage } from "@/types/sitePage";
import pickNewestModified from ".";

function makePage(modified?: string): SitePage {
  return {
    urlPath: "/learn/example/",
    title: "Example",
    description: "Example page.",
    kind: "learn",
    ogImage: "/og/learn/example.png",
    breadcrumb: [],
    modified,
  };
}

describe("pickNewestModified", () => {
  it("compares dates as instants, not strings", () => {
    const earlierInLaterOffset = "2026-11-28T01:00:00+00:00";
    const newerInstant = "2026-11-27T20:10:23-07:00";
    expect(
      pickNewestModified([makePage(earlierInLaterOffset), makePage(newerInstant)]),
    ).toBe(newerInstant);
  });

  it("returns the winning page's own string", () => {
    expect(
      pickNewestModified([
        makePage("2026-11-25T10:00:00-05:00"),
        makePage("2026-11-26T10:00:00-05:00"),
      ]),
    ).toBe("2026-11-26T10:00:00-05:00");
  });

  it("skips undated pages", () => {
    expect(
      pickNewestModified([makePage(), makePage("2026-11-25T10:00:00-05:00"), makePage()]),
    ).toBe("2026-11-25T10:00:00-05:00");
  });

  it("returns undefined when no page has a date", () => {
    expect(pickNewestModified([makePage(), makePage()])).toBeUndefined();
  });

  it("returns undefined for no pages", () => {
    expect(pickNewestModified([])).toBeUndefined();
  });
});

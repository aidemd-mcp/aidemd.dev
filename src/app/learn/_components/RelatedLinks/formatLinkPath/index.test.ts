import { describe, expect, it } from "vitest";
import formatLinkPath from ".";

describe("formatLinkPath", () => {
  it.each([
    ["/learn/spec-kit-alternatives/", "/learn/spec-kit-alternatives/"],
    ["/docs/", "/docs/"],
    ["https://github.com/aidemd-mcp/aidemd-mcp", "github.com/aidemd-mcp/aidemd-mcp"],
    ["http://example.com/a", "example.com/a"],
  ])("formats %s", (href, expected) => {
    expect(formatLinkPath(href)).toBe(expected);
  });
});

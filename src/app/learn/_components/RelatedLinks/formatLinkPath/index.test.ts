import { describe, expect, it } from "vitest";
import formatLinkPath from ".";

describe("formatLinkPath", () => {
  it.each([
    ["/learn/spec-kit-alternatives/", "/learn/spec-kit-alternatives/"],
    ["/docs/", "/docs/"],
    ["https://github.com/aidemd-mcp/server", "github.com/aidemd-mcp/server"],
    ["http://example.com/a", "example.com/a"],
  ])("formats %s", (href, expected) => {
    expect(formatLinkPath(href)).toBe(expected);
  });
});

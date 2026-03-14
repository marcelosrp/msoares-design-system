import { describe, it, expect } from "vitest";
import { cn, twMerge, twJoin } from "./cn";

describe("cn()", () => {
  it("joins multiple class names", () => {
    expect(cn("px-4", "py-2")).toBe("px-4 py-2");
  });

  it("filters out falsy values", () => {
    expect(cn("px-4", false && "hidden", null, undefined, "py-2")).toBe(
      "px-4 py-2",
    );
  });

  it("resolves Tailwind conflicts (last wins)", () => {
    expect(cn("px-4", "px-6")).toBe("px-6");
  });

  it("merges non-conflicting classes", () => {
    expect(cn("px-4 text-sm", "py-2 font-bold")).toBe(
      "px-4 text-sm py-2 font-bold",
    );
  });

  it("returns empty string for no arguments", () => {
    expect(cn()).toBe("");
  });
});

describe("re-exports", () => {
  it("exports twMerge", () => {
    expect(typeof twMerge).toBe("function");
  });

  it("exports twJoin", () => {
    expect(typeof twJoin).toBe("function");
  });
});

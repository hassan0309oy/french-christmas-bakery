import { describe, expect, it } from "vitest";
import { canDismissEntry, ENTRY_ANIMATION_MS } from "@/lib/entry-animation";
describe("Entry animation", () => {
  it("lasts exactly two seconds", () => expect(ENTRY_ANIMATION_MS).toBe(2000));
  it("cannot be dismissed before completion", () => expect(canDismissEntry(1999)).toBe(false));
  it("can be dismissed once two seconds have elapsed", () =>
    expect(canDismissEntry(2000)).toBe(true));
});

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { OfferModal } from "@/components/EntryAnimation";
import { PROMOTION_START } from "@/lib/shop-rules";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});
describe("Entry dismissal", () => {
  it("ignores a click before two seconds and dismisses on any click afterward", () => {
    vi.useFakeTimers();
    render(<OfferModal lang="fr" now={PROMOTION_START} />);
    fireEvent.load(screen.getByRole("img"));
    const button = screen.getByRole("button");
    act(() => {
      vi.advanceTimersByTime(1999);
    });
    fireEvent.click(button);
    expect(screen.queryByRole("dialog")).not.toBeNull();
    act(() => {
      vi.advanceTimersByTime(1);
    });
    fireEvent.click(button);
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.body.style.overflow).toBe("");
  });
  it("starts the timer when the image was already loaded before hydration", () => {
    vi.useFakeTimers();
    vi.spyOn(HTMLImageElement.prototype, "complete", "get").mockReturnValue(true);
    vi.spyOn(HTMLImageElement.prototype, "naturalWidth", "get").mockReturnValue(1024);
    render(<OfferModal lang="fr" now={PROMOTION_START} />);
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    fireEvent.click(screen.getByRole("button"));
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});

import { StrictMode } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Hero } from "./Hero";

vi.mock("./BookingForm", () => ({ BookingForm: () => <input aria-label="Test pickup" /> }));

let reduced = false;
let hidden = false;
let motionChange: (() => void) | undefined;

beforeEach(() => {
  vi.useFakeTimers();
  reduced = false;
  hidden = false;
  motionChange = undefined;
  vi.stubGlobal("matchMedia", () => ({
    get matches() {
      return reduced;
    },
    addEventListener: (_event: string, callback: () => void) => {
      motionChange = callback;
    },
    removeEventListener: vi.fn(),
  }));
  vi.spyOn(document, "hidden", "get").mockImplementation(() => hidden);
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const advance = (ms: number) => act(() => vi.advanceTimersByTime(ms));
const current = () =>
  screen.getByRole("button", { name: /^Show slide/, current: true }).getAttribute("aria-label");

describe("Homepage hero autoplay", () => {
  it("starts automatically, advances every 15 seconds and loops with a stationary form", () => {
    render(
      <StrictMode>
        <Hero />
      </StrictMode>,
    );
    const pickup = screen.getByLabelText("Test pickup");
    fireEvent.change(pickup, { target: { value: "Paris CDG" } });
    for (const slide of [2, 3, 4, 5, 1]) {
      const before = current();
      advance(14999);
      expect(current()).toBe(before);
      advance(1);
      expect(current()).toContain(`Show slide ${slide}:`);
      expect(screen.getByLabelText("Test pickup")).toBe(pickup);
      expect(pickup).toHaveValue("Paris CDG");
    }
  });

  it("restarts the full countdown after arrows and the already-active indicator, despite focus or hover", () => {
    render(<Hero />);
    advance(10000);
    const next = screen.getByRole("button", { name: "Next slide" });
    fireEvent.pointerEnter(next.parentElement!);
    fireEvent.focus(next);
    fireEvent.click(next);
    advance(14999);
    expect(current()).toContain("Show slide 2:");
    advance(1);
    expect(current()).toContain("Show slide 3:");
    advance(10000);
    fireEvent.click(screen.getByRole("button", { name: /^Show slide 3:/ }));
    advance(14999);
    expect(current()).toContain("Show slide 3:");
    advance(1);
    expect(current()).toContain("Show slide 4:");
    fireEvent.click(screen.getByRole("button", { name: "Previous slide" }));
    advance(15000);
    expect(current()).toContain("Show slide 4:");
  });

  it("preserves explicit pause through manual navigation and resumes only on play", () => {
    render(<Hero />);
    fireEvent.click(screen.getByRole("button", { name: "Pause slideshow" }));
    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
    advance(80000);
    expect(current()).toContain("Show slide 2:");
    fireEvent.click(screen.getByRole("button", { name: "Play slideshow" }));
    advance(14999);
    expect(current()).toContain("Show slide 2:");
    advance(1);
    expect(current()).toContain("Show slide 3:");
  });

  it("respects reduced motion on load and when the preference changes", () => {
    reduced = true;
    render(<Hero />);
    advance(80000);
    expect(current()).toContain("Show slide 1:");
    expect(screen.getByRole("button", { name: "Slideshow autoplay disabled" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
    expect(current()).toContain("Show slide 2:");
    act(() => {
      reduced = false;
      motionChange?.();
    });
    advance(15000);
    expect(current()).toContain("Show slide 3:");
    act(() => {
      reduced = true;
      motionChange?.();
    });
    advance(80000);
    expect(current()).toContain("Show slide 3:");
  });

  it("suspends in hidden tabs, resumes with a full countdown and cleans up on unmount", () => {
    hidden = true;
    const view = render(<Hero />);
    advance(80000);
    expect(current()).toContain("Show slide 1:");
    act(() => {
      hidden = false;
      document.dispatchEvent(new Event("visibilitychange"));
    });
    advance(15000);
    expect(current()).toContain("Show slide 2:");
    fireEvent.click(screen.getByRole("button", { name: "Pause slideshow" }));
    act(() => {
      hidden = true;
      document.dispatchEvent(new Event("visibilitychange"));
    });
    act(() => {
      hidden = false;
      document.dispatchEvent(new Event("visibilitychange"));
    });
    advance(80000);
    expect(current()).toContain("Show slide 2:");
    view.unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});

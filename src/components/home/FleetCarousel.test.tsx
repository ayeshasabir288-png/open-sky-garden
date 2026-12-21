import { StrictMode } from "react";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Fleet, FLEET_INTERVAL, FLEET_VEHICLES } from "./FleetCarousel";

let reduced = false;
let hidden = false;

beforeEach(() => {
  vi.useFakeTimers();
  reduced = false;
  hidden = false;
  vi.stubGlobal("matchMedia", () => ({
    get matches() {
      return reduced;
    },
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
  // No IntersectionObserver in this environment: the carousel treats itself as in view.
  vi.stubGlobal("IntersectionObserver", undefined);
  vi.spyOn(document, "hidden", "get").mockImplementation(() => hidden);
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const mount = () =>
  render(
    <StrictMode>
      <Fleet />
    </StrictMode>,
  );
const advance = (ms: number) => act(() => vi.advanceTimersByTime(ms));
const position = () =>
  screen
    .getByRole("button", { name: /^Show vehicles from/, current: true })
    .getAttribute("aria-label");

describe("Homepage fleet", () => {
  it("lists the five approved categories with their approved capacities", () => {
    mount();
    const expected = [
      ["Standard Sedan", "Mercedes E-Class or similar", "Up to 3 passengers", "Up to 2 suitcases"],
      ["Executive Sedan", "BMW 5 Series or similar", "Up to 3 passengers", "Up to 2 suitcases"],
      ["Luxury VIP", "Mercedes S-Class or similar", "Up to 3 passengers", "Up to 2 suitcases"],
      ["MPV", "Mercedes V-Class or similar", "Up to 7 passengers", "Up to 6 suitcases"],
      [
        "Minibus",
        "Mercedes Sprinter or similar",
        "8–16 passengers",
        "Suitcases depend on vehicle configuration",
      ],
    ];
    const headings = screen.getAllByRole("heading", { level: 3 });
    expect(headings.map((h) => h.textContent)).toEqual(expected.map((e) => e[0]));
    expect(FLEET_VEHICLES).toHaveLength(5);
    expected.forEach((row, i) => {
      const card = headings[i]?.closest("article");
      expect(card).not.toBeNull();
      for (const text of row.slice(1))
        expect(within(card as HTMLElement).getByText(text)).toBeTruthy();
      expect(
        within(card as HTMLElement).getByRole("link", { name: `Book This Vehicle: ${row[0]}` }),
      ).toHaveAttribute("href", "#book");
    });
  });

  it("advances one card every 10 seconds and loops", () => {
    expect(FLEET_INTERVAL).toBe(10000);
    mount();
    for (const next of [2, 3, 4, 5, 1]) {
      const before = position();
      advance(9999);
      expect(position()).toBe(before);
      advance(1);
      expect(position()).toContain(`position ${next} of 5`);
    }
  });

  it("restarts the countdown after manual navigation", () => {
    mount();
    advance(7000);
    fireEvent.click(screen.getByRole("button", { name: "Next vehicle" }));
    expect(position()).toContain("position 2 of 5");
    advance(9999);
    expect(position()).toContain("position 2 of 5");
    advance(1);
    expect(position()).toContain("position 3 of 5");
  });

  it("pauses on hover, on the pause button and while the tab is hidden", () => {
    mount();
    const region = screen.getByRole("group", { name: "Vehicle categories" });
    fireEvent.pointerEnter(region, { pointerType: "mouse" });
    advance(30000);
    expect(position()).toContain("position 1 of 5");
    fireEvent.pointerLeave(region);
    advance(10000);
    expect(position()).toContain("position 2 of 5");

    fireEvent.click(screen.getByRole("button", { name: "Pause fleet carousel" }));
    advance(30000);
    expect(position()).toContain("position 2 of 5");
    fireEvent.click(screen.getByRole("button", { name: "Play fleet carousel" }));

    hidden = true;
    act(() => void document.dispatchEvent(new Event("visibilitychange")));
    advance(30000);
    expect(position()).toContain("position 2 of 5");
    hidden = false;
    act(() => void document.dispatchEvent(new Event("visibilitychange")));
    advance(10000);
    expect(position()).toContain("position 3 of 5");
  });

  it("does not start for visitors who prefer reduced motion", () => {
    reduced = true;
    mount();
    advance(60000);
    expect(position()).toContain("position 1 of 5");
    expect(screen.getByRole("button", { name: "Play fleet carousel" })).toBeTruthy();
  });
});

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AirportHeroVideo } from "./AirportHeroVideo";

let reduced = false;
let hidden = false;
let motionChange: (() => void) | undefined;
let intersection: ((entries: { isIntersecting: boolean }[]) => void) | undefined;
let play: ReturnType<typeof vi.spyOn>;
let pause: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  reduced = false;
  hidden = false;
  motionChange = undefined;
  intersection = undefined;
  vi.stubGlobal("matchMedia", () => ({
    get matches() {
      return reduced;
    },
    addEventListener: (_: string, callback: () => void) => {
      motionChange = callback;
    },
    removeEventListener: vi.fn(),
  }));
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: typeof intersection) {
        intersection = callback;
      }
      observe() {}
      disconnect() {}
    },
  );
  vi.spyOn(document, "hidden", "get").mockImplementation(() => hidden);
  play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
  pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const mount = () => render(<AirportHeroVideo src="/airport.mp4" poster="/airport.webp" />);

describe("Airport background playback", () => {
  it("starts muted, loops, and preserves explicit pause through visibility changes", () => {
    mount();
    const video = screen.getByTestId("airport-hero-video") as HTMLVideoElement;
    expect(video.muted).toBe(true);
    expect(video.loop).toBe(true);
    expect(play).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Pause airport animation" }));
    const calls = play.mock.calls.length;
    act(() => {
      hidden = true;
      document.dispatchEvent(new Event("visibilitychange"));
    });
    act(() => {
      hidden = false;
      document.dispatchEvent(new Event("visibilitychange"));
    });
    expect(play.mock.calls.length).toBe(calls);
    fireEvent.click(screen.getByRole("button", { name: "Play airport animation" }));
    expect(play.mock.calls.length).toBeGreaterThan(calls);
    expect(pause).toHaveBeenCalled();
  });

  it("fetches no video under reduced motion and responds to preference changes", () => {
    reduced = true;
    mount();
    expect(screen.queryByTestId("airport-hero-video")).toBeNull();
    expect(play).not.toHaveBeenCalled();
    act(() => {
      reduced = false;
      motionChange?.();
    });
    expect(screen.getByTestId("airport-hero-video")).toHaveAttribute("src", "/airport.mp4");
    act(() => {
      reduced = true;
      motionChange?.();
    });
    expect(screen.queryByTestId("airport-hero-video")).toBeNull();
    expect(pause).toHaveBeenCalled();
  });

  it("suspends offscreen and retains the static fallback when media fails", () => {
    mount();
    act(() => {
      intersection?.([{ isIntersecting: false }]);
    });
    const calls = play.mock.calls.length;
    expect(pause).toHaveBeenCalled();
    act(() => {
      intersection?.([{ isIntersecting: true }]);
    });
    expect(play.mock.calls.length).toBeGreaterThan(calls);
    fireEvent.error(screen.getByTestId("airport-hero-video"));
    expect(screen.queryByTestId("airport-hero-video")).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("keeps video unfetched for data-saving visitors", () => {
    vi.stubGlobal("navigator", {
      connection: Object.assign(new EventTarget(), { saveData: true }),
    });
    mount();
    expect(screen.queryByTestId("airport-hero-video")).toBeNull();
    expect(play).not.toHaveBeenCalled();
  });

  it("offers manual play when the browser blocks autoplay", async () => {
    play.mockRejectedValueOnce(new Error("Autoplay blocked"));
    await act(async () => {
      mount();
    });
    expect(screen.getByRole("button", { name: "Play airport animation" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Play airport animation" }));
    expect(play).toHaveBeenCalledTimes(2);
  });
});

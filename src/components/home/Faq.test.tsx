import type { ReactNode } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Faq, FAQS } from "./Closing";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children, ...rest }: { to: string; children: ReactNode }) => (
    <a href={to} {...rest}>
      {children}
    </a>
  ),
}));

afterEach(cleanup);

const expanded = () =>
  screen.getAllByRole("button").filter((b) => b.getAttribute("aria-expanded") === "true");

describe("Homepage FAQ accordion", () => {
  it("shows twelve questions with every answer in the page and only the first expanded", () => {
    render(<Faq />);
    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(12);
    expect(expanded()).toEqual([buttons[0]]);
    for (const f of FAQS) {
      const button = screen.getByRole("button", { name: f.q });
      const panel = document.getElementById(button.getAttribute("aria-controls") ?? "");
      expect(panel?.textContent).toBe(f.a);
    }
  });

  it("keeps one question open at a time and lets the open one be closed", () => {
    render(<Faq />);
    const buttons = screen.getAllByRole("button");
    fireEvent.click(buttons[4]!);
    expect(expanded()).toEqual([buttons[4]]);
    fireEvent.click(buttons[4]!);
    expect(expanded()).toEqual([]);
  });
});

import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { AirportsDirectory } from "./AirportsDirectory";
import { AIRPORTS } from "@/lib/airports";
import { DIRECTORY_COUNTRIES, DIRECTORY_FAQS, directoryHead } from "@/lib/airports/directory";
import { filterAirports } from "@/lib/airports/types";

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to,
    hash,
    params,
    children,
    ...props
  }: {
    to: string;
    hash?: string;
    params?: { slug: string };
    children: ReactNode;
  }) => (
    <a href={to.replace("$slug", params?.slug ?? "") + (hash ? `#${hash}` : "")} {...props}>
      {children}
    </a>
  ),
}));
vi.mock("@/components/home/SiteHeader", () => ({ SiteHeader: () => null }));
vi.mock("@/components/home/Closing", () => ({ SiteFooter: () => null }));
vi.mock("./AirportHeroVideo", () => ({ AirportHeroVideo: () => null }));
vi.mock("@/components/home/primitives", () => ({
  Reveal: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Eyebrow: ({ children }: { children: ReactNode }) => <p>{children}</p>,
}));
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("Complete Airports directory", () => {
  it("searches airport name, IATA, city and country using existing records", () => {
    for (const [query, code] of [
      ["Schiphol", "AMS"],
      ["LHR", "LHR"],
      ["Barcelona", "BCN"],
      ["Italy", "FCO"],
    ]) {
      expect(filterAirports(AIRPORTS, query ?? "", "All countries").map((a) => a.code)).toEqual([
        code,
      ]);
    }
    expect(filterAirports(AIRPORTS, "LHR", "Germany")).toEqual([]);
  });
  it("keeps six guides and derives country counts from them", () => {
    expect(DIRECTORY_COUNTRIES.map((c) => c.name)).toEqual([
      "Germany",
      "Netherlands",
      "France",
      "Spain",
      "Italy",
      "United Kingdom",
    ]);
    expect(DIRECTORY_COUNTRIES.every((c) => c.count === 1)).toBe(true);
    render(<AirportsDirectory />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    for (const a of AIRPORTS)
      expect(
        screen.getByRole("link", {
          name: `Explore Airport: ${a.code === "AMS" ? "Amsterdam Schiphol Airport" : a.code === "CDG" ? "Paris Charles de Gaulle Airport" : a.code === "BCN" ? "Barcelona El Prat Airport" : a.code === "FCO" ? "Rome Fiumicino Airport" : a.name}`,
        }),
      ).toHaveAttribute("href", `/airports/${a.slug}/`);
  });
  it("combines filters, shows an empty state and resets all filters", () => {
    render(<AirportsDirectory />);
    fireEvent.change(screen.getByLabelText("Search airports"), { target: { value: "LHR" } });
    expect(screen.getByRole("status")).toHaveTextContent("1 airport");
    fireEvent.change(screen.getByLabelText("Country"), { target: { value: "Germany" } });
    expect(screen.getByRole("status")).toHaveTextContent("0 airports in Germany");
    expect(screen.getByRole("heading", { name: "No matching airports" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Show all airports" }));
    expect(screen.getByLabelText("Country")).toHaveValue("All countries");
    expect(screen.getByLabelText("Search airports")).toHaveValue("");
    expect(screen.getByRole("status")).toHaveTextContent("6 airports");
  });
  it("country cards reset the query and filter the directory", () => {
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    Object.defineProperty(Element.prototype, "scrollIntoView", {
      configurable: true,
      value: vi.fn(),
    });
    render(<AirportsDirectory />);
    fireEvent.change(screen.getByLabelText("Search airports"), { target: { value: "LHR" } });
    fireEvent.click(screen.getByRole("button", { name: "Explore Airports in Germany" }));
    expect(screen.getByLabelText("Search airports")).toHaveValue("");
    expect(screen.getByLabelText("Country")).toHaveValue("Germany");
    expect(screen.getByRole("status")).toHaveTextContent("1 airport in Germany");
  });
  it("FAQ structured data matches all twelve visible answers exactly", () => {
    render(<AirportsDirectory />);
    const graph = JSON.parse(
      directoryHead("https://example.org/airport.webp").scripts[0]!.children,
    )["@graph"];
    const faq = graph.find((item: Record<string, unknown>) => item["@type"] === "FAQPage");
    expect(faq.mainEntity).toHaveLength(12);
    DIRECTORY_FAQS.forEach((f, index) => {
      expect(faq.mainEntity[index].name).toBe(f.q);
      expect(faq.mainEntity[index].acceptedAnswer.text).toBe(f.a);
      expect(screen.getByText(f.q)).toBeTruthy();
      expect(screen.getByText(f.a)).toBeTruthy();
    });
    const fleet = screen.getByRole("region", { name: "Airport taxi fleet" });
    expect(within(fleet).getAllByRole("heading", { level: 3 })).toHaveLength(5);
  });
});

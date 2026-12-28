import { describe, expect, it } from "vitest";
import { AIRPORTS } from "./index";
import { frankfurt } from "./frankfurt";
import { airportHead } from "./seo";
import { frankfurtFaqs } from "./frankfurtLanding";

describe("Frankfurt service page metadata and preview rules", () => {
  it("keeps Frankfurt preview-only and matches its FAQ structured data to the visible record", () => {
    const head = airportHead(frankfurt);
    expect(head.meta).toContainEqual({ name: "robots", content: "noindex, nofollow" });
    expect(head.links).toEqual([
      {
        rel: "canonical",
        href: "https://europeairporttaxi.com/airports/frankfurt-airport-transfer/",
      },
    ]);
    const graph = JSON.parse(head.scripts[0]!.children)["@graph"];
    const faq = graph.find((item: { "@type": string }) => item["@type"] === "FAQPage");
    expect(
      faq.mainEntity.map((item: { name: string; acceptedAnswer: { text: string } }) => ({
        q: item.name,
        a: item.acceptedAnswer.text,
      })),
    ).toEqual(frankfurtFaqs(frankfurt));
    expect(
      frankfurtFaqs(frankfurt).find(
        (item) => item.q === "Are online booking confirmation and payments available?",
      )?.a,
    ).toContain("does not send an enquiry, reserve a driver, confirm availability or take payment");
    expect(
      frankfurtFaqs(frankfurt).find((item) => item.q === "What happens if my flight is delayed?")
        ?.a,
    ).toContain("planned features, not operational services");
  });
  it("preserves every original Frankfurt FAQ", () => {
    expect(frankfurtFaqs(frankfurt).slice(-frankfurt.faqs.length)).toEqual(frankfurt.faqs);
  });
  it("keeps generic metadata and structured data for guides without dedicated landing pages", () => {
    const sample = { ...frankfurt, code: "XYZ", slug: "sample-airport-transfer" };
    for (const airport of [
      sample,
      ...AIRPORTS.filter((item) => !["FRA", "CDG", "AMS", "BCN", "FCO", "LHR"].includes(item.code)),
    ]) {
      const head = airportHead(airport);
      expect(head.meta[0]).toEqual({
        title: `${airport.shortName} Airport Transfers (${airport.code}) | Europe Airport Taxi`,
      });
      expect(head.meta[1]).toEqual({ name: "description", content: airport.description });
      expect(
        JSON.parse(head.scripts[0]!.children)["@graph"].map(
          (item: { "@type": string }) => item["@type"],
        ),
      ).toEqual(["WebPage", "BreadcrumbList"]);
    }
  });
});

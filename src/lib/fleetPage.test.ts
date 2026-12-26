import { describe, it, expect } from "vitest";
import { FLEET_SHOWCASES, FLEET_FAQS, FLEET_URL, fleetHead } from "./fleetPage";

describe("Fleet category requirements", () => {
  it("preserves the five approved passenger and luggage capacities", () => {
    expect(FLEET_SHOWCASES.map((v) => [v.category, v.passengers, v.luggage])).toEqual([
      ["Standard Sedan", "Up to 3 passengers", "Up to 2 suitcases"],
      ["Executive Sedan", "Up to 3 passengers", "Up to 2 suitcases"],
      ["Luxury VIP", "Up to 3 passengers", "Up to 2 suitcases"],
      ["Premium MPV", "Up to 7 passengers", "Up to 6 suitcases"],
      ["Premium Minibus", "8–16 passengers", "Suitcases depend on vehicle configuration"],
    ]);
  });
  it("keeps staging protected and uses the production canonical", () => {
    const head = fleetHead("https://example.com/s-class.webp");
    expect(head.meta).toContainEqual({ name: "robots", content: "noindex, nofollow" });
    expect(head.links).toEqual([{ rel: "canonical", href: FLEET_URL }]);
    expect(head.meta).toContainEqual({
      property: "og:image",
      content: "https://example.com/s-class.webp",
    });
  });
  it("matches the twelve visible FAQs and category guidance without fabricated offers", () => {
    const graph = JSON.parse(fleetHead("").scripts[0]!.children)["@graph"];
    const faq = graph.find((v: { "@type": string }) => v["@type"] === "FAQPage");
    expect(FLEET_FAQS).toHaveLength(12);
    expect(
      faq.mainEntity.map((v: { name: string; acceptedAnswer: { text: string } }) => ({
        q: v.name,
        a: v.acceptedAnswer.text,
      })),
    ).toEqual(FLEET_FAQS);
    const categories = graph.find((v: { "@type": string }) => v["@type"] === "ItemList");
    expect(categories.itemListElement.map((v: { name: string }) => v.name)).toEqual(
      FLEET_SHOWCASES.map((v) => v.category),
    );
    expect(JSON.stringify(graph)).not.toMatch(/"offers"|"aggregateRating"|"availability"|"price"/);
  });
});

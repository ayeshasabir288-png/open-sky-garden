import { describe, expect, it } from "vitest";
import { heathrow } from "./heathrow";
import { airportHead } from "./seo";
import { destinations, heathrowFaqs } from "./heathrowLanding";
import { heathrowCredits } from "./heathrowPhotos";

describe("Heathrow LHR landing page", () => {
  it("keeps the public canonical, preview protection and breadcrumb trail", () => {
    const head = airportHead(heathrow);
    const title = "Heathrow Airport Taxi | 24/7 Private Transfers";
    const description =
      "Arrange your Heathrow Airport taxi to London hotels, business districts and beyond. Enjoy 24/7 private transfers with premium vehicles.";
    const url = "https://europeairporttaxi.com/airports/london-heathrow-airport-transfer/";
    expect(head.links).toEqual([{ rel: "canonical", href: url }]);
    expect(head.meta).toEqual(
      expect.arrayContaining([
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "robots", content: "noindex, nofollow" },
        { property: "og:url", content: url },
      ]),
    );
    const graph = JSON.parse(head.scripts[0]!.children)["@graph"];
    const hero = "https://europeairporttaxi.com/images/heathrow-lhr/transfer-1920.webp";
    expect(head.meta).toContainEqual({ property: "og:image", content: hero });
    expect(head.meta).toContainEqual({ name: "twitter:image", content: hero });
    expect(graph).toContainEqual(
      expect.objectContaining({
        "@type": "ImageObject",
        contentUrl: hero,
        width: 1920,
        height: 800,
      }),
    );
    expect(graph).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ "@type": "Airport", iataCode: "LHR" }),
        expect.objectContaining({
          "@type": "Service",
          provider: { "@id": "https://europeairporttaxi.com/#organization" },
        }),
      ]),
    );
    expect(graph[0]).toMatchObject({ "@type": "WebPage", url, name: title, description });
    expect(graph[1]).toMatchObject({
      "@type": "BreadcrumbList",
      itemListElement: [{ position: 1 }, { position: 2 }, { position: 3, item: url }],
    });
  });
  it("covers six credited destinations and explains the booking preview", () => {
    expect(new Set(destinations.map(([id]) => id)).size).toBe(6);
    for (const [id] of destinations)
      expect(heathrowCredits.some((photo) => photo.id === "heathrow-lhr-" + id)).toBe(true);
    expect(heathrowFaqs).toHaveLength(12);
    expect(heathrowFaqs[0]?.a).toMatch(/24 hours.*advance booking.*vehicle availability/);
    expect(heathrowFaqs.some(({ a }) => a.includes("no live prices"))).toBe(true);
  });
});

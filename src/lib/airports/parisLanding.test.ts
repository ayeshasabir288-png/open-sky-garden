import { describe, expect, it } from "vitest";
import { paris } from "./paris";
import { airportHead } from "./seo";
import { destinations, parisFaqs } from "./parisLanding";
import { parisCredits } from "./parisPhotos";

describe("Paris CDG landing page", () => {
  it("keeps the public canonical, preview protection and breadcrumb trail", () => {
    const head = airportHead(paris);
    const title = "Paris Airport Taxi | 24/7 Private CDG Transfers";
    const description =
      "Arrange your Paris Airport taxi from Charles de Gaulle (CDG) to hotels, Disneyland Paris and beyond. Enjoy 24/7 private transfers and premium vehicles.";
    const url = "https://europeairporttaxi.com/airports/paris-cdg-airport-transfer/";
    expect(head.links).toContainEqual({ rel: "canonical", href: url });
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
    expect(graph).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ "@type": "Airport", iataCode: "CDG" }),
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
      expect(parisCredits.some((photo) => photo.id === "paris-cdg-" + id)).toBe(true);
    expect(parisFaqs).toHaveLength(12);
    expect(parisFaqs.some(({ a }) => a.includes("no live prices"))).toBe(true);
  });
});

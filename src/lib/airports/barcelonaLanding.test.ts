import { describe, expect, it } from "vitest";
import { barcelona } from "./barcelona";
import { airportHead } from "./seo";
import { destinations, barcelonaFaqs } from "./barcelonaLanding";
import { barcelonaCredits } from "./barcelonaPhotos";

describe("Barcelona BCN landing page", () => {
  it("keeps the public canonical, preview protection and breadcrumb trail", () => {
    const head = airportHead(barcelona);
    const title = "Barcelona Airport Taxi | Private El Prat Transfers";
    const description =
      "Arrange your Barcelona Airport taxi from El Prat (BCN) to hotels, city centre and beyond. Enjoy comfortable private transfers and premium vehicles.";
    const url = "https://europeairporttaxi.com/airports/barcelona-airport-transfer/";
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
    expect(graph).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ "@type": "Airport", iataCode: "BCN" }),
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
      expect(barcelonaCredits.some((photo) => photo.id === "barcelona-bcn-" + id)).toBe(true);
    expect(barcelonaFaqs).toHaveLength(12);
    expect(barcelonaFaqs.some(({ a }) => a.includes("no live prices"))).toBe(true);
  });
});

import { describe, expect, it } from "vitest";
import { rome } from "./rome";
import { airportHead } from "./seo";
import { destinations, romeFaqs } from "./romeLanding";
import { romeCredits } from "./romePhotos";

describe("Rome FCO landing page", () => {
  it("keeps the public canonical, preview protection and breadcrumb trail", () => {
    const head = airportHead(rome);
    const title = "Rome Airport Taxi | 24/7 Private Fiumicino Transfers";
    const description =
      "Arrange your Rome Airport taxi from Fiumicino (FCO) to hotels, cruise ports and beyond. Enjoy 24/7 private transfers and premium vehicles.";
    const url = "https://europeairporttaxi.com/airports/rome-fiumicino-airport-transfer/";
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
    const hero = "https://europeairporttaxi.com/images/rome-fco/transfer-1920.webp";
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
        expect.objectContaining({ "@type": "Airport", iataCode: "FCO" }),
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
      expect(romeCredits.some((photo) => photo.id === "rome-fco-" + id)).toBe(true);
    expect(romeFaqs).toHaveLength(12);
    expect(romeFaqs[0]?.a).toMatch(/24 hours.*advance booking.*vehicle availability/);
    expect(romeFaqs.some(({ a }) => a.includes("no live prices"))).toBe(true);
  });
});

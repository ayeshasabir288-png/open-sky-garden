import { describe, expect, it } from "vitest";
import { CITY_FAQS, CITY_ROUTES, CITY_URL, cityToCityHead } from "./cityToCity";

describe("City-to-City page metadata and honest itinerary records", () => {
  it("keeps staging protected with the exact production canonical", () => {
    const head = cityToCityHead("https://example.com/coastal.jpg");
    expect(head.meta).toContainEqual({ name: "robots", content: "noindex, nofollow" });
    expect(head.links).toEqual([
      { rel: "canonical", href: "https://europeairporttaxi.com/services/city-to-city-taxi/" },
    ]);
    expect(head.meta).toContainEqual({
      property: "og:image",
      content: "https://example.com/coastal.jpg",
    });
  });
  it("preserves the six owner-suggested routes with existing credited photography and official sources", () => {
    expect(CITY_ROUTES.map((route) => `${route.from} to ${route.to}`)).toEqual([
      "Frankfurt to Munich",
      "Amsterdam to Brussels",
      "Paris to Brussels",
      "Zurich to Milan",
      "Barcelona to Madrid",
      "Rome to Florence",
    ]);
    expect(
      CITY_ROUTES.every(
        (route) => route.photo?.src && route.photo.credit && route.source.startsWith("https://"),
      ),
    ).toBe(true);
    expect(CITY_ROUTES[3].caption).toContain("not Zurich");
  });
  it("matches structured FAQ answers and avoids unconfirmed offers or coverage", () => {
    const head = cityToCityHead("");
    const graph = JSON.parse(head.scripts[0]!.children)["@graph"];
    const faq = graph.find((item: { "@type": string }) => item["@type"] === "FAQPage");
    expect(
      faq.mainEntity.map((item: { name: string; acceptedAnswer: { text: string } }) => ({
        q: item.name,
        a: item.acceptedAnswer.text,
      })),
    ).toEqual(CITY_FAQS);
    expect(CITY_FAQS).toHaveLength(12);
    const service = graph.find((item: { "@type": string }) => item["@type"] === "Service");
    expect(service.url).toBe(CITY_URL);
    expect(service).not.toHaveProperty("offers");
    expect(service).not.toHaveProperty("areaServed");
    expect(service.description).toBe(
      "Arrange private city-to-city taxi journeys across Europe with premium cars, professional chauffeurs and spacious vehicles for long-distance travel.",
    );
    expect(service.name).toBe("City-to-City Taxi");
    expect(head.meta).toContainEqual({
      title: "City-to-City Taxi Service | Private European Travel",
    });
  });
});

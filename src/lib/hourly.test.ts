import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { hourlyHead, hero } from "./hourly";
import { cities, occasions } from "@/components/services/hourly/content";
describe("Hourly Taxi Service", () => {
  const { meta, links, scripts } = hourlyHead();
  const graph = JSON.parse(scripts[0]!.children)["@graph"];
  const node = (type: string) =>
    graph.find((item: Record<string, string>) => item["@type"] === type);
  it("keeps social cards and schema aligned with the canonical page", () => {
    const page = node("WebPage");
    expect(page.name).toBe("Hourly Taxi Service | Private Taxi Hire by the Hour");
    expect(page.description).toBe(
      "Arrange a private hourly taxi service across Europe for business meetings, sightseeing, shopping and flexible journeys with professional chauffeurs.",
    );
    expect(node("Service")).toMatchObject({
      name: "Hourly Taxi Service",
      serviceType: "Private Hourly Taxi and Driver Hire",
      url: page.url,
    });
    expect(node("BreadcrumbList").itemListElement.at(-1)).toMatchObject({
      name: "Hourly Taxi Service",
      item: page.url,
    });
    expect(page.primaryImageOfPage["@id"]).toBe(page.url + "#primaryimage");
    expect(page.url).toBe("https://europeairporttaxi.com/services/hourly-taxi-service/");
    expect(links).toContainEqual({ rel: "canonical", href: page.url });
    expect(meta).toContainEqual({ title: page.name });
    expect(meta).toContainEqual({ name: "description", content: page.description });
    expect(meta).toContainEqual({ name: "robots", content: "noindex, nofollow" });
    for (const [key, value] of Object.entries({
      title: page.name,
      description: page.description,
      image: new URL(hero, page.url).href,
    })) {
      expect(meta).toContainEqual({ property: "og:" + key, content: value });
      expect(meta).toContainEqual({ name: "twitter:" + key, content: value });
    }
    expect(node("ImageObject").contentUrl).toBe(new URL(hero, page.url).href);
    expect(page.mainEntity["@id"]).toBe(node("Service")["@id"]);
    expect(node("Service").provider["@id"]).toBe(node("Organization")["@id"]);
    expect(scripts[0]!.children).not.toMatch(/24\/7|offers|aggregateRating|openingHours/i);
  });
  it("ships both illustration sizes and all city photos in public", () => {
    const images = [
      hero,
      "/images/hourly/hero-960.webp",
      ...cities.map((c) => c[3]),
      ...occasions.flatMap(([, , key]) =>
        [420, 840].map((w) => "/images/hourly/" + key + "-" + w + ".webp"),
      ),
    ];
    for (const src of images) expect(existsSync("public" + src), src).toBe(true);
  });
});

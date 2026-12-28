import { PHOTO_CREDIT_GROUPS } from "./photoCredits";
import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { casinoHead, hero } from "./casinoTaxi";
import { cities, services } from "@/components/services/casino/content";
describe("Casino Taxi Service", () => {
  const { meta, links, scripts } = casinoHead();
  const graph = JSON.parse(scripts[0]!.children)["@graph"];
  const node = (type: string) =>
    graph.find((item: Record<string, string>) => item["@type"] === type);
  it("keeps social cards and schema aligned with the canonical page", () => {
    const page = node("WebPage");
    expect(page.name).toBe("Casino Taxi Service | Private Casino Transfers");
    expect(page.description).toBe(
      "Plan private casino taxi transfers across Europe with premium cars, professional chauffeurs and spacious vehicles for individual and group journeys.",
    );
    expect(page.url).toBe("https://europeairporttaxi.com/services/casino-taxi-service/");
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
    expect(node("Service").serviceType).toBe("Private Casino Passenger Transportation");
    expect(node("Service").name).toBe("Casino Taxi Service");
    expect(node("Casino")).toBeUndefined();
    expect(node("Event")).toBeUndefined();
    expect(page.mainEntity["@id"]).toBe(node("Service")["@id"]);
    expect(node("Service").provider["@id"]).toBe(node("Organization")["@id"]);
    expect(scripts[0]!.children).not.toMatch(/24\/7|offers|aggregateRating|openingHours/i);
  });
  it("links all city licences and central AI disclosures", () => {
    const entries = PHOTO_CREDIT_GROUPS.find((g) => g.id === "casino-taxi-service")?.entries ?? [];
    expect(entries.filter((e) => e.licenseUrl)).toHaveLength(6);
    expect(entries.filter((e) => e.credit.includes("AI"))).toHaveLength(3);
  });
  it("ships both illustration sizes and all city photos in public", () => {
    const images = [
      hero,
      "/images/casino/hero-960.webp",
      ...["sedan", "evening"].flatMap((key) =>
        [704, 1408].map((w) => "/images/casino/" + key + "-" + w + ".webp"),
      ),
      ...cities.map((c) => c.src),
      ...["welcome", "guests", ...services.map((item) => item.image)].flatMap((key) =>
        [378, 756].map((w) => "/images/casino/" + key + "-" + w + ".webp"),
      ),
    ];
    for (const src of images) expect(existsSync("public" + src), src).toBe(true);
  });
});

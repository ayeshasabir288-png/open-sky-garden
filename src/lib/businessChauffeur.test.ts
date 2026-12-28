import { PHOTO_CREDIT_GROUPS } from "./photoCredits";
import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { businessHead, hero } from "./businessChauffeur";
import { cities, services } from "@/components/services/business/content";
describe("Business chauffeur service", () => {
  const { meta, links, scripts } = businessHead();
  const graph = JSON.parse(scripts[0]!.children)["@graph"];
  const node = (type: string) =>
    graph.find((item: Record<string, string>) => item["@type"] === type);
  it("keeps social cards and schema aligned with the canonical page", () => {
    const page = node("WebPage");
    expect(page.name).toBe("Business Chauffeur Service | Executive Transfers");
    expect(page.description).toBe(
      "Arrange executive chauffeur services across Europe for corporate travel, business meetings, conferences and roadshows with premium vehicles.",
    );
    expect(page.url).toBe("https://europeairporttaxi.com/services/business-executive-transfers/");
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
  it("links all city licences and central AI disclosures", () => {
    const entries =
      PHOTO_CREDIT_GROUPS.find((g) => g.id === "business-executive-transfers")?.entries ?? [];
    expect(entries.filter((e) => e.licenseUrl)).toHaveLength(7);
    expect(entries.filter((e) => e.credit.includes("AI"))).toHaveLength(3);
  });
  it("ships both illustration sizes and all city photos in public", () => {
    const images = [
      hero,
      "/images/business/hero-960.webp",
      ...cities.map((c) => c.src),
      ...["welcome", "cabin", "evening", ...services.map((item) => item.image)].flatMap((key) =>
        [378, 756].map((w) => "/images/business/" + key + "-" + w + ".webp"),
      ),
    ];
    for (const src of images) expect(existsSync("public" + src), src).toBe(true);
  });
});

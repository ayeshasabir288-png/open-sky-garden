import { validateSeats } from "@/components/services/birthday/validateSeats";
import { PHOTO_CREDIT_GROUPS } from "./photoCredits";
import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { birthdayHead, hero } from "./birthdayTaxi";
import { cities, services } from "@/components/services/birthday/content";
describe("Birthday Taxi Service", () => {
  const { meta, links, scripts } = birthdayHead();
  const graph = JSON.parse(scripts[0]!.children)["@graph"];
  const node = (type: string) =>
    graph.find((item: Record<string, string>) => item["@type"] === type);
  it("keeps social cards and schema aligned with the canonical page", () => {
    const page = node("WebPage");
    expect(page.name).toBe("Birthday Taxi Service | Private Birthday Transfers");
    expect(page.description).toBe(
      "Plan private birthday taxi transfers across Europe with luxury cars, minivans and minibuses for birthday celebrations, family outings and group parties.",
    );
    expect(page.url).toBe("https://europeairporttaxi.com/services/birthday-taxi-service/");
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
    expect(node("Service").serviceType).toBe(
      "Private Birthday and Celebration Passenger Transportation",
    );
    expect(node("Service").name).toBe("Birthday Taxi Service");

    expect(node("Event")).toBeUndefined();
    expect(page.mainEntity["@id"]).toBe(node("Service")["@id"]);
    expect(node("Service").provider["@id"]).toBe(node("Organization")["@id"]);
    expect(scripts[0]!.children).not.toMatch(/24\/7|offers|aggregateRating|openingHours/i);
  });
  it("links all city licences and central AI disclosures", () => {
    const entries =
      PHOTO_CREDIT_GROUPS.find((g) => g.id === "birthday-taxi-service")?.entries ?? [];
    expect(entries.filter((e) => e.licenseUrl)).toHaveLength(6);
    expect(entries.filter((e) => e.credit.includes("AI"))).toHaveLength(3);
  });
  it("ships both illustration sizes and all city photos in public", () => {
    const images = [
      hero,
      "/images/birthday/hero-960.webp",
      ...["sedan", "evening"].flatMap((key) =>
        [378, 756].map((w) => "/images/birthday/" + key + "-" + w + ".webp"),
      ),
      ...cities.map((c) => c.src),
      ...["welcome", "guests", ...services.map((item) => item.image)].flatMap((key) =>
        [378, 756].map((w) => "/images/birthday/" + key + "-" + w + ".webp"),
      ),
    ];
    for (const src of images) expect(existsSync("public" + src), src).toBe(true);
  });
});

it("checks infant, child and booster seat counts against the whole group", () => {
  expect(validateSeats([1, 1, 1], 4)).toBeUndefined();
  expect(validateSeats([0, 0, 0], 1)).toBeUndefined();
  for (const counts of [
    [1, 1, 1],
    [-1, 0, 0],
    [0, 0.5, 0],
    [0, 0, NaN],
  ])
    expect(validateSeats(counts, 2)).toBeTruthy();
});

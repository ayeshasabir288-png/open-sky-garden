import { validateEvening } from "@/components/services/night/validateEvening";
import { PHOTO_CREDIT_GROUPS } from "./photoCredits";
import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { nightHead, hero } from "./nightParty";
import { cities, services } from "@/components/services/night/content";
describe("Night Party Taxi Service", () => {
  const { meta, links, scripts } = nightHead();
  const graph = JSON.parse(scripts[0]!.children)["@graph"];
  const node = (type: string) =>
    graph.find((item: Record<string, string>) => item["@type"] === type);
  it("keeps social cards and schema aligned with the canonical page", () => {
    const page = node("WebPage");
    expect(page.name).toBe("Night Party Taxi Service | Private Party Transfers");
    expect(page.description).toBe(
      "Arrange private night party taxi services across Europe for nightclubs, concerts, celebrations and group journeys with premium vehicle options.",
    );
    expect(page.url).toBe("https://europeairporttaxi.com/services/night-party-taxi-service/");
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
    expect(node("Service").serviceType).toBe("Private Nightlife and Party Transportation");
    expect(node("Service").name).toBe("Night Party Taxi Service");
    expect(node("Event")).toBeUndefined();
    expect(page.mainEntity["@id"]).toBe(node("Service")["@id"]);
    expect(node("Service").provider["@id"]).toBe(node("Organization")["@id"]);
    expect(scripts[0]!.children).not.toMatch(/24\/7|offers|aggregateRating|openingHours/i);
  });
  it("links all city licences and central AI disclosures", () => {
    const entries =
      PHOTO_CREDIT_GROUPS.find((g) => g.id === "night-party-taxi-service")?.entries ?? [];
    expect(entries.filter((e) => e.licenseUrl)).toHaveLength(6);
    expect(entries.filter((e) => e.credit.includes("AI"))).toHaveLength(3);
  });
  it("ships both illustration sizes and all city photos in public", () => {
    const images = [
      hero,
      "/images/night/hero-960.webp",
      ...["sedan", "evening"].flatMap((key) =>
        [704, 1408].map((w) => "/images/night/" + key + "-" + w + ".webp"),
      ),
      ...cities.map((c) => c.src),
      ...["welcome", "guests", ...services.map((item) => item.image)].flatMap((key) =>
        [378, 756].map((w) => "/images/night/" + key + "-" + w + ".webp"),
      ),
    ];
    for (const src of images) expect(existsSync("public" + src), src).toBe(true);
  });
});

describe("Evening return journeys", () => {
  const outbound = {
    pickup: "Hotel",
    dropoff: "Arena",
    date: "2030-12-31",
    time: "18:30",
    passengers: 6,
    returnTrip: true,
  };
  const check = (returnDate: string, returnTime: string) =>
    validateEvening({ ...outbound, returnDate, returnTime }, new Date(2030, 11, 30));
  it("accepts midnight and 02:00 on the following date across New Year", () => {
    expect(check("2031-01-01", "00:00")).toEqual({});
    expect(check("2031-01-01", "02:00")).toEqual({});
  });
  it("rejects a same-date return before or at pickup and allows later that evening", () => {
    expect(check(outbound.date, "02:00").returnTime).toBeTruthy();
    expect(check(outbound.date, "18:30").returnTime).toBeTruthy();
    expect(check(outbound.date, "23:30")).toEqual({});
  });
  it("requires a return date and time and rejects a prior date", () => {
    expect(check("", "")).toMatchObject({
      returnTime: expect.any(String),
      returnDate: expect.any(String),
    });
    expect(check("2030-12-30", "23:30").returnDate).toBeTruthy();
  });
});

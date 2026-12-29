import { describe, expect, it } from "vitest";
import { PHOTO_CREDIT_GROUPS } from "./photoCredits";

describe("photo attribution register", () => {
  it("keeps complete, uniquely identified attribution in every group", () => {
    const entries = PHOTO_CREDIT_GROUPS.flatMap((creditGroup) => creditGroup.entries);
    expect(PHOTO_CREDIT_GROUPS.length).toBeGreaterThan(0);
    expect(entries.length).toBeGreaterThan(0);
    expect(new Set(entries.map((entry) => entry.id)).size).toBe(entries.length);

    for (const creditGroup of PHOTO_CREDIT_GROUPS) {
      expect(creditGroup.entries.length).toBeGreaterThan(0);
    }
    for (const entry of entries) {
      expect(entry.title.trim()).not.toBe("");
      expect(entry.credit.trim()).not.toBe("");
      expect(entry.source).toMatch(/^https:\/\//);
      expect(entry.license.trim()).not.toBe("");
      expect(entry.changes.trim()).not.toBe("");
      if (entry.license.startsWith("CC BY")) {
        expect(entry.licenseUrl).toMatch(/^https:\/\/creativecommons\.org\/licenses\//);
      }
    }
  });

  it("preserves hourly chauffeur licences and illustration disclosures", () => {
    const entries =
      PHOTO_CREDIT_GROUPS.find((group) => group.id === "hourly-taxi-service")?.entries ?? [];
    const photos = entries.filter((entry) => entry.licenseUrl);
    expect(photos.map((entry) => entry.credit)).toEqual(
      expect.arrayContaining([
        "Norbert Nagel",
        "Yann Caradec from Paris, France",
        "Peter K Burian",
        "Rauenstein",
        "Nicholas Hartmann",
        "The wub",
        "William Warby",
      ]),
    );
    expect(photos).toHaveLength(7);
    expect(entries.filter((entry) => entry.credit.includes("AI"))).toHaveLength(3);
  });

  it("retains the named homepage and Frankfurt attribution details", () => {
    const entries = PHOTO_CREDIT_GROUPS.flatMap((creditGroup) => creditGroup.entries);
    expect(entries.some((entry) => entry.credit === "Amin")).toBe(true);
    expect(
      entries.some(
        (entry) =>
          entry.credit === "Arne Müseler / arne-mueseler.com" &&
          entry.creditLine === "Photo/Map: Arne Müseler / arne-mueseler.com / CC-BY-SA-3.0" &&
          entry.homepageUrl === "https://arne-mueseler.com",
      ),
    ).toBe(true);
  });
});

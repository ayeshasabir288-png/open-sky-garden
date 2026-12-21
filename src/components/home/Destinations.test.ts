import { describe, expect, it } from "vitest";
import { AIRPORTS } from "@/lib/airports";
import { DESTINATION_COUNTRIES } from "./Sections";

describe("Homepage destination cards", () => {
  it("links a country only when the Countries directory has an entry for it", () => {
    // The Countries directory lists one guide per published airport's country.
    const listed = new Set(AIRPORTS.map((a) => a.country));
    for (const c of DESTINATION_COUNTRIES) {
      expect(c.directory, c.name).toBe(listed.has(c.name));
    }
  });

  it("keeps Switzerland, Austria and Portugal non-interactive until their pages exist", () => {
    const unlinked = DESTINATION_COUNTRIES.filter((c) => !c.directory).map((c) => c.name);
    expect(unlinked).toEqual(["Switzerland", "Austria", "Portugal"]);
  });
});

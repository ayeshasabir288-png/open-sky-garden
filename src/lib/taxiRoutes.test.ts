import { describe, it, expect } from "vitest";
import server from "../server";
import { ALL_SERVICES } from "./services";
describe("Taxi service navigation", () => {
  it.each([
    ["airport-transfers", "Airport Taxi Service", "/airports/"],
    ["city-to-city-transfers", "City-to-City Taxi", "/services/city-to-city-taxi/"],
    ["hourly-taxi-service", "Hourly Taxi Service", "/services/hourly-taxi-service/"],
    ["private-chauffeur", "Private Chauffeur Service", "/services/private-chauffeur/"],
    ["business-travel", "Business & Executive Taxi", "/services/business-executive-taxi/"],
    ["group-transportation", "Family & Group Taxi", "/services/family-group-taxi/"],
    ["wedding-chauffeur", "Wedding Taxi Service", "/services/wedding-taxi-service/"],
    [
      "night-party-transportation",
      "Night Party Taxi Service",
      "/services/night-party-taxi-service/",
    ],
    ["casino-transportation", "Casino Taxi Service", "/services/casino-taxi-service/"],
    ["birthday-transportation", "Birthday Taxi Service", "/services/birthday-taxi-service/"],
  ])("connects %s to its dedicated page", (id, name, path) => {
    expect(ALL_SERVICES.find((s) => s.id === id)).toMatchObject({ name, path });
  });
  it.each([
    ["city-to-city-transfers", "city-to-city-taxi"],
    ["business-executive-transfers", "business-executive-taxi"],
    ["family-group-transfers", "family-group-taxi"],
    ["hourly-chauffeur", "hourly-taxi-service"],
  ])(
    "redirects both %s legacy paths to a single canonical destination",
    async (slug, destination) => {
      for (const slash of ["", "/"]) {
        const search = "?via=A%2FB&via=New+Town&blank=";
        const response = await server.fetch(
          new Request("https://example.org/services/" + slug + slash + search),
          {},
          {},
        );
        expect(response.status).toBe(308);
        expect(response.headers.get("location")).toBe("/services/" + destination + "/" + search);
        expect(response.headers.get("x-robots-tag")).toBe("noindex, nofollow");
      }
    },
  );
});

import { describe, expect, it } from "vitest";
import {
  ALL_SERVICES,
  MAIN_SERVICES,
  OCCASION_SERVICES,
  SERVICE_FAQS,
  servicesHead,
} from "./services";
import { SERVICES_GENERATED_CREDITS } from "./servicesPhotos";

describe("Services page records and metadata", () => {
  it("contains eleven distinct services and eleven unique card photographs", () => {
    expect(MAIN_SERVICES).toHaveLength(7);
    expect(OCCASION_SERVICES).toHaveLength(4);
    expect(ALL_SERVICES).toHaveLength(11);
    expect(new Set(ALL_SERVICES.map((service) => service.id)).size).toBe(11);
    expect(new Set(ALL_SERVICES.map((service) => service.image.src)).size).toBe(11);
  });

  it("keeps staging noindex and uses the production canonical and social metadata", () => {
    const head = servicesHead("https://preview.example/social.webp");
    expect(head.meta).toContainEqual({ name: "robots", content: "noindex, nofollow" });
    expect(head.meta).toContainEqual({
      property: "og:image",
      content: "https://preview.example/social.webp",
    });
    expect(head.meta).toContainEqual({
      name: "twitter:image",
      content: "https://preview.example/social.webp",
    });
    expect(head.links).toEqual([
      { rel: "canonical", href: "https://europeairporttaxi.com/services/" },
    ]);
  });

  it("matches structured data to the visible services and FAQs", () => {
    const head = servicesHead("");
    const graph = JSON.parse(head.scripts[0]!.children)["@graph"];
    const list = graph.find((item: { "@type": string }) => item["@type"] === "ItemList");
    const faq = graph.find((item: { "@type": string }) => item["@type"] === "FAQPage");
    expect(list.numberOfItems).toBe(ALL_SERVICES.length);
    expect(list.itemListElement.map((item: { item: { name: string } }) => item.item.name)).toEqual(
      ALL_SERVICES.map((service) => service.name),
    );
    expect(
      faq.mainEntity.map((item: { name: string; acceptedAnswer: { text: string } }) => ({
        q: item.name,
        a: item.acceptedAnswer.text,
      })),
    ).toEqual(SERVICE_FAQS);
    expect(SERVICE_FAQS).toHaveLength(14);
    expect(
      SERVICE_FAQS.find((item) => item.q === "How can I request a price for my journey?")?.a,
    ).toContain("does not provide prices or send requests");
  });

  it("registers exactly nine newly generated illustrative scenes", () => {
    expect(SERVICES_GENERATED_CREDITS).toHaveLength(9);
    expect(
      SERVICES_GENERATED_CREDITS.every((entry) => entry.license.includes("not a photograph")),
    ).toBe(true);
  });
});

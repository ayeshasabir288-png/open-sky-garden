import { describe, it, expect } from "vitest";
import { ABOUT_FAQS, ABOUT_GROUPS, ABOUT_URL, aboutHead } from "./aboutPage";
import { ALL_SERVICES } from "./services";
describe("About page honesty and metadata", () => {
  it("groups all eleven existing services once", () => {
    expect(ABOUT_GROUPS).toHaveLength(4);
    expect(
      ABOUT_GROUPS.flatMap((group) => group.services.map((service) => service.id)).sort(),
    ).toEqual(ALL_SERVICES.map((service) => service.id).sort());
  });
  it("preserves staging protection and production canonical", () => {
    const head = aboutHead("https://example.com/illustration.webp");
    expect(head.meta).toContainEqual({ name: "robots", content: "noindex, nofollow" });
    expect(head.links).toEqual([{ rel: "canonical", href: ABOUT_URL }]);
    expect(head.meta).toContainEqual({
      property: "og:image",
      content: "https://example.com/illustration.webp",
    });
  });
  it("uses only verified organization fields and matching ten FAQs", () => {
    const graph = JSON.parse(aboutHead("").scripts[0]!.children)["@graph"];
    const org = graph.find((item: { "@type": string }) => item["@type"] === "Organization");
    expect(org).toEqual({
      "@type": "Organization",
      "@id": "https://europeairporttaxi.com/#organization",
      name: "Europe Airport Taxi",
      url: "https://europeairporttaxi.com/",
    });
    const page = graph.find((item: { "@type": string }) => item["@type"] === "AboutPage");
    expect(page.about).toEqual({ "@id": org["@id"] });
    const faq = graph.find((item: { "@type": string }) => item["@type"] === "FAQPage");
    expect(ABOUT_FAQS).toHaveLength(10);
    expect(
      faq.mainEntity.map((item: { name: string; acceptedAnswer: { text: string } }) => ({
        q: item.name,
        a: item.acceptedAnswer.text,
      })),
    ).toEqual(ABOUT_FAQS);
  });
});

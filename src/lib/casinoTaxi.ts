const root = "https://europeairporttaxi.com/";
const url = root + "services/casino-taxi-service/";
const title = "Casino Taxi Service | Private Casino Transfers";
const description =
  "Plan private casino taxi transfers across Europe with premium cars, professional chauffeurs and spacious vehicles for individual and group journeys.";
export const hero = "/images/casino/hero-1920.webp";
export const heroAlt =
  "Chauffeur opening a black Mercedes S-Class for two passengers outside a gold-lit colonnade";
const image = new URL(hero, root).href;
const name = "Europe Airport Taxi";
const provider = { "@id": root + "#organization" };
const website = { "@id": root + "#website" };
const photo = { "@id": url + "#primaryimage" };
const service = { "@id": url + "#service" };
const breadcrumb = { "@id": url + "#breadcrumb" };

export function casinoHead() {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: image },
      { property: "og:image:alt", content: heroAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: heroAlt },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Organization", ...provider, name, url: root },
            { "@type": "WebSite", ...website, name, url: root, publisher: provider },
            {
              "@type": "WebPage",
              "@id": url + "#page",
              name: title,
              description,
              url,
              inLanguage: "en-GB",
              isPartOf: website,
              mainEntity: service,
              breadcrumb,
              primaryImageOfPage: photo,
            },
            {
              "@type": "Service",
              ...service,
              name: "Casino Taxi Service",
              serviceType: "Private Casino Passenger Transportation",
              description,
              provider,
              url,
              image: photo,
            },
            {
              "@type": "BreadcrumbList",
              ...breadcrumb,
              itemListElement: ["Home", "Services", "Casino Taxi Service"].map((label, i) => ({
                "@type": "ListItem",
                name: label,
                position: i + 1,
                item: [root, root + "services/", url][i],
              })),
            },
            {
              "@type": "ImageObject",
              ...photo,
              url: image,
              contentUrl: image,
              width: 1920,
              height: 750,
              caption: heroAlt,
              creditText: "OpenAI image generation for Europe Airport Taxi",
              digitalSourceType:
                "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia",
            },
          ],
        }),
      },
    ],
  };
}

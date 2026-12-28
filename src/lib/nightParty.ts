const root = "https://europeairporttaxi.com/";
const url = root + "services/night-party-taxi-service/";
const title = "Night Party Taxi Service | Private Party Transfers";
const description =
  "Arrange private night party taxi services across Europe for nightclubs, concerts, celebrations and group journeys with premium vehicle options.";
export const hero = "/images/night/hero-1920.webp";
export const heroAlt =
  "Chauffeur welcoming friends beside a black Mercedes V-Class under a brightly lit venue canopy";
const image = new URL(hero, root).href;
const name = "Europe Airport Taxi";
const provider = { "@id": root + "#organization" };
const website = { "@id": root + "#website" };
const photo = { "@id": url + "#primaryimage" };
const service = { "@id": url + "#service" };
const breadcrumb = { "@id": url + "#breadcrumb" };

export function nightHead() {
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
              name: "Night Party Taxi Service",
              serviceType: "Private Nightlife and Party Transportation",
              description,
              provider,
              url,
              image: photo,
            },
            {
              "@type": "BreadcrumbList",
              ...breadcrumb,
              itemListElement: ["Home", "Services", "Night Party Taxi Service"].map((label, i) => ({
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

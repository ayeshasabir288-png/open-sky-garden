export const heathrowTitle = "Heathrow Airport Taxi | 24/7 Private Transfers";
export const heathrowDescription =
  "Arrange your Heathrow Airport taxi to London hotels, business districts and beyond. Enjoy 24/7 private transfers with premium vehicles.";
export const heathrowImageAlt =
  "Illustration of a chauffeur beside a black Mercedes S-Class under a glass airport canopy in the morning";
export const heathrowHero = "/images/heathrow-lhr/transfer-1920.webp";

export function heathrowGraph(site: string, url: string, airportWebsite: string) {
  const home = site + "/";
  const organisation = { "@id": home + "#organization" };
  const website = { "@id": home + "#website" };
  const service = { "@id": url + "#service" };
  const airport = { "@id": url + "#lhr" };
  const city = { "@id": url + "#london" };
  const country = { "@id": url + "#uk" };
  const image = { "@id": url + "#primaryimage" };
  const trail = { "@id": url + "#breadcrumb" };
  const brand = "Europe Airport Taxi";
  return [
    {
      "@type": "WebPage",
      "@id": url + "#webpage",
      url,
      name: heathrowTitle,
      description: heathrowDescription,
      inLanguage: "en-GB",
      isPartOf: website,
      about: [airport, city],
      mainEntity: service,
      primaryImageOfPage: image,
      breadcrumb: trail,
    },
    {
      "@type": "BreadcrumbList",
      ...trail,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: home },
        { "@type": "ListItem", position: 2, name: "Airports", item: home + "airports/" },
        {
          "@type": "ListItem",
          position: 3,
          name: "London Heathrow Airport",
          item: url,
        },
      ],
    },
    { "@type": "WebSite", ...website, name: brand, url: home, publisher: organisation },
    { "@type": "Organization", ...organisation, name: brand, url: home },
    {
      "@type": "Service",
      ...service,
      name: "Heathrow Airport Taxi & Chauffeur Service",
      serviceType: "Private airport transfer planning",
      description:
        "Plan private journeys from Heathrow to London, cruise ports and other UK destinations. Prices, vehicle availability and pickup arrangements require separate confirmation.",
      url,
      provider: organisation,
      areaServed: [airport, city],
    },
    {
      "@type": "Airport",
      ...airport,
      name: "London Heathrow Airport",
      iataCode: "LHR",
      url: airportWebsite,
      containedInPlace: country,
    },
    {
      "@type": "City",
      ...city,
      name: "London",
      containedInPlace: country,
    },
    { "@type": "Country", ...country, name: "United Kingdom" },
    {
      "@type": "ImageObject",
      ...image,
      url: site + heathrowHero,
      contentUrl: site + heathrowHero,
      width: 1920,
      height: 800,
      caption: heathrowImageAlt,
      creditText: "AI illustration created with OpenAI for Europe Airport Taxi",
      digitalSourceType: "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia",
    },
  ];
}

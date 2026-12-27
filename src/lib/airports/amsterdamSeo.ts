export const amsterdamTitle = "Amsterdam Airport Taxi | Private Schiphol Transfers";
export const amsterdamDescription =
  "Arrange your Amsterdam Airport taxi from Schiphol (AMS) to hotels, city centre and beyond. Enjoy comfortable private transfers and premium vehicles.";
export const amsterdamImageAlt =
  "Illustration of a chauffeur beside a black Mercedes S-Class outside a glass airport terminal at dusk";
export const amsterdamHero = "/images/amsterdam-ams/executive-1920.webp";

export function amsterdamGraph(site: string, url: string, airportWebsite: string) {
  const home = site + "/";
  const organisation = { "@id": home + "#organization" };
  const website = { "@id": home + "#website" };
  const service = { "@id": url + "#service" };
  const airport = { "@id": url + "#ams" };
  const city = { "@id": url + "#amsterdam" };
  const country = { "@id": url + "#netherlands" };
  const image = { "@id": url + "#primaryimage" };
  const trail = { "@id": url + "#breadcrumb" };
  const brand = "Europe Airport Taxi";
  return [
    {
      "@type": "WebPage",
      "@id": url + "#webpage",
      url,
      name: amsterdamTitle,
      description: amsterdamDescription,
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
        { "@type": "ListItem", position: 3, name: "Amsterdam Airport Schiphol", item: url },
      ],
    },
    { "@type": "WebSite", ...website, name: brand, url: home, publisher: organisation },
    { "@type": "Organization", ...organisation, name: brand, url: home },
    {
      "@type": "Service",
      ...service,
      name: "Amsterdam Airport Taxi & Chauffeur Service",
      serviceType: "Private airport transfer planning",
      description:
        "Plan private journeys from Schiphol to Amsterdam and across the Netherlands. Prices, vehicle availability and pickup arrangements require separate confirmation.",
      url,
      provider: organisation,
      areaServed: [airport, city],
    },
    {
      "@type": "Airport",
      ...airport,
      name: "Amsterdam Airport Schiphol",
      iataCode: "AMS",
      url: airportWebsite,
      containedInPlace: country,
    },
    {
      "@type": "City",
      ...city,
      name: "Amsterdam",
      containedInPlace: country,
    },
    { "@type": "Country", ...country, name: "Netherlands" },
    {
      "@type": "ImageObject",
      ...image,
      url: site + amsterdamHero,
      contentUrl: site + amsterdamHero,
      width: 1920,
      height: 800,
      caption: amsterdamImageAlt,
      creditText: "AI illustration created with OpenAI for Europe Airport Taxi",
      digitalSourceType: "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia",
    },
  ];
}

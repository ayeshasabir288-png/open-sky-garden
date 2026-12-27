export const barcelonaTitle = "Barcelona Airport Taxi | Private El Prat Transfers";
export const barcelonaDescription =
  "Arrange your Barcelona Airport taxi from El Prat (BCN) to hotels, city centre and beyond. Enjoy comfortable private transfers and premium vehicles.";
export const barcelonaImageAlt =
  "Illustration of a chauffeur helping passengers board a black Mercedes V-Class at a sunlit airport terminal";
export const barcelonaHero = "/images/barcelona-bcn/transfer-1920.webp";

export function barcelonaGraph(site: string, url: string, airportWebsite: string) {
  const home = site + "/";
  const organisation = { "@id": home + "#organization" };
  const website = { "@id": home + "#website" };
  const service = { "@id": url + "#service" };
  const airport = { "@id": url + "#bcn" };
  const city = { "@id": url + "#barcelona" };
  const country = { "@id": url + "#spain" };
  const image = { "@id": url + "#primaryimage" };
  const trail = { "@id": url + "#breadcrumb" };
  const brand = "Europe Airport Taxi";
  return [
    {
      "@type": "WebPage",
      "@id": url + "#webpage",
      url,
      name: barcelonaTitle,
      description: barcelonaDescription,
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
          name: "Josep Tarradellas Barcelona-El Prat Airport",
          item: url,
        },
      ],
    },
    { "@type": "WebSite", ...website, name: brand, url: home, publisher: organisation },
    { "@type": "Organization", ...organisation, name: brand, url: home },
    {
      "@type": "Service",
      ...service,
      name: "Barcelona Airport Taxi & Chauffeur Service",
      serviceType: "Private airport transfer planning",
      description:
        "Plan private journeys from Barcelona-El Prat Airport to Barcelona and across Catalonia. Prices, vehicle availability and pickup arrangements require separate confirmation.",
      url,
      provider: organisation,
      areaServed: [airport, city],
    },
    {
      "@type": "Airport",
      ...airport,
      name: "Josep Tarradellas Barcelona-El Prat Airport",
      iataCode: "BCN",
      url: airportWebsite,
      containedInPlace: country,
    },
    {
      "@type": "City",
      ...city,
      name: "Barcelona",
      containedInPlace: country,
    },
    { "@type": "Country", ...country, name: "Spain" },
    {
      "@type": "ImageObject",
      ...image,
      url: site + barcelonaHero,
      contentUrl: site + barcelonaHero,
      width: 1920,
      height: 800,
      caption: barcelonaImageAlt,
      creditText: "AI illustration created with OpenAI for Europe Airport Taxi",
      digitalSourceType: "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia",
    },
  ];
}

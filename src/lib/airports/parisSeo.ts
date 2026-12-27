export const parisTitle = "Paris Airport Taxi | Charles de Gaulle (CDG) Transfers";
export const parisDescription =
  "Plan your Paris Airport taxi from Charles de Gaulle (CDG) to hotels, Disneyland Paris and business districts. Explore private transfers and premium vehicles.";
export const parisImageAlt =
  "Illustration of travellers with suitcases meeting a chauffeur outside an airport terminal";
export const parisHero = "/images/paris-cdg/arrival-1920.webp";

export function parisGraph(site: string, url: string, airportWebsite: string) {
  const home = site + "/";
  const organisation = { "@id": home + "#organization" };
  const website = { "@id": home + "#website" };
  const service = { "@id": url + "#service" };
  const airport = { "@id": url + "#cdg" };
  const city = { "@id": url + "#paris" };
  const image = { "@id": url + "#primaryimage" };
  const trail = { "@id": url + "#breadcrumb" };
  const brand = "Europe Airport Taxi";
  return [
    {
      "@type": "WebPage",
      "@id": url + "#webpage",
      url,
      name: parisTitle,
      description: parisDescription,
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
        { "@type": "ListItem", position: 3, name: "Paris Charles de Gaulle Airport", item: url },
      ],
    },
    { "@type": "WebSite", ...website, name: brand, url: home, publisher: organisation },
    { "@type": "Organization", ...organisation, name: brand, url: home },
    {
      "@type": "Service",
      ...service,
      name: "Paris Airport Taxi & Chauffeur Service",
      serviceType: "Private airport transfer planning",
      description:
        "Plan private journeys between Paris Charles de Gaulle Airport and Paris. Prices, vehicle availability and pickup arrangements require separate confirmation.",
      url,
      provider: organisation,
      areaServed: [airport, city],
    },
    {
      "@type": "Airport",
      ...airport,
      name: "Paris Charles de Gaulle Airport",
      iataCode: "CDG",
      url: airportWebsite,
    },
    {
      "@type": "City",
      ...city,
      name: "Paris",
      containedInPlace: { "@type": "Country", name: "France" },
    },
    {
      "@type": "ImageObject",
      ...image,
      url: site + parisHero,
      contentUrl: site + parisHero,
      width: 1920,
      height: 800,
      caption: parisImageAlt,
      creditText: "AI illustration created with OpenAI for Europe Airport Taxi",
      digitalSourceType: "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia",
    },
  ];
}

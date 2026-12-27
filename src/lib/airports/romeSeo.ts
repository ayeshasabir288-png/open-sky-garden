export const romeTitle = "Rome Airport Taxi | 24/7 Private Fiumicino Transfers";
export const romeDescription =
  "Arrange your Rome Airport taxi from Fiumicino (FCO) to hotels, cruise ports and beyond. Enjoy 24/7 private transfers and premium vehicles.";
export const romeImageAlt =
  "Illustration of a chauffeur welcoming a traveller beside a black Mercedes S-Class at sunset";
export const romeHero = "/images/rome-fco/transfer-1920.webp";

export function romeGraph(site: string, url: string, airportWebsite: string) {
  const home = site + "/";
  const organisation = { "@id": home + "#organization" };
  const website = { "@id": home + "#website" };
  const service = { "@id": url + "#service" };
  const airport = { "@id": url + "#fco" };
  const city = { "@id": url + "#rome" };
  const country = { "@id": url + "#italy" };
  const image = { "@id": url + "#primaryimage" };
  const trail = { "@id": url + "#breadcrumb" };
  const brand = "Europe Airport Taxi";
  return [
    {
      "@type": "WebPage",
      "@id": url + "#webpage",
      url,
      name: romeTitle,
      description: romeDescription,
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
          name: "Rome Fiumicino Airport",
          item: url,
        },
      ],
    },
    { "@type": "WebSite", ...website, name: brand, url: home, publisher: organisation },
    { "@type": "Organization", ...organisation, name: brand, url: home },
    {
      "@type": "Service",
      ...service,
      name: "Rome Airport Taxi & Chauffeur Service",
      serviceType: "Private airport transfer planning",
      description:
        "Plan private journeys from Fiumicino Airport to Rome, cruise ports and destinations across Italy. Prices, vehicle availability and pickup arrangements require separate confirmation.",
      url,
      provider: organisation,
      areaServed: [airport, city],
    },
    {
      "@type": "Airport",
      ...airport,
      name: "Leonardo da Vinci–Fiumicino Airport",
      iataCode: "FCO",
      url: airportWebsite,
      containedInPlace: country,
    },
    {
      "@type": "City",
      ...city,
      name: "Rome",
      containedInPlace: country,
    },
    { "@type": "Country", ...country, name: "Italy" },
    {
      "@type": "ImageObject",
      ...image,
      url: site + romeHero,
      contentUrl: site + romeHero,
      width: 1920,
      height: 800,
      caption: romeImageAlt,
      creditText: "AI illustration created with OpenAI for Europe Airport Taxi",
      digitalSourceType: "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia",
    },
  ];
}

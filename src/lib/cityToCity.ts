import coastalRoad from "@/assets/hero-slide-coastal-road.jpg";
import { PHOTOS } from "@/components/home/photos";
import { DESTINATION_PHOTOS } from "@/lib/airports/destinations";

export const CITY_URL = "https://europeairporttaxi.com/services/city-to-city-taxi/";
export const CITY_TITLE = "City-to-City Taxi Service | Private European Travel";
export const CITY_DESCRIPTION =
  "Arrange private city-to-city taxi journeys across Europe with premium cars, professional chauffeurs and spacious vehicles for long-distance travel.";
export const CITY_HERO = coastalRoad;

/** Owner-suggested examples, not confirmed private-transfer routes. Sources are comparison planners, not availability evidence. */
export const CITY_ROUTES = [
  {
    from: "Frankfurt",
    to: "Munich",
    text: "Plan a hotel-to-hotel journey between Frankfurt and Munich, allowing for your appointment times and luggage needs.",
    photo: DESTINATION_PHOTOS["FRA"]?.["Frankfurt city centre"],
    caption: "Frankfurt · departure city",
    source: "https://int.bahn.de/en/booking-information/travel-information",
    sourceName: "Deutsche Bahn journey planning",
  },
  {
    from: "Amsterdam",
    to: "Brussels",
    text: "Prepare both addresses for a Netherlands-to-Belgium itinerary, with passenger numbers and any return plans.",
    photo: PHOTOS["dest-netherlands"],
    caption: "Amsterdam · departure city",
    source: "https://www.nsinternational.com/en/trains",
    sourceName: "NS International train options",
  },
  {
    from: "Paris",
    to: "Brussels",
    text: "Consider your Paris pickup and Brussels destination together, including connections before or after your private journey.",
    photo: PHOTOS["dest-france"],
    caption: "Paris · departure city",
    source: "https://travel.b-europe.com/EN/Destinations",
    sourceName: "SNCB International destinations",
  },
  {
    from: "Zurich",
    to: "Milan",
    text: "Outline a Switzerland-to-Italy journey and confirm cross-border arrangements, vehicle suitability and your travel date.",
    photo: PHOTOS["dest-switzerland"],
    caption: "Swiss scenery · Matterhorn, not Zurich or this route",
    source:
      "https://www.sbb.ch/en/travel-information/rail-traffic-information/timetable-changes-europe.html",
    sourceName: "SBB European timetable updates",
  },
  {
    from: "Barcelona",
    to: "Madrid",
    text: "Compare a private address-to-address itinerary with rail options, taking your group, suitcases and onward plans into account.",
    photo: PHOTOS["dest-spain"],
    caption: "Barcelona · departure city",
    source: "https://www.renfe.com/es/en/inspirate/rutas/barcelona-madrid",
    sourceName: "Renfe Barcelona–Madrid information",
  },
  {
    from: "Rome",
    to: "Florence",
    text: "Plan travel between your Rome accommodation and a Florence address, with a vehicle category suited to everyone travelling.",
    photo: PHOTOS["dest-italy"],
    caption: "Rome · departure city",
    source: "https://www.trenitalia.com/en/connections/rome-florence-with-frecciarossa.html",
    sourceName: "Trenitalia Rome–Florence information",
  },
] as const;

export const CITY_FAQS = [
  {
    q: "What is a city-to-city taxi service?",
    a: "It is a private vehicle journey between addresses in different cities, rather than a shared scheduled service. The pickup, destination, passenger needs and vehicle category shape the itinerary; availability must be confirmed for the specific journey.",
  },
  {
    q: "How do I arrange a taxi between cities?",
    a: "Start with your pickup and drop-off addresses, date, time and passenger count in the journey planner. This website currently creates an on-screen demo summary only. It does not send an enquiry, reserve a vehicle, confirm availability or take payment.",
  },
  {
    q: "Can I choose my own pickup and drop-off addresses?",
    a: "The planner accepts your intended pickup and destination addresses. Access restrictions, parking and the practical meeting point should be checked with the provider before relying on an arrangement.",
  },
  {
    q: "Can I arrange a hotel-to-hotel transfer?",
    a: "Hotel-to-hotel travel can be included in your intended itinerary. Enter both hotel addresses, not just their names, and confirm the pickup location and vehicle availability separately.",
  },
  {
    q: "Can I use an intercity taxi service for work?",
    a: "Private journeys can be planned between offices, hotels, conferences and exhibitions. Allow for the timing of your appointments. The website does not offer connected corporate accounts, automatic invoicing or guaranteed arrival times.",
  },
  {
    q: "Which vehicles are suitable for families and groups?",
    a: "Compare the approved sedan, MPV and minibus categories below. Sedans are listed for up to 3 passengers and 2 suitcases; the MPV for up to 7 passengers and 6 suitcases; the minibus for 8–16 passengers, with luggage dependent on configuration. Exact suitability and availability require confirmation.",
  },
  {
    q: "Can I request stops during my journey?",
    a: "Discuss any intermediate stops with the provider before agreeing a journey. The current planner has no stop field and cannot confirm stop availability, additional time or charges.",
  },
  {
    q: "How much luggage can I bring?",
    a: "Use the listed fleet capacities as a starting point, then confirm suitcase sizes, extra bags and any specialist equipment with the provider. Minibus luggage capacity depends on its configuration; the planner does not check luggage suitability.",
  },
  {
    q: "Can I arrange transportation between different European countries?",
    a: "Cross-border travel can be considered as an itinerary, but the examples on this page are not confirmed routes. Provider permissions, local requirements, road conditions and vehicle availability need checking for each journey.",
  },
  {
    q: "How is the price of a long-distance taxi calculated?",
    a: "No live prices or fixed fares are available on this website. Request a journey-specific quote from the provider and check what is included, such as your addresses, vehicle, stops and any additional charges. No pricing formula or policy is confirmed here.",
  },
  {
    q: "Can I arrange a return journey?",
    a: "You can add a return date and time to the planner and review both legs in the demo summary. This does not reserve either journey; outbound and return arrangements need separate confirmation.",
  },
  {
    q: "How far in advance should I plan my journey?",
    a: "Prepare your itinerary once your travel dates and addresses are known, especially for groups or cross-border travel. No minimum notice period or availability guarantee is confirmed on this website.",
  },
] as const;

export function cityToCityHead(image: string) {
  return {
    meta: [
      { title: CITY_TITLE },
      { name: "description", content: CITY_DESCRIPTION },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: CITY_TITLE },
      { property: "og:description", content: CITY_DESCRIPTION },
      { property: "og:url", content: CITY_URL },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: CITY_TITLE },
      { name: "twitter:description", content: CITY_DESCRIPTION },
      ...(image
        ? [
            { property: "og:image", content: image },
            {
              property: "og:image:alt",
              content: "Illustrative private vehicle on a European coastal road",
            },
            { name: "twitter:image", content: image },
          ]
        : []),
    ],
    links: [{ rel: "canonical", href: CITY_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": "https://europeairporttaxi.com/#organization",
              name: "Europe Airport Taxi",
              url: "https://europeairporttaxi.com/",
            },
            {
              "@type": "WebSite",
              "@id": "https://europeairporttaxi.com/#website",
              url: "https://europeairporttaxi.com/",
              name: "Europe Airport Taxi",
              publisher: { "@id": "https://europeairporttaxi.com/#organization" },
            },
            ...(image
              ? [
                  {
                    "@type": "ImageObject",
                    "@id": CITY_URL + "#primaryimage",
                    contentUrl: image,
                    url: image,
                    caption: "Illustrative private vehicle on a European coastal road",
                  },
                ]
              : []),
            {
              "@type": "WebPage",
              "@id": CITY_URL + "#page",
              url: CITY_URL,
              name: CITY_TITLE,
              isPartOf: { "@id": "https://europeairporttaxi.com/#website" },
              ...(image ? { primaryImageOfPage: { "@id": CITY_URL + "#primaryimage" } } : {}),
              description: CITY_DESCRIPTION,
              inLanguage: "en-GB",
              breadcrumb: { "@id": CITY_URL + "#breadcrumb" },
              mainEntity: { "@id": CITY_URL + "#service" },
            },
            {
              "@type": "Service",
              "@id": CITY_URL + "#service",
              url: CITY_URL,
              name: "City-to-City Taxi",
              serviceType: "Private intercity taxi service",
              description: CITY_DESCRIPTION,
              provider: { "@id": "https://europeairporttaxi.com/#organization" },
            },
            {
              "@type": "BreadcrumbList",
              "@id": CITY_URL + "#breadcrumb",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://europeairporttaxi.com/",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Services",
                  item: "https://europeairporttaxi.com/services/",
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: "City-to-City Taxi",
                  item: CITY_URL,
                },
              ],
            },
            {
              "@type": "FAQPage",
              "@id": CITY_URL + "#faq",
              mainEntity: CITY_FAQS.map((faq) => ({
                "@type": "Question",
                name: faq.q,
                acceptedAnswer: { "@type": "Answer", text: faq.a },
              })),
            },
          ],
        }),
      },
    ],
  };
}

import coastalRoad from "@/assets/hero-slide-coastal-road.jpg";
import familyResort from "@/assets/hero-slide-family-resort.jpg";
import { PHOTOS, type Photo } from "@/components/home/photos";
import { GENERATED_SERVICE_IMAGES } from "./servicesPhotos";

export const SERVICES_URL = "https://europeairporttaxi.com/services/";
export const SERVICES_TITLE = "Private Taxi & Chauffeur Services | Europe Airport Taxi";
export const SERVICES_DESCRIPTION =
  "Explore private airport taxis, city-to-city journeys, chauffeur hire, business travel, weddings and special-occasion transportation across Europe.";

export type ServiceRecord = {
  id: string;
  name: string;
  description: string;
  image: { src: string; alt: string };
  illustrative: boolean;
  photo?: Photo;
};

const airportPhoto = PHOTOS["airport-fra"];

export const MAIN_SERVICES: ServiceRecord[] = [
  {
    id: "airport-transfers",
    name: "Airport Transfers",
    description:
      "Plan private airport pickups and departures connecting European airports with hotels, homes, business destinations and surrounding cities.",
    image: { src: airportPhoto.src, alt: airportPhoto.alt },
    illustrative: false,
    photo: airportPhoto,
  },
  {
    id: "city-to-city-transfers",
    name: "City-to-City Transfers",
    description:
      "Enjoy private door-to-door journeys between European cities, with transportation suited to your schedule and travel requirements.",
    image: {
      src: coastalRoad,
      alt: "Illustrative black sedan travelling along a scenic European coastal road",
    },
    illustrative: true,
  },
  {
    id: "hourly-chauffeur",
    name: "Hourly Chauffeur Service",
    description:
      "Arrange flexible private chauffeur transportation for meetings, sightseeing, shopping and personalised itineraries.",
    image: GENERATED_SERVICE_IMAGES.hourly,
    illustrative: true,
  },
  {
    id: "private-chauffeur",
    name: "Private Chauffeur Services",
    description:
      "Discover personalised chauffeur-driven transportation for business, leisure and everyday private journeys.",
    image: GENERATED_SERVICE_IMAGES.private,
    illustrative: true,
  },
  {
    id: "business-travel",
    name: "Business & Executive Travel",
    description:
      "Plan professional transportation for corporate meetings, conferences, exhibitions, executive appointments and business journeys.",
    image: GENERATED_SERVICE_IMAGES.business,
    illustrative: true,
  },
  {
    id: "group-transportation",
    name: "Family & Group Transportation",
    description:
      "Choose spacious private vehicles for family holidays, group journeys, airport pickups and shared travel itineraries.",
    image: {
      src: familyResort,
      alt: "Illustrative family with luggage beside a premium van at a European resort",
    },
    illustrative: true,
  },
  {
    id: "long-distance-taxi",
    name: "Long-Distance Taxi Services",
    description:
      "Explore comfortable private transportation for extended journeys, regional destinations and cross-border travel across Europe.",
    image: GENERATED_SERVICE_IMAGES.longDistance,
    illustrative: true,
  },
];

export const OCCASION_SERVICES: ServiceRecord[] = [
  {
    id: "night-party-transportation",
    name: "Night Party & Nightlife Transportation",
    description:
      "Arrange private transportation for evening events, parties, nightlife destinations and return journeys.",
    image: GENERATED_SERVICE_IMAGES.nightlife,
    illustrative: true,
  },
  {
    id: "wedding-chauffeur",
    name: "Wedding Chauffeur Services",
    description:
      "Plan elegant private transportation for wedding couples, family members and guests, with vehicle options suited to the occasion.",
    image: GENERATED_SERVICE_IMAGES.wedding,
    illustrative: true,
  },
  {
    id: "casino-transportation",
    name: "Casino Transportation",
    description:
      "Arrange comfortable private transportation to and from casino venues, entertainment destinations and evening events.",
    image: GENERATED_SERVICE_IMAGES.casino,
    illustrative: true,
  },
  {
    id: "birthday-transportation",
    name: "Birthday & Celebration Transportation",
    description:
      "Make birthdays, anniversaries and special celebrations more convenient with private transportation for individuals, families and groups.",
    image: GENERATED_SERVICE_IMAGES.birthday,
    illustrative: true,
  },
];

export const ALL_SERVICES = [...MAIN_SERVICES, ...OCCASION_SERVICES];

export const SERVICE_FAQS = [
  {
    q: "What transportation services does Europe Airport Taxi offer?",
    a: "The service range includes airport transfers, city-to-city and long-distance journeys, hourly and private chauffeur options, business travel, family and group transportation, and transport for weddings, evenings and other celebrations. Availability must be confirmed for each journey.",
  },
  {
    q: "Can I arrange private airport transportation?",
    a: "You can use the journey planner to prepare an airport pickup or departure itinerary. The current form shows a demo summary only; it does not send an enquiry, reserve a vehicle or confirm an airport transfer.",
  },
  {
    q: "Do you offer city-to-city taxi services?",
    a: "Private city-to-city transportation is one of the stated service options. Enter both addresses in the planner to review your intended journey; route and vehicle availability still require confirmation.",
  },
  {
    q: "Can I arrange a chauffeur by the hour?",
    a: "Hourly chauffeur transportation can be planned for meetings, sightseeing, shopping and personalised itineraries. The current journey planner does not calculate hourly prices or confirm a chauffeur.",
  },
  {
    q: "Do you provide transportation for business travellers?",
    a: "Business and executive travel options cover meetings, conferences, exhibitions and appointments. Corporate accounts, automatic invoicing and negotiated rates are not currently connected on this website.",
  },
  {
    q: "Which vehicles are suitable for families and groups?",
    a: "The Premium MPV category is listed for up to 7 passengers and 6 suitcases. Minibus categories cover 8–16 passengers, with luggage depending on the vehicle configuration. Exact suitability and availability must be confirmed.",
  },
  {
    q: "Can I arrange transportation for a wedding?",
    a: "Wedding transportation can be planned for couples, family members and guests. Discuss passenger numbers, addresses, timing and vehicle preferences with the provider before relying on any arrangement.",
  },
  {
    q: "Do you provide transportation for parties and nightlife events?",
    a: "Private transportation for evening events, nightlife destinations and return journeys is a stated service option. Availability and pickup arrangements depend on the specific journey.",
  },
  {
    q: "Can I arrange transportation to and from casino venues?",
    a: "Transportation to and from casino and entertainment venues can be planned as a private journey. This service information concerns transport only and does not promote gambling or confirm venue access.",
  },
  {
    q: "Do you offer birthday and special-occasion transportation?",
    a: "Private transportation can be planned for birthdays, anniversaries and other celebrations, with sedan, MPV and minibus categories for different group sizes. Vehicle availability is not guaranteed by the planner.",
  },
  {
    q: "Can I arrange long-distance or cross-border journeys?",
    a: "Long-distance, regional and cross-border journeys are included in the service range. Any international journey remains subject to route, provider, local regulatory and vehicle confirmation.",
  },
  {
    q: "How can I choose a suitable vehicle?",
    a: "Consider passengers, suitcases, accessibility needs and the occasion. Sedans are listed for up to 3 passengers and 2 suitcases, MPVs for up to 7 passengers and 6 suitcases, and minibuses for 8–16 passengers depending on configuration.",
  },
  {
    q: "How can I request a price for my journey?",
    a: "The current planner does not provide prices or send requests. It creates an on-screen demo summary of your pickup, destination, date, time and passengers. Online pricing, enquiries and booking confirmation are not yet connected.",
  },
  {
    q: "Can I arrange a return journey?",
    a: "You can add a return date and time to the demo journey preview. This records both legs in the on-screen summary only; it does not reserve outbound or return transportation.",
  },
];

export function servicesHead(image: string) {
  const socialMeta = image
    ? [
        { property: "og:image", content: image },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: "Illustrative European airport chauffeur services" },
        { name: "twitter:image", content: image },
      ]
    : [];
  return {
    meta: [
      { title: SERVICES_TITLE },
      { name: "description", content: SERVICES_DESCRIPTION },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: SERVICES_TITLE },
      { property: "og:description", content: SERVICES_DESCRIPTION },
      { property: "og:url", content: SERVICES_URL },
      { property: "og:type", content: "website" },
      ...socialMeta,
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SERVICES_TITLE },
      { name: "twitter:description", content: SERVICES_DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: SERVICES_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              "@id": SERVICES_URL + "#page",
              name: SERVICES_TITLE,
              description: SERVICES_DESCRIPTION,
              url: SERVICES_URL,
              isPartOf: {
                "@type": "WebSite",
                name: "Europe Airport Taxi",
                url: "https://europeairporttaxi.com/",
              },
              breadcrumb: { "@id": SERVICES_URL + "#breadcrumb" },
              mainEntity: { "@id": SERVICES_URL + "#services" },
            },
            {
              "@type": "ItemList",
              "@id": SERVICES_URL + "#services",
              name: "Private taxi and chauffeur services",
              numberOfItems: ALL_SERVICES.length,
              itemListElement: ALL_SERVICES.map((service, index) => ({
                "@type": "ListItem",
                position: index + 1,
                item: {
                  "@type": "Service",
                  name: service.name,
                  description: service.description,
                  url: SERVICES_URL + "#" + service.id,
                  provider: { "@type": "Organization", name: "Europe Airport Taxi" },
                  areaServed: { "@type": "Place", name: "Europe" },
                },
              })),
            },
            {
              "@type": "BreadcrumbList",
              "@id": SERVICES_URL + "#breadcrumb",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://europeairporttaxi.com/",
                },
                { "@type": "ListItem", position: 2, name: "Services", item: SERVICES_URL },
              ],
            },
            {
              "@type": "FAQPage",
              "@id": SERVICES_URL + "#faq",
              mainEntity: SERVICE_FAQS.map((faq) => ({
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

import coastalRoad from "@/assets/hero-slide-coastal-road.jpg";
import familyResort from "@/assets/hero-slide-family-resort.jpg";
import { PHOTOS, type Photo } from "@/components/home/photos";
import { GENERATED_SERVICE_IMAGES } from "./servicesPhotos";

export const SERVICES_URL = "https://europeairporttaxi.com/services/";
export const SERVICES_TITLE = "Private Taxi & Chauffeur Services | Europe Airport Taxi";
export const SERVICES_DESCRIPTION =
  "Explore private airport taxis, city-to-city journeys, chauffeur hire, business travel, weddings and special-occasion transportation across Europe.";

export type ServiceRecord = {
  path?:
    | "/airports/"
    | "/services/city-to-city-taxi/"
    | "/services/hourly-taxi-service/"
    | "/services/private-chauffeur/"
    | "/services/business-executive-taxi/"
    | "/services/family-group-taxi/"
    | "/services/wedding-taxi-service/"
    | "/services/night-party-taxi-service/"
    | "/services/casino-taxi-service/"
    | "/services/birthday-taxi-service/";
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
    path: "/airports/",
    name: "Airport Taxi Service",
    description:
      "Plan private airport pickups and departures connecting European airports with hotels, homes, business destinations and surrounding cities.",
    image: { src: airportPhoto.src, alt: airportPhoto.alt },
    illustrative: false,
    photo: airportPhoto,
  },
  {
    id: "city-to-city-transfers",
    path: "/services/city-to-city-taxi/",
    name: "City-to-City Taxi",
    description:
      "Arrange a private taxi between cities. Share both addresses, your preferred departure and any stops along the way.",
    image: {
      src: coastalRoad,
      alt: "Illustrative black sedan travelling along a scenic European coastal road",
    },
    illustrative: true,
  },
  {
    id: "hourly-taxi-service",
    path: "/services/hourly-taxi-service/",
    name: "Hourly Taxi Service",
    description:
      "Choose a start time, hire duration and stops for meetings, shopping or sightseeing. Agree waiting time and costs before travelling.",
    image: GENERATED_SERVICE_IMAGES.hourly,
    illustrative: true,
  },
  {
    id: "private-chauffeur",
    path: "/services/private-chauffeur/",
    name: "Private Chauffeur Service",
    description:
      "Discover personalised chauffeur-driven transportation for business, leisure and everyday private journeys.",
    image: GENERATED_SERVICE_IMAGES.private,
    illustrative: true,
  },
  {
    id: "business-travel",
    path: "/services/business-executive-taxi/",
    name: "Business & Executive Taxi",
    description:
      "Coordinate executive airport taxis, hotel pickups and business journeys between meetings, conferences and roadshows.",
    image: GENERATED_SERVICE_IMAGES.business,
    illustrative: true,
  },
  {
    id: "group-transportation",
    path: "/services/family-group-taxi/",
    name: "Family & Group Taxi",
    description:
      "Compare minivans and minibuses for family holidays and group airport pickups. Check child seats, pushchairs and cases together.",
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
      "Planning a longer ride to a rural address or a remote resort? Include access details, rest breaks and any return pickup in your request.",
    image: GENERATED_SERVICE_IMAGES.longDistance,
    illustrative: true,
  },
];

export const OCCASION_SERVICES: ServiceRecord[] = [
  {
    id: "night-party-transportation",
    path: "/services/night-party-taxi-service/",
    name: "Night Party Taxi Service",
    description:
      "Arrange private transportation for evening events, parties, nightlife destinations and return journeys.",
    image: GENERATED_SERVICE_IMAGES.nightlife,
    illustrative: true,
  },
  {
    id: "wedding-chauffeur",
    path: "/services/wedding-taxi-service/",
    name: "Wedding Taxi Service",
    description:
      "Plan elegant private transportation for wedding couples, family members and guests, with vehicle options suited to the occasion.",
    image: GENERATED_SERVICE_IMAGES.wedding,
    illustrative: true,
  },
  {
    id: "casino-transportation",
    path: "/services/casino-taxi-service/",
    name: "Casino Taxi Service",
    description:
      "Arrange comfortable private transportation to and from casino venues, entertainment destinations and evening events.",
    image: GENERATED_SERVICE_IMAGES.casino,
    illustrative: true,
  },
  {
    id: "birthday-transportation",
    path: "/services/birthday-taxi-service/",
    name: "Birthday Taxi Service",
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
    a: "You can plan an airport taxi, a ride between cities or a private chauffeur by the hour. For business trips, family holidays and celebrations, compare vehicles and confirm each pickup with the provider.",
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
    q: "Can I hire a taxi by the hour?",
    a: "Request a taxi for an agreed period, including stops for meetings, sightseeing or shopping. The hourly planner previews your itinerary. Confirm availability, waiting time and charges separately.",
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
                  url: service.path
                    ? new URL(service.path, SERVICES_URL).href
                    : SERVICES_URL + "#" + service.id,
                  provider: {
                    "@type": "Organization",
                    "@id": "https://europeairporttaxi.com/#organization",
                    name: "Europe Airport Taxi",
                  },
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

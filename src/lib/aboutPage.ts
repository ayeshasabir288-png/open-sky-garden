import { GENERATED_SERVICE_IMAGES } from "./servicesPhotos";
import { PHOTOS } from "@/components/home/photos";
import { ALL_SERVICES } from "./services";
export const ABOUT_URL = "https://europeairporttaxi.com/about/";
export const ABOUT_TITLE = "About Us | Europe Airport Taxi & Chauffeur Services";
export const ABOUT_DESCRIPTION =
  "Learn about Europe Airport Taxi, our approach to private transportation, premium vehicle options and personalised journeys across Europe.";
export const ABOUT_HERO = GENERATED_SERVICE_IMAGES.business;
export const ABOUT_CLOSING = PHOTOS["dest-netherlands"];
export const ABOUT_GROUPS = [
  {
    title: "Airport & Intercity Travel",
    ids: ["airport-transfers", "city-to-city-transfers", "long-distance-taxi"],
    image: GENERATED_SERVICE_IMAGES.longDistance,
    text: "From airport arrivals to journeys between cities, start with where you need to be and the people travelling with you.",
  },
  {
    title: "Chauffeur & Business Travel",
    ids: ["hourly-taxi-service", "private-chauffeur", "business-travel"],
    image: GENERATED_SERVICE_IMAGES.hourly,
    text: "Consider private transportation around appointments, business destinations and a personalised schedule.",
  },
  {
    title: "Family & Group Travel",
    ids: ["group-transportation"],
    image: GENERATED_SERVICE_IMAGES.birthday,
    text: "Keep your party’s seating and luggage requirements together when comparing suitable vehicle categories.",
  },
  {
    title: "Events & Special Occasions",
    ids: [
      "night-party-transportation",
      "wedding-chauffeur",
      "casino-transportation",
      "birthday-transportation",
    ],
    image: GENERATED_SERVICE_IMAGES.wedding,
    text: "Plan transportation as part of your occasion, considering guest numbers, pickup arrangements and any return journey.",
  },
].map((group) => ({
  ...group,
  services: group.ids.map((id) => ALL_SERVICES.find((service) => service.id === id)!),
}));
export const ABOUT_FAQS = [
  {
    q: "What is Europe Airport Taxi?",
    a: "Europe Airport Taxi is a private transportation brand focused on airport journeys, city-to-city travel, chauffeur services and transportation for business, families and special occasions. This website helps you explore services, vehicle categories and destination information; individual arrangements and availability need confirmation.",
  },
  {
    q: "What transportation services does Europe Airport Taxi offer?",
    a: "The service categories cover airport and intercity travel, chauffeur and business travel, family and group transportation, and events and special occasions. Explore the Services page for the eleven service options. Availability depends on the intended journey and requires confirmation.",
  },
  {
    q: "Which European destinations can I explore?",
    a: "You can explore the airport and country directories, individual airport guides and illustrative city-to-city itineraries. These are travel-information resources, not a guarantee of operational coverage or vehicle availability at every destination.",
  },
  {
    q: "What vehicle categories are available?",
    a: "The established categories are Standard Sedan, Executive Sedan, Luxury VIP, Premium MPV and Premium Minibus. Models are illustrative examples, not guaranteed vehicles. Compare approved passenger and luggage guidelines on the Fleet page and confirm suitability separately.",
  },
  {
    q: "Can I arrange transportation for business travel?",
    a: "Business and executive travel is one of the service categories. Prepare your office, hotel or event addresses, schedule, passenger numbers and luggage requirements. No connected corporate account, automatic invoicing or live booking confirmation is available on this website.",
  },
  {
    q: "Are there vehicle options for families and groups?",
    a: "The Premium MPV category is listed for up to 7 passengers and 6 suitcases; Premium Minibus for 8–16 passengers with configuration-dependent luggage space. Check suitcase dimensions, seating and any equipment requirements with the provider before arranging travel.",
  },
  {
    q: "Can I arrange transportation for weddings and special occasions?",
    a: "Wedding chauffeur services, nightlife transportation, casino transportation and birthday or celebration transportation are listed service options. Consider the people travelling, timings, destinations and return arrangements. No specific vehicle or availability is guaranteed.",
  },
  {
    q: "How can I plan my journey?",
    a: "Use the existing homepage journey planner to enter pickup and drop-off locations, date, time and passenger count. It creates an on-screen demo summary only. It does not send an enquiry, check live availability, reserve a vehicle, confirm a booking or take payment.",
  },
  {
    q: "How can I contact Europe Airport Taxi?",
    a: "The contact area is linked below, but the business email, telephone number and address have not yet been published. No working contact channel or enquiry form is available here. The journey planner is a demo and does not send a message to the team.",
  },
  {
    q: "Can I request a personalised travel arrangement?",
    a: "Prepare the addresses, schedule, passenger count, luggage and any special requirements for your intended journey. Discuss these with the provider before agreeing arrangements. The current website cannot submit personalised requests or confirm additional equipment, stops or vehicle availability.",
  },
];
export function aboutHead(image: string) {
  const organization = "https://europeairporttaxi.com/#organization";
  return {
    meta: [
      { title: ABOUT_TITLE },
      { name: "description", content: ABOUT_DESCRIPTION },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: ABOUT_TITLE },
      { property: "og:description", content: ABOUT_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: ABOUT_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: ABOUT_TITLE },
      { name: "twitter:description", content: ABOUT_DESCRIPTION },
      ...(image
        ? [
            { property: "og:image", content: image },
            { property: "og:image:alt", content: ABOUT_HERO.alt },
            { name: "twitter:image", content: image },
          ]
        : []),
    ],
    links: [{ rel: "canonical", href: ABOUT_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "AboutPage",
              "@id": ABOUT_URL + "#page",
              url: ABOUT_URL,
              name: ABOUT_TITLE,
              description: ABOUT_DESCRIPTION,
              inLanguage: "en-GB",
              about: { "@id": organization },
              publisher: { "@id": organization },
              breadcrumb: { "@id": ABOUT_URL + "#breadcrumb" },
            },
            {
              "@type": "Organization",
              "@id": organization,
              name: "Europe Airport Taxi",
              url: "https://europeairporttaxi.com/",
            },
            {
              "@type": "BreadcrumbList",
              "@id": ABOUT_URL + "#breadcrumb",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://europeairporttaxi.com/",
                },
                { "@type": "ListItem", position: 2, name: "About", item: ABOUT_URL },
              ],
            },
            {
              "@type": "FAQPage",
              "@id": ABOUT_URL + "#faq",
              mainEntity: ABOUT_FAQS.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }),
      },
    ],
  };
}

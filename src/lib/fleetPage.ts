import { FLEET_VEHICLES } from "@/components/home/FleetCarousel";
import { GENERATED_SERVICE_IMAGES } from "./servicesPhotos";

export const FLEET_URL = "https://europeairporttaxi.com/fleet/";
export const FLEET_TITLE = "Premium Taxi & Chauffeur Fleet | Europe Airport Taxi";
export const FLEET_DESCRIPTION =
  "Explore our premium taxi and chauffeur fleet, including Mercedes sedans, BMW executive cars, spacious MPVs and minibuses for private travel across Europe.";
export const FLEET_SOCIAL = FLEET_VEHICLES[2]!.img;
export const FLEET_CLOSING = GENERATED_SERVICE_IMAGES.private;
const descriptions = [
  "A comfortable and practical choice for individuals and small groups seeking private transportation between airports, hotels, business destinations and European cities.",
  "An executive vehicle option designed for business travellers and passengers who appreciate refined comfort and a professional travel experience.",
  "A luxury vehicle category for passengers seeking an elevated private chauffeur experience, refined surroundings and comfortable travel.",
  "A spacious private transportation option for families, groups and business travellers requiring additional passenger and luggage space.",
  "A flexible group transportation option for larger parties travelling together, with seating and luggage arrangements dependent on the selected vehicle configuration.",
];
const journeys = [
  [
    "Airport transfers",
    "Individual travellers and couples",
    "Everyday business journeys",
    "City-to-city travel",
  ],
  ["Executive travel", "Corporate meetings", "Business airport transfers", "Private city journeys"],
  [
    "VIP transportation",
    "Executive appointments",
    "Weddings and special occasions",
    "Premium private journeys",
  ],
  ["Family airport transfers", "Small groups", "Business delegations", "Long-distance journeys"],
  ["Larger groups", "Corporate events", "Wedding guests", "Conferences and exhibitions"],
];
export const FLEET_SHOWCASES = FLEET_VEHICLES.map((vehicle, index) => ({
  ...vehicle,
  id: ["standard-sedan", "executive-sedan", "luxury-vip", "premium-mpv", "premium-minibus"][index]!,
  category: index === 3 ? "Premium MPV" : index === 4 ? "Premium Minibus" : vehicle.name,
  description: descriptions[index]!,
  journeys: journeys[index]!,
}));
export const FLEET_CAPACITY_NOTE =
  "Passenger and luggage figures are category guidelines, not a guarantee for a particular vehicle. Luggage capacity varies with suitcase dimensions, passenger count and vehicle configuration. Confirm suitability and availability for your journey; specific models are examples only.";
export const FLEET_FAQS = [
  {
    q: "What vehicle categories does Europe Airport Taxi offer?",
    a: "The fleet categories are Standard Sedan, Executive Sedan, Luxury VIP, Premium MPV and Premium Minibus. The models shown are illustrative examples; the specific vehicle and local availability require confirmation.",
  },
  {
    q: "Which vehicle is suitable for an airport transfer?",
    a: "Start with your passenger count and luggage. A sedan is listed for up to 3 passengers and 2 suitcases; an MPV for up to 7 passengers and 6 suitcases. Larger groups can consider a minibus, subject to configuration and availability.",
  },
  {
    q: "How many passengers can travel in a standard sedan?",
    a: "The approved Standard Sedan category is listed for up to 3 passengers, with up to 2 suitcases. Confirm luggage dimensions and the actual vehicle configuration before arranging travel.",
  },
  {
    q: "Which vehicle is best for business travellers?",
    a: "Executive Sedan is intended for business and executive journeys. Luxury VIP is another option for passengers seeking a more elevated chauffeur experience. Choose according to passenger numbers, luggage and your requirements rather than the model alone.",
  },
  {
    q: "What is the difference between Executive Sedan and Luxury VIP?",
    a: "Executive Sedan uses a BMW 5 Series or similar as its example; Luxury VIP uses a Mercedes S-Class or similar. Both are listed for up to 3 passengers and 2 suitcases. Exact interiors, features, models and availability must be confirmed.",
  },
  {
    q: "Which vehicle is suitable for families with luggage?",
    a: "Premium MPV is listed for up to 7 passengers and 6 suitcases. Consider the dimensions of every bag and any additional equipment. A larger vehicle may be needed if the luggage does not suit the available configuration.",
  },
  {
    q: "How many passengers can travel in a Mercedes V-Class?",
    a: "The Premium MPV category, illustrated by a Mercedes V-Class or similar, is listed for up to 7 passengers. The actual model and seating configuration are not guaranteed.",
  },
  {
    q: "Are minibuses available for larger groups?",
    a: "Premium Minibus is a category for groups of 8–16 passengers, illustrated by a Mercedes Sprinter or similar. Availability requires a journey-specific check, and luggage space depends on the selected configuration.",
  },
  {
    q: "How much luggage can I bring?",
    a: "The three sedan categories are listed for up to 2 suitcases, and the MPV for up to 6. Minibus luggage space is configuration dependent. Suitcase dimensions, extra bags and passenger numbers affect suitability; the planner does not validate luggage capacity.",
  },
  {
    q: "Can I request a specific vehicle model?",
    a: "You can discuss a preferred model with the provider, but the vehicles shown are examples of categories and no particular model is guaranteed. The current website does not send vehicle requests or check live availability.",
  },
  {
    q: "Can I request child seats or additional equipment?",
    a: "Confirm any child-seat or equipment requirements with the provider before arranging travel. No equipment availability or policy is verified here, and the current planner has no equipment-request field.",
  },
  {
    q: "How do I select a vehicle for my journey?",
    a: "Compare the category guidance with your passengers, luggage and journey type, then use the journey planner to review your intended trip. Vehicle buttons lead to the planner without preselecting a category. The planner produces an on-screen demo only; it does not reserve a vehicle, send an enquiry, confirm a booking or take payment.",
  },
];
export function fleetHead(image: string) {
  return {
    meta: [
      { title: FLEET_TITLE },
      { name: "description", content: FLEET_DESCRIPTION },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: FLEET_TITLE },
      { property: "og:description", content: FLEET_DESCRIPTION },
      { property: "og:url", content: FLEET_URL },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: FLEET_TITLE },
      { name: "twitter:description", content: FLEET_DESCRIPTION },
      ...(image
        ? [
            { property: "og:image", content: image },
            {
              property: "og:image:alt",
              content: "Illustrative black Mercedes S-Class, an example Luxury VIP vehicle",
            },
            { name: "twitter:image", content: image },
          ]
        : []),
    ],
    links: [{ rel: "canonical", href: FLEET_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              "@id": FLEET_URL + "#page",
              url: FLEET_URL,
              name: FLEET_TITLE,
              description: FLEET_DESCRIPTION,
              inLanguage: "en-GB",
              breadcrumb: { "@id": FLEET_URL + "#breadcrumb" },
              mainEntity: { "@id": FLEET_URL + "#categories" },
            },
            {
              "@type": "BreadcrumbList",
              "@id": FLEET_URL + "#breadcrumb",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://europeairporttaxi.com/",
                },
                { "@type": "ListItem", position: 2, name: "Fleet", item: FLEET_URL },
              ],
            },
            {
              "@type": "ItemList",
              "@id": FLEET_URL + "#categories",
              itemListElement: FLEET_SHOWCASES.map((vehicle, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: vehicle.category,
                url: FLEET_URL + "#" + vehicle.id,
                description: `${vehicle.model}. ${vehicle.passengers}. ${vehicle.luggage}. ${vehicle.description} Models are illustrative; suitability and availability require confirmation.`,
              })),
            },
            {
              "@type": "FAQPage",
              "@id": FLEET_URL + "#faq",
              mainEntity: FLEET_FAQS.map((faq) => ({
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

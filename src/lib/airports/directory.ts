import { AIRPORTS } from "./index";
import { PHOTOS } from "@/components/home/photos";
import type { Photo } from "@/components/home/photos";

export const DIRECTORY_TITLE = "Airport Taxi Europe | 24/7 Private Airport Pickup";
export const DIRECTORY_DESCRIPTION =
  "Explore major European airports and 24/7 private taxi services. Find airport pickup options, comfortable vehicles and onward travel with Europe Airport Taxi.";
export const DIRECTORY_URL = "https://europeairporttaxi.com/airports/";
export const DIRECTORY_COUNTRIES = [...new Set(AIRPORTS.map((a) => a.country))].map((name) => ({
  name,
  count: AIRPORTS.filter((a) => a.country === name).length,
}));
export const COUNTRY_PHOTOS: Record<string, Photo> = {
  Germany: PHOTOS["dest-germany"],
  Netherlands: PHOTOS["dest-netherlands"],
  France: PHOTOS["dest-france"],
  Spain: PHOTOS["dest-spain"],
  Italy: PHOTOS["dest-italy"],
  "United Kingdom": PHOTOS["airport-lhr"],
};
export const DIRECTORY_NAMES: Record<string, string> = {
  FRA: "Frankfurt Airport",
  AMS: "Amsterdam Schiphol Airport",
  CDG: "Paris Charles de Gaulle Airport",
  BCN: "Barcelona El Prat Airport",
  FCO: "Rome Fiumicino Airport",
  LHR: "London Heathrow Airport",
};
/** Summaries follow the existing source-attributed airport records, not new service promises. */
export const DIRECTORY_ROUTES: Record<string, { destination: string; text: string }> = {
  FRA: {
    destination: "Frankfurt City Centre",
    text: "Plan the final address, not only Frankfurt Hauptbahnhof. The airport guide compares regional trains, taxis and prearranged road travel.",
  },
  AMS: {
    destination: "Amsterdam City Centre",
    text: "Schiphol has a railway station beneath the terminal. Compare the station-to-hotel connection with a direct road journey to your address.",
  },
  CDG: {
    destination: "Central Paris",
    text: "Your arrival terminal matters when reaching the RER B or a pickup location. Check the Paris guide before choosing the onward connection.",
  },
  BCN: {
    destination: "Barcelona City Centre",
    text: "Terminal 1 and Terminal 2 have different rail access. Choose your city destination first, then compare buses, rail and road transport.",
  },
  FCO: {
    destination: "Central Rome",
    text: "Roma Termini is a useful rail destination, but not every hotel is nearby. Include the last leg through Rome when planning your journey.",
  },
  LHR: {
    destination: "Central London",
    text: "Heathrow’s rail options serve different London stations. Compare your terminal, luggage and final address rather than assuming one central stop suits everyone.",
  },
};
export const DIRECTORY_FAQS = [
  {
    q: "How do I arrange a private airport taxi in Europe?",
    a: "Start with your airport guide, then note your arrival terminal, destination, date, time, passengers and luggage. The journey planner on this website currently displays a preview only. To arrange transport, a provider must separately confirm availability, price and pickup instructions; submitting a preview here does not reserve a vehicle.",
  },
  {
    q: "Which European airports can I explore on your website?",
    a: "There are six completed guides: Frankfurt, Amsterdam Schiphol, Paris Charles de Gaulle, Barcelona El Prat, Rome Fiumicino and London Heathrow. Each has airport-specific transport information and links to official sources. The country filters show these existing guides, not every airport in Europe or a guarantee of private-transfer coverage.",
  },
  {
    q: "Are airport taxi services available 24 hours a day?",
    a: "Europe Airport Taxi describes its intended service as 24/7, subject to local vehicle availability. Overnight pickup, specific routes and operating arrangements must be confirmed before travel. This website cannot verify a live vehicle schedule. The 24/7 claim must be verified before production launch; a directory listing is not confirmation that a driver is available.",
  },
  {
    q: "What is the difference between standard pickup and Meet & Greet?",
    a: "Standard pickup means meeting at a location agreed with the provider, which may be a designated airport pickup area. The planned Meet & Greet option adds a chauffeur welcome and guidance towards the vehicle, with luggage assistance where available. Terminal access, greeting arrangements and any charges must be agreed for your airport.",
  },
  {
    q: "Where will I meet my chauffeur at the airport?",
    a: "There is no single meeting point that applies to all six airports. Your provider should supply the exact terminal, level and meeting location after confirming the arrangement. Follow those instructions rather than going automatically to a public taxi rank. The guides link to official airport information, but do not assign a Europe Airport Taxi chauffeur or meeting point.",
  },
  {
    q: "What happens if my flight is delayed?",
    a: "Contact the provider handling your journey and ask how an amended arrival time affects pickup. Flight monitoring is a planned integration, not a live feature on this website. No automatic driver rescheduling, free waiting period or delay policy is promised here. Check those terms before agreeing to transport.",
  },
  {
    q: "How is the price of an airport taxi calculated?",
    a: "A provider may consider the itinerary, vehicle category, passenger and luggage needs, pickup arrangements and any additional stops. Ask for the total and what is included before accepting. This directory does not calculate fares or publish invented prices; your journey preview is not a quotation. Local taxi tariffs and prearranged transfer prices can differ.",
  },
  {
    q: "Which vehicle should I choose for my luggage?",
    a: "Use the passenger and suitcase guidance in the vehicle section as a starting point. Standard, Executive and Luxury VIP categories show up to three passengers and two suitcases; the MPV shows up to seven passengers and six suitcases. For a minibus, luggage space depends on configuration. Tell the provider about pushchairs, mobility equipment or oversized bags and confirm the actual vehicle.",
  },
  {
    q: "Can I arrange an airport taxi for a family or group?",
    a: "An MPV or minibus may suit a family or group, depending on passenger numbers and luggage. Discuss children’s ages, suitable child seats and any accessibility needs before making arrangements. The website presents category guidance, not confirmed vehicles or child-seat inventory. Group travel and any special equipment remain subject to provider confirmation.",
  },
  {
    q: "Can I travel directly from an airport to my hotel?",
    a: "A prearranged private road journey can be planned to a hotel rather than a central railway station. Give the full hotel address and check where the vehicle can stop, particularly in pedestrianised areas. Airport-to-hotel taxi availability and the final drop-off point need confirmation; the guide does not guarantee access to every hotel entrance.",
  },
  {
    q: "Can I arrange a return journey to the airport?",
    a: "Plan the return as a separate itinerary with your departure terminal, flight time, pickup address and passengers. Ask the provider to confirm the pickup time and allow for check-in requirements and possible traffic. Return travel is a stated service option, but this preview cannot reserve either leg or guarantee a vehicle for your departure.",
  },
  {
    q: "Can I currently confirm and pay for my journey online?",
    a: "No. The existing interface is a journey preview until the live booking engine becomes available. It does not send an enquiry, confirm transport, reserve a chauffeur or collect payment. Vehicle selection on this page is guidance only and is not transferred into a booking. Do not treat the preview summary as a booking confirmation.",
  },
];

export function directoryHead(image: string) {
  const site = "https://europeairporttaxi.com/";
  return {
    meta: [
      { title: DIRECTORY_TITLE },
      { name: "description", content: DIRECTORY_DESCRIPTION },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: DIRECTORY_TITLE },
      { property: "og:description", content: DIRECTORY_DESCRIPTION },
      { property: "og:url", content: DIRECTORY_URL },
      { property: "og:type", content: "website" },
      { property: "og:image", content: image },
      {
        property: "og:image:alt",
        content: "Illustrative modern European airport panorama at golden hour",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: DIRECTORY_TITLE },
      { name: "twitter:description", content: DIRECTORY_DESCRIPTION },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: DIRECTORY_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              "@id": DIRECTORY_URL + "#page",
              name: DIRECTORY_TITLE,
              description: DIRECTORY_DESCRIPTION,
              url: DIRECTORY_URL,
              isPartOf: { "@type": "WebSite", name: "Europe Airport Taxi", url: site },
              publisher: { "@type": "Organization", name: "Europe Airport Taxi", url: site },
              breadcrumb: { "@id": DIRECTORY_URL + "#breadcrumb" },
              mainEntity: { "@id": DIRECTORY_URL + "#airports" },
            },
            {
              "@type": "ItemList",
              "@id": DIRECTORY_URL + "#airports",
              name: "Major European airport guides",
              numberOfItems: AIRPORTS.length,
              itemListElement: AIRPORTS.map((a, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: DIRECTORY_NAMES[a.code],
                url: DIRECTORY_URL + a.slug + "/",
              })),
            },
            {
              "@type": "BreadcrumbList",
              "@id": DIRECTORY_URL + "#breadcrumb",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: site },
                { "@type": "ListItem", position: 2, name: "Airports", item: DIRECTORY_URL },
              ],
            },
            {
              "@type": "FAQPage",
              "@id": DIRECTORY_URL + "#faq",
              mainEntity: DIRECTORY_FAQS.map((f) => ({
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

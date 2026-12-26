import type { Airport } from "./types";

export const FRANKFURT_TITLE = "Frankfurt Airport Taxi | 24/7 Private Chauffeur Service";
export const FRANKFURT_DESCRIPTION =
  "Plan your Frankfurt Airport taxi with Europe Airport Taxi. Explore private pickups, premium vehicles and chauffeur services to Frankfurt and beyond.";

export const FRANKFURT_DESTINATIONS = [
  {
    name: "Frankfurt City Centre",
    photoKey: "Frankfurt city centre",
    text: "Plan the last leg to your hotel or address, rather than treating the main station as your final destination. Compare a direct car journey with S8/S9 and local connections.",
  },
  {
    name: "Frankfurt Messe",
    photoKey: "Frankfurt Messe",
    text: "Check the entrance named on your event ticket: City, Galleria and Portalhaus serve different parts of the exhibition grounds. Give the exact entrance when planning your journey.",
    url: "https://www.messefrankfurt.com/frankfurt/de/anreise.html",
  },
  {
    name: "Frankfurt Financial District",
    photoKey: "Frankfurt Financial District",
    text: "Use the full office or hotel address for a business itinerary. Confirm the building entrance and your meeting schedule separately from your flight arrival time.",
    url: "https://en.hessen-tourismus.de/where-to-go/towns-and-cities/frankfurt-rhein-main",
  },
  {
    name: "Mainz",
    photoKey: "Mainz",
    text: "For a stay in Mainz, compare a direct journey to your address with the S8 route via Mainz Hauptbahnhof. Allow for the final connection from the station.",
  },
  {
    name: "Wiesbaden",
    photoKey: "Wiesbaden",
    text: "Choose your actual hotel or meeting address in Wiesbaden, not just the city name. S8/S9 provide a rail alternative; check the current route and destination station.",
  },
  {
    name: "Heidelberg",
    photoKey: "Heidelberg",
    text: "Prepare the complete address for a longer journey into the Rhine–Neckar region. Heidelberg’s main station and Old Town are different arrival points; check the final leg and any access restrictions.",
    url: "https://www.heidelberg-marketing.de/en/plan/arrival-and-departure",
  },
];

const serviceFaqs: Airport["faqs"] = [
  {
    q: "How do I arrange a Frankfurt Airport taxi?",
    a: "Start by entering your pickup, destination, date, time and passenger count in the journey planner. This website currently shows a demo summary only. A real transfer requires a provider to confirm the price, vehicle and pickup arrangements separately.",
  },
  {
    q: "Where would I meet a prearranged driver?",
    a: "Obtain written instructions for your actual arrival terminal and meeting point from your provider. A public taxi rank is not automatically a private-transfer pickup point. No Europe Airport Taxi meeting point is currently confirmed.",
  },
  {
    q: "Can I plan a journey from Frankfurt Airport to the city centre?",
    a: "Yes, you can preview a journey to your hotel or city address here. No car is reserved. For comparison, S8/S9 serve Frankfurt from the regional station at Terminal 1; allow for onward travel from your final station.",
  },
  {
    q: "What happens if my flight is delayed?",
    a: "Flight monitoring and arrival support are planned features, not operational services on this website. Discuss delay handling, revised meeting times and any waiting charges directly with your provider before arranging transport.",
  },
  {
    q: "Which vehicle suits my passengers and luggage?",
    a: "The illustrative sedan categories show 3 passengers and 2 suitcases; the V-Class category shows 7 passengers and 6 suitcases. A Sprinter category shows 8–16 passengers, with luggage space dependent on configuration. These are planning examples, not confirmed Frankfurt availability. Confirm bag sizes and vehicle capacity with a provider.",
  },
  {
    q: "Can families and groups plan a private transfer?",
    a: "Yes. Record the number of travellers, luggage and any child-seat or accessibility requirements before discussing a suitable vehicle. Child seats, accessible vehicles and group capacity are not confirmed by this preview.",
  },
  {
    q: "Can I include a return airport journey?",
    a: "The existing planner lets you add a return date and time to the demo summary. Confirm both pickup addresses, the departure terminal and the return arrangements separately with a provider; neither journey is booked here.",
  },
  {
    q: "How much does a private Frankfurt Airport taxi cost?",
    a: "This website does not quote private fares. Ask a provider for a written price covering your route, vehicle and any additional charges. For local airport taxis, confirm the applicable fare and payment method before departure.",
  },
  {
    q: "Are online booking confirmation and payments available?",
    a: "No. The form does not send an enquiry, reserve a driver, confirm availability or take payment. Vehicle preferences must be recorded separately because the current form has no vehicle-selection field.",
  },
];

export function frankfurtFaqs(airport: Airport): Airport["faqs"] {
  return [...serviceFaqs, ...airport.faqs];
}

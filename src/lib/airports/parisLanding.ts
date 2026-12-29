import type { Airport } from "./types";

export const destinations = [
  [
    "centre",
    "Paris City Centre",
    "For a hotel in the Marais or near the Louvre, give the street number and postcode. Ask reception where cars can stop if the entrance is pedestrianised.",
    "West façade of Notre-Dame in central Paris",
  ],
  [
    "disney",
    "Disneyland Paris",
    "For a journey from CDG to Disneyland Paris, specify your resort hotel or the agreed visitor drop-off. Count folded pushchairs when checking boot space.",
    "Disneyland Hotel at the entrance to Disneyland Park",
  ],
  [
    "defense",
    "La Défense",
    "Ask your host for the tower name and the vehicle entrance at street level. A meeting address on the pedestrian esplanade may take you to a different level.",
    "Office towers on the La Défense skyline",
  ],
  [
    "versailles",
    "Versailles",
    "For a palace visit, check the entrance on your ticket. If you are staying overnight, decide whether to leave your bags at the hotel first.",
    "Aerial view of the Palace of Versailles and its gardens",
  ],
  [
    "orly",
    "Paris Orly Airport",
    "Between flights, check your Orly departure terminal and bag drop deadline. Allow for passport control, baggage reclaim at CDG, traffic and security at Orly.",
    "Aerial view of Paris Orly Airport in 2007",
  ],
  [
    "nord",
    "Gare du Nord",
    "Tell the provider which train you are catching. Work back from the boarding deadline on your ticket, including time for any international checks.",
    "Platforms beneath the arched roof of Gare du Nord",
  ],
] as const;
export const parisFaqs: Airport["faqs"] = [
  {
    q: "What is a private Paris airport taxi?",
    a: "It is a car arranged for your party between the airport and an agreed address. For a private chauffeur from CDG, agree the fare and meeting point in advance. A taxi from the official rank is a separate option.",
  },
  {
    q: "How can I arrange transportation from CDG?",
    a: "Prepare your flight number, terminal, destination, date, passenger count and luggage details. Share them directly with a provider and obtain written confirmation of the price, vehicle and pickup arrangements.",
  },
  {
    q: "Where can I meet my driver at Charles de Gaulle?",
    a: "Use the meeting point in your confirmation. Check the terminal and hall after landing. If your flight arrives elsewhere, contact the driver or provider before moving between terminals.",
  },
  {
    q: "Can I travel from CDG to Paris city centre?",
    a: "Yes. For a private drop-off, agree the exact hotel entrance or another accessible address. The RER B also serves Gare du Nord and Châtelet–Les Halles.",
  },
  {
    q: "Can I arrange transportation to Disneyland Paris?",
    a: "Yes, subject to availability. Give the provider your resort hotel name or preferred drop-off point and confirm space for child seats, pushchairs and bags.",
  },
  {
    q: "Can I travel from CDG to Orly Airport?",
    a: "Yes. Give the provider both flight numbers and check whether you need to collect and recheck bags. Ask your airline about connection requirements before committing to a pickup time.",
  },
  {
    q: "How much does a Paris airport taxi cost?",
    a: "A private transfer needs a quote for your route, date, time and vehicle. Ask whether parking, waiting and extra stops are included. A regulated taxi fare from the rank does not establish your chauffeur price.",
  },
  {
    q: "What happens if my flight is delayed?",
    a: "Tell the provider as soon as you know your new arrival time. Ask whether the driver can still meet you, how long they can wait and whether any charges apply.",
  },
  {
    q: "Which vehicle suits my passengers and luggage?",
    a: "Check seats and boot space separately. Three passengers with three large suitcases exceed the example sedan’s two-case allowance. Ask about an MPV and confirm space for any oversized items.",
  },
  {
    q: "Can I request a child seat?",
    a: "Ask the provider before booking. Give the child’s age, height and weight, then confirm the seat type, availability, cost and remaining space for passengers.",
  },
  {
    q: "Can I plan a return airport journey?",
    a: "Yes. Select Add return journey and enter the date and time. Confirm the return address, departure terminal and pickup time separately with your provider.",
  },
  {
    q: "Does the journey planner confirm a booking?",
    a: "No. Selecting Preview Taxi shows an on-screen summary with no live prices or availability. It does not send an enquiry, reserve a vehicle or take payment.",
  },
];

export const comparison = [
  ["Door to door", "Agreed pickup and accessible drop-off", "Station to station", "Stop to stop"],
  [
    "Luggage",
    "Check boot space in advance",
    "Carry bags through stations",
    "Check space and operator rules",
  ],
  [
    "Group travel",
    "Agree the vehicle size together",
    "Each traveller needs a valid ticket",
    "Seats together may be limited",
  ],
  [
    "Connections",
    "Direct by road, subject to traffic",
    "RER B serves central Paris. A change may be needed.",
    "Express 9517 serves Saint-Denis Pleyel for onward connections.",
  ],
  [
    "Flexibility",
    "Choose addresses within the agreed route",
    "Fixed lines and stations",
    "Scheduled routes and stops",
  ],
];

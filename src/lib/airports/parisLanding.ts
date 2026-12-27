import type { Airport } from "./types";

export const destinations = [
  [
    "centre",
    "Paris City Centre",
    "For a hotel near the Louvre or in the Marais, use the street address and check where vehicles can stop.",
  ],
  [
    "disney",
    "Disneyland Paris",
    "Choose your resort hotel or the visitor drop-off area. Allow space for pushchairs alongside your bags.",
  ],
  [
    "defense",
    "La Défense",
    "Share the tower name and its road entrance. The pedestrian esplanade sits above several access roads.",
  ],
  [
    "versailles",
    "Versailles",
    "Distinguish the palace entrance from a hotel or station in town when you plan your drop-off.",
  ],
  [
    "orly",
    "Paris Orly Airport",
    "Check your onward terminal and leave room for baggage collection, traffic and check-in between flights.",
  ],
  [
    "nord",
    "Gare du Nord",
    "Use the station as your destination and allow time to reach the correct departure hall with your luggage.",
  ],
] as const;

export const parisFaqs: Airport["faqs"] = [
  {
    q: "How do I plan a pickup at Charles de Gaulle Airport?",
    a: "Enter CDG and your arrival terminal as the pickup, then add your destination, date, time and passenger count. The planner previews your details without sending a request or reserving a car.",
  },
  {
    q: "Where will I meet my driver at CDG?",
    a: "Confirm the meeting point and a contact number with your provider. Check the full terminal name on arrival, especially the letter for Terminal 2. Follow the agreed instructions after baggage reclaim.",
  },
  {
    q: "Can I travel from CDG to Paris city centre?",
    a: "Yes. For a private journey, provide the hotel name and street address. The RER B is another option for central stations such as Gare du Nord.",
  },
  {
    q: "What should I enter for Disneyland Paris?",
    a: "Use your hotel’s full name or the agreed visitor drop-off area. Ask about child seats in advance and include any folded pushchairs in your luggage count.",
  },
  {
    q: "How should I plan a transfer from CDG to Orly Airport?",
    a: "Check both terminals and your onward check-in deadline. Allow time for border formalities, bags, the road journey and security at Orly.",
  },
  {
    q: "How much luggage can I bring?",
    a: "The example sedans take up to two suitcases and the MPV up to six. Confirm oversized items and minibus capacity with your provider before choosing a vehicle.",
  },
  {
    q: "What happens if my flight is delayed?",
    a: "Contact your provider as soon as your arrival time changes. Ask how delays affect the meeting time, waiting charges and vehicle availability.",
  },
  {
    q: "Which vehicle suits my group?",
    a: "Compare seats and luggage space together. For example, three people with three large cases may need an MPV even though everyone could sit in a sedan. Confirm the configuration separately.",
  },
  {
    q: "How much does a Paris airport taxi cost?",
    a: "For a private transfer, request a quote for your addresses, timing and vehicle. Check what it includes. Regulated taxi fares are separate from private chauffeur quotes. This preview shows no live prices.",
  },
  {
    q: "Can I plan a return journey?",
    a: "Select the return option and enter your return date and time. Check your departure terminal and airline’s check-in guidance before agreeing a pickup time with the provider.",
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

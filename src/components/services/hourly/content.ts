import {
  BriefcaseBusiness,
  Hotel,
  Utensils,
  ShoppingBag,
  MapPinned,
  Route,
  CarFront,
  Users,
  CalendarClock,
  SlidersHorizontal,
  ClipboardCheck,
} from "lucide-react";
import frankfurt from "@/assets/photos/dest-frankfurt.webp.asset.json";

export const occasions = [
  [
    "Hourly Taxi for Business Meetings",
    "Work back from the first appointment. Include time at reception and tell the driver which office entrance to use for the next pickup.",
    "business",
    "Business traveller approaching a chauffeur outside a glass office building",
  ],
  [
    "Sightseeing Taxi Hire",
    "Start with the attraction that has a timed ticket. You might walk from a museum to a riverside café and arrange to rejoin the car there.",
    "sights",
    "Two passengers looking out at the Colosseum from the back seat",
  ],
  [
    "Shopping and Leisure Taxi Service",
    "Plan a collection near the last shop on each street. Leave room in the boot for purchases and agree whether you can return to the car between visits.",
    "shopping",
    "Shopper carrying bags towards an open car door on a boutique street",
  ],
  [
    "Half-Day and Full-Day Taxi Hire",
    "For a morning exhibition, give the hall number and lunch drop-off. If you need a return after an afternoon session, compare a longer hire with a separate ride.",
    "corporate",
    "Delegates walking towards a chauffeur and van at a conference centre",
  ],
  [
    "Multiple-Stop Taxi Journeys",
    "List who gets in at each hotel, how many bags they bring and where they leave. Choose a vehicle for the busiest part of the route.",
    "family",
    "Family with suitcases meeting a chauffeur beside a passenger van",
  ],
  [
    "Hourly Taxi for Special Occasions",
    "For a wedding, allow time for photographs between the ceremony and reception. Decide whether the car should wait or return at an agreed time.",
    "wedding",
    "Wedding couple beside a dark executive car at a stone entrance",
  ],
];

export const schedule = [
  { icon: Hotel, time: "09:00", title: "Hotel pickup", note: "Meet at the lobby entrance." },
  {
    icon: BriefcaseBusiness,
    time: "10:00",
    title: "Business meeting",
    note: "Allow time for reception.",
  },
  { icon: Utensils, time: "12:30", title: "Lunch appointment", note: "Meet guests across town." },
  {
    icon: ShoppingBag,
    time: "14:00",
    title: "Shopping or second meeting",
    note: "Agree the next collection point.",
  },
  {
    icon: MapPinned,
    time: "16:00",
    title: "Return to hotel",
    note: "Finish at the original entrance.",
  },
];
export const cities: [string, string, string, string, string][] = [
  [
    "Frankfurt",
    "Combine a morning in the banking district with an afternoon at Messe Frankfurt. Check the hall number before setting the drop-off time.",
    "frankfurt",
    frankfurt.url,
    "Frankfurt skyline above the river Main",
  ],
  [
    "Paris",
    "Pair a Right Bank appointment with shopping in Saint-Germain. Allow time for a river crossing and agree where to meet after the last boutique.",
    "paris-cdg",
    "/images/paris-cdg/seine.webp",
    "Eiffel Tower and Seine seen from Tour Saint-Jacques",
  ],
  [
    "Amsterdam",
    "Plan a walk along the canals between stops. Pick a street accessible by car for the onward journey to a meeting in Zuidas.",
    "amsterdam-schiphol",
    "/images/amsterdam-ams/canal.webp",
    "Boat passing beneath a bridge on an Amsterdam canal",
  ],
  [
    "Barcelona",
    "Match a visit to Fira Gran Via with dinner in the Eixample. Include time to leave the exhibition hall and reach your pickup point.",
    "barcelona",
    "/images/barcelona-bcn/centre.webp",
    "Fountains and buildings around Plaça de Catalunya",
  ],
  [
    "Rome",
    "Use a timed Colosseum entry as the starting point for your schedule. Group nearby sights into a walking route before rejoining the car.",
    "rome-fiumicino",
    "/images/rome-fco/centre.webp",
    "Rome skyline with the Vittoriano above the rooftops",
  ],
  [
    "London",
    "Connect City offices with a West End theatre booking. Set the evening drop-off around curtain time and ask separately about a late return.",
    "london-heathrow",
    "/images/heathrow-lhr/centre.webp",
    "Nelson’s Column in Trafalgar Square, London",
  ],
];
export const benefits = [
  {
    icon: CalendarClock,
    title: "Flexible Taxi Service",
    text: "Start with fixed appointments and leave a buffer around the stops that can move.",
  },
  {
    icon: CarFront,
    title: "Premium Vehicle Options",
    text: "Compare seat and bag capacities before deciding between a saloon and a larger vehicle.",
  },
  {
    icon: Users,
    title: "Private Transportation",
    text: "Plan the journey around your own party, whether you travel alone or with guests.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Business and Executive Travel",
    text: "Include the right entrance for each office so visitors know where to meet.",
  },
  {
    icon: Route,
    title: "Multiple Destination Planning",
    text: "Review the whole route together to avoid doubling back between appointments.",
  },
  {
    icon: SlidersHorizontal,
    title: "Personalised Travel Arrangements",
    text: "Flag a pushchair, bulky samples or extra boarding time for confirmation in advance.",
  },
];
export const comparison = [
  ["Journey purpose", "A schedule of appointments", "A flight connection", "Travel between cities"],
  [
    "Multiple stops",
    "List each visit in order",
    "Agree any extra pickup",
    "Request a stop en route",
  ],
  [
    "Requested duration",
    "Specify start and finish",
    "Plan around the flight",
    "Allow for the road journey",
  ],
  [
    "Waiting arrangements",
    "Check whether waits count towards the hire",
    "Check airport pickup terms",
    "Discuss any planned breaks",
  ],
  [
    "Route flexibility",
    "Check changes with the provider",
    "Set pickup and destination",
    "Agree the intercity route",
  ],
  [
    "Pricing structure",
    "Check the time charge and any mileage limit",
    "Request a fare for the airport route",
    "Request a quote for the route and stops",
  ],
  [
    "Best suited to",
    "A roadshow or a day out",
    "Travellers arriving or departing",
    "Travellers heading to another city",
  ],
];
export const steps = [
  {
    icon: CalendarClock,
    title: "Plan Your Schedule",
    text: "Enter the pickup, local start time, duration and stops to preview your day.",
  },
  {
    icon: CarFront,
    title: "Choose Your Vehicle",
    text: "Compare the fleet with your group size, luggage and seating needs.",
  },
  {
    icon: ClipboardCheck,
    title: "Confirm Your Hourly Taxi Booking",
    text: "Ask for written confirmation of the hours, route, vehicle, price and terms for extra time.",
  },
  {
    title: "Travel in Comfort",
    text: "Once booked, meet at the confirmed pickup point with your itinerary to hand.",
  },
];
export const labels: Record<string, string> = { MPV: "Premium MPV", Minibus: "Premium Minibus" };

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
    "Business Meetings and Roadshows",
    "For business roadshows, list each office entrance and the time you need to be inside. Leave room for conference registration and traffic between meetings.",
    "business",
    "Business traveller approaching a chauffeur outside a glass office building",
  ],
  [
    "Shopping and Luxury Experiences",
    "Choose a meeting point near the boutiques and plan when to collect your purchases. Allow space in the boot for bags as well as luggage.",
    "shopping",
    "Shopper carrying bags towards an open car door on a boutique street",
  ],
  [
    "Private Sightseeing",
    "Build a city tour around timed museum tickets. Decide which viewpoints deserve a longer visit and which you would be happy to pass on the way.",
    "sights",
    "Two passengers looking out at the Colosseum from the back seat",
  ],
  [
    "Corporate Events",
    "For executive transportation to exhibitions or conferences, match each guest’s arrival to the correct hall. Agree on a collection point away from the main exit crowds.",
    "corporate",
    "Delegates walking towards a chauffeur and van at a conference centre",
  ],
  [
    "Weddings and Special Occasions",
    "Work back from the ceremony time. Coordinate hotel pickups, a stop for photographs and the arrival of your party at the reception.",
    "wedding",
    "Wedding couple beside a dark executive car at a stone entrance",
  ],
  [
    "Family and Group Travel",
    "Count everyone travelling, including children. Note suitcases, pushchairs and child-seat requests before choosing a vehicle for a day with several stops.",
    "family",
    "Family with suitcases meeting a chauffeur beside a passenger van",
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
export const cities: [string, string, string, string, string, string, string, string][] = [
  [
    "Frankfurt",
    "Combine a morning in the banking district with an afternoon at Messe Frankfurt. Check the hall number before setting the drop-off time.",
    "frankfurt",
    frankfurt.url,
    "Frankfurt skyline above the river Main",
    "Norbert Nagel",
    "by-sa/4.0",
    "Frankfurt_Skyline_with_river_Main_2014.jpg",
  ],
  [
    "Paris",
    "Pair a Right Bank appointment with shopping in Saint-Germain. Allow time for a river crossing and agree where to meet after the last boutique.",
    "paris-cdg",
    "/images/paris-cdg/seine.webp",
    "Eiffel Tower and Seine seen from Tour Saint-Jacques",
    "Yann Caradec",
    "by-sa/2.0",
    "La_Tour_Eiffel_vue_de_la_Tour_Saint-Jacques%2C_Paris_ao%C3%BBt_2014_%282%29.jpg",
  ],
  [
    "Amsterdam",
    "Plan a walk along the canals between stops. Pick a street accessible by car for the onward journey to a meeting in Zuidas.",
    "amsterdam-schiphol",
    "/images/amsterdam-ams/canal.webp",
    "Boat passing beneath a bridge on an Amsterdam canal",
    "Peter K Burian",
    "by-sa/4.0",
    "Amsterdam_Canal_Tour.jpg",
  ],
  [
    "Barcelona",
    "Match a visit to Fira Gran Via with dinner in the Eixample. Include time to leave the exhibition hall and reach your pickup point.",
    "barcelona",
    "/images/barcelona-bcn/centre.webp",
    "Fountains and buildings around Plaça de Catalunya",
    "Rauenstein",
    "by-sa/3.0",
    "Barcelona-Pla%C3%A7a_de_Catalunya.jpg",
  ],
  [
    "Rome",
    "Use a timed Colosseum entry as the starting point for your schedule. Group nearby sights into a walking route before rejoining the car.",
    "rome-fiumicino",
    "/images/rome-fco/centre.webp",
    "Rome skyline with the Vittoriano above the rooftops",
    "Nicholas Hartmann",
    "by-sa/4.0",
    "Rome_skyline_panorama.jpg",
  ],
  [
    "London",
    "Connect City offices with a West End theatre booking. Set the evening drop-off around curtain time and ask separately about a late return.",
    "london-heathrow",
    "/images/heathrow-lhr/centre.webp",
    "Nelson’s Column in Trafalgar Square, London",
    "The wub",
    "by-sa/4.0",
    "Trafalgar_Square_panorama_2026-04-25.jpg",
  ],
];
export const benefits = [
  {
    icon: CalendarClock,
    title: "Flexible Journey Planning",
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
    "Agree time at each visit",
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
    "Ask for a quote by duration and itinerary",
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
    title: "Confirm Your Arrangements",
    text: "Contact the provider separately to agree on availability, waiting, charges and booking terms.",
  },
  {
    title: "Travel in Comfort",
    text: "Once booked, meet at the confirmed pickup point with your itinerary to hand.",
  },
];
export const labels: Record<string, string> = { MPV: "Premium MPV", Minibus: "Premium Minibus" };

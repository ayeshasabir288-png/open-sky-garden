import {
  Users,
  Luggage,
  MapPin,
  CalendarClock,
  CarFront,
  ClipboardCheck,
  Baby,
  Plane,
  Route,
  Van,
  MapPinned,
} from "lucide-react";
import skyline from "@/assets/photos/dest-frankfurt.webp.asset.json";
export const services = [
  {
    title: "Family Airport Transfers",
    image: "airport",
    alt: "Parents and two children wheeling cases through an airport terminal",
    text: "Include everyone arriving on your flight, even the youngest passenger. Agree where to meet after baggage reclaim and mention if you need to collect a pushchair.",
    href: "/airports/",
    link: "Find your airport",
  },
  {
    title: "Group Holiday Transfers",
    image: "holiday",
    alt: "Friends with suitcases in a whitewashed coastal village",
    text: "For friends sharing a villa, give one person the final guest list. Compare a single pickup with separate collections if flights arrive hours apart.",
  },
  {
    title: "Hotel and Resort Transportation",
    image: "resort",
    alt: "Porter taking luggage to a palm-lined hotel entrance",
    text: "For holiday resort transfers, send the building name as well as the address. A main reception, villa gate and apartment entrance can be some distance apart.",
    href: "/services/private-chauffeur/",
    link: "Explore private chauffeur journeys",
  },
  {
    title: "Private Minivan Transfers",
    image: "minivan",
    alt: "Rear passenger seats seen through the sliding door of a black minivan",
    text: "A minivan airport transfer can keep a smaller party together. Check the seat layout against the number of child seats and the space needed for folded equipment.",
  },
  {
    title: "Minibus Group Transportation",
    image: "minibus",
    alt: "Travellers with luggage beside a black minibus at a mountain hotel",
    text: "For a reunion or wedding, group guests by hotel. Before arranging private minibus hire, check the luggage compartment and access at each collection point.",
  },
  {
    title: "Long-Distance Family Transfers",
    image: "alpine",
    alt: "Black minivan on a winding road beside an Alpine lake",
    text: "Plan the longer drive around your family’s routine. Discuss stops for meals and breaks, and check whether your destination involves a border crossing.",
    href: "/services/city-to-city-transfers/",
    link: "Plan an intercity transfer",
  },
];
export const cities = [
  {
    city: "Frankfurt",
    slug: "frankfurt",
    src: skyline.url,
    alt: "Frankfurt skyline across the river Main",
    text: "If your group lands before hotel check-in, ask about leaving suitcases at reception before a walk along the Main.",
  },
  {
    city: "Paris",
    slug: "paris-cdg",
    src: "/images/paris-cdg/seine.webp",
    alt: "Eiffel Tower and the Seine viewed from Tour Saint-Jacques",
    text: "For a family trip from Charles de Gaulle to Disneyland Paris, give the name of your resort hotel so the driver can check the correct entrance.",
  },
  {
    city: "Amsterdam",
    slug: "amsterdam-schiphol",
    src: "/images/amsterdam-ams/canal.webp",
    alt: "Boat passing under a bridge in Amsterdam",
    text: "For a canal-side apartment, check how close a minivan can get. Choose a meeting point that works with a pushchair and bags.",
  },
  {
    city: "Barcelona",
    slug: "barcelona",
    src: "/images/barcelona-bcn/centre.webp",
    alt: "Plaça de Catalunya in central Barcelona",
    text: "Heading from the airport to a beach resort beyond Barcelona? Include the town and hotel address when requesting the onward journey.",
  },
  {
    city: "Rome",
    slug: "rome-fiumicino",
    src: "/images/rome-fco/centre.webp",
    alt: "Rome rooftops and the Vittoriano",
    text: "For a family stay near the historic centre, check vehicle access with the hotel and allow time to walk to timed attractions.",
  },
  {
    city: "London",
    slug: "london-heathrow",
    src: "/images/heathrow-lhr/centre.webp",
    alt: "Nelson’s Column in Trafalgar Square",
    text: "If relatives are arriving at different Heathrow terminals, compare separate collections with meeting at one agreed point before travelling into London.",
  },
];

export const plan = [
  {
    icon: Users,
    title: "Count everyone",
    text: "Include babies, children and adults. Check whether the same people are returning.",
  },
  {
    icon: Luggage,
    title: "List bags and equipment",
    text: "Count large cases and cabin bags separately. Measure folded pushchairs and bulky items.",
  },
  {
    icon: MapPin,
    title: "Choose a meeting point",
    text: "Agree on the terminal exit, hotel lobby or villa gate and share it with every traveller.",
  },
  {
    icon: CalendarClock,
    title: "Match the schedules",
    text: "Compare flight arrivals, check-in times and the departure time for the journey home.",
  },
  {
    icon: CarFront,
    title: "Choose a vehicle",
    text: "Check the proposed seating plan and boot space against your full list.",
  },
  {
    icon: ClipboardCheck,
    title: "Confirm the arrangements",
    text: "Agree on the quote, seat requests, stops and any extra charges before booking.",
  },
];
export const benefits = [
  {
    icon: Van,
    title: "Spacious Vehicle Options",
    text: "Compare larger cabins with the storage you need for a week away.",
  },
  {
    icon: Users,
    title: "Private Group Journeys",
    text: "Plan transport for your own party, from a family of three to a gathering of friends.",
  },
  {
    icon: Baby,
    title: "Family-Focused Travel Planning",
    text: "Record seat requests early so you can check the proposed setup before committing.",
  },
  {
    icon: Luggage,
    title: "Passenger and Luggage Coordination",
    text: "Keep headcounts and bag sizes in one preview to spot where space might be tight.",
  },
  {
    icon: Plane,
    title: "Airport and Hotel Connections",
    text: "Match your arrival terminal with the entrance closest to your accommodation.",
  },
  {
    icon: Route,
    title: "Flexible Group Itineraries",
    text: "Request additional stops and check how they affect the timing and total cost.",
  },
];
export const comparison = [
  [
    "Passenger capacity",
    "Up to 7 in our Premium MPV",
    "8–16 in our Premium Minibus",
    "Depends on each vehicle",
    "Varies by route and service",
  ],
  [
    "Luggage",
    "Up to 6 suitcases, subject to fit",
    "Depends on configuration",
    "Split bags across boots",
    "Check baggage rules and station access",
  ],
  [
    "Group coordination",
    "One pickup for your party",
    "One meeting point for a larger party",
    "Share addresses between drivers",
    "Agree on connections and a meeting place",
  ],
  [
    "Advance arrangements",
    "Request seats and space",
    "Confirm layout and access",
    "Check local booking options",
    "Check tickets and timetables",
  ],
  [
    "Journey flexibility",
    "Agree on stops beforehand",
    "Check access for a larger vehicle",
    "Different destinations are possible",
    "Follow scheduled routes",
  ],
  [
    "Family suitability",
    "Check child seats and pushchair fit",
    "Confirm restraints and boarding needs",
    "Arrange seats for each car",
    "Consider changes with children and bags",
  ],
];
export const steps = [
  {
    icon: MapPinned,
    title: "Share Your Group Requirements",
    text: "Preview the trip here. Share your route, passenger count and equipment list separately with the provider.",
  },
  {
    icon: CarFront,
    title: "Choose Your Vehicle",
    text: "Compare the seating and luggage guidance for your party, including children.",
  },
  {
    icon: ClipboardCheck,
    title: "Confirm Your Arrangements",
    text: "Check the written quote, pickup details, seat availability and return plan before booking.",
  },
  {
    title: "Travel Together in Comfort",
    text: "Once confirmed, share the meeting point with everyone and allow time to board and load bags.",
  },
];
export const labels: Record<string, string> = { MPV: "Premium MPV", Minibus: "Premium Minibus" };

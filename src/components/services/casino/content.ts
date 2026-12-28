import {
  Users,
  CarFront,
  ClipboardCheck,
  Route,
  MapPinned,
  Hotel,
  Building2,
  MapPinCheck,
  Moon,
  KeyRound,
  Clock3,
  Plane,
} from "lucide-react";
import skyline from "@/assets/photos/dest-frankfurt.webp.asset.json";
export const services = [
  {
    title: "Private Casino Taxi Transfers",
    image: "direct",
    alt: "Black sedan travelling beside a river and suspension bridge at sunset",
    text: "For a direct ride, give the pickup address and the entrance closest to your destination. If the venue sits inside a hotel complex, specify the building so the driver can check the approach.",
    href: "#book",
    link: "Preview a direct journey",
  },
  {
    title: "Luxury Casino Chauffeur Service",
    image: "luxury",
    alt: "Cream leather rear seats and folding armrest in a premium sedan",
    text: "Tell us what will make the journey comfortable for you. For luxury casino transportation, discuss your preferred car category, rear seating and any intermediate collections with the provider.",
    href: "/services/private-chauffeur/",
    link: "Explore private chauffeurs",
  },
  {
    title: "Hotel to Casino Transfers",
    image: "hotel",
    alt: "Traveller speaking to a doorman beside a car at a hotel entrance",
    text: "Check whether your hotel uses a separate driveway for private cars. Share the door or street name and confirm whether the return car should take you back to the same entrance.",
    href: "#timeline",
    link: "See a return itinerary",
  },
  {
    title: "Airport to Casino Transfers",
    image: "airport",
    alt: "Two travellers pulling silver suitcases through an airport arrivals hall",
    text: "Provide the flight number, terminal and case count. If you want to leave luggage at your hotel first, include the stop and allow time for check-in before the onward journey.",
    href: "/airports/",
    link: "Find your airport guide",
  },
  {
    title: "Group Casino Transportation",
    image: "group",
    alt: "Passengers boarding a dark minivan beneath an archway at dusk",
    text: "For group casino transfers, give a passenger count at every pickup. Compare one minivan with a larger vehicle if guests from a second hotel will join you on the way.",
    href: "#guests",
    link: "Plan a group collection",
  },
  {
    title: "Pre-arranged Casino Return Transfers",
    image: "return",
    alt: "Passenger checking the time outside a lit entrance near a black sedan",
    text: "Choose a meeting point you can identify after dark. If the outward drop-off is unavailable for collections, record the alternative address and the correct date for a return after midnight.",
    href: "#book",
    link: "Add a return journey",
  },
];
export const cities = [
  {
    city: "Frankfurt",
    slug: "frankfurt",
    src: skyline.url,
    alt: "Frankfurt skyline across the river Main",
    text: "For a pickup after a Frankfurt flight, allow for baggage collection and the hotel stop before agreeing an arrival time across the Main.",
  },
  {
    city: "Paris",
    slug: "paris-cdg",
    src: "/images/paris-cdg/seine.webp",
    alt: "Eiffel Tower and the Seine viewed from Tour Saint-Jacques",
    text: "Several hotels share similar names in Paris. Include the postcode and the street where the car can collect you after your transfer from Charles de Gaulle.",
  },
  {
    city: "Amsterdam",
    slug: "amsterdam-schiphol",
    src: "/images/amsterdam-ams/canal.webp",
    alt: "Boat passing under a bridge in Amsterdam",
    text: "For a canal-side hotel, ask which bridge or street entrance a minivan can reach. Confirm the return point before leaving for the venue.",
  },
  {
    city: "Barcelona",
    slug: "barcelona",
    src: "/images/barcelona-bcn/centre.webp",
    alt: "Plaça de Catalunya in central Barcelona",
    text: "If you are checking in near Plaça de Catalunya after landing, give the hotel entrance street as well as the square when arranging your onward car.",
  },
  {
    city: "Rome",
    slug: "rome-fiumicino",
    src: "/images/rome-fco/centre.webp",
    alt: "Rome rooftops and the Vittoriano",
    text: "Travelling from Fiumicino via a central hotel? Ask the hotel to identify a vehicle access point for your onward transfer and the return.",
  },
  {
    city: "London",
    slug: "london-heathrow",
    src: "/images/heathrow-lhr/centre.webp",
    alt: "Nelson’s Column in Trafalgar Square",
    text: "For colleagues arriving at different Heathrow terminals, consider meeting at the hotel. Share the precise entrance for the ride into central London.",
  },
];

export const plan = [
  {
    icon: Hotel,
    time: "19:00",
    title: "Hotel pickup",
    text: "Meet by the agreed driveway with everyone travelling out.",
  },
  {
    icon: Building2,
    time: "19:30",
    title: "Destination arrival",
    text: "Note the entrance and the route back to the collection point.",
  },
  {
    icon: MapPinCheck,
    time: "23:30",
    title: "Confirmed meeting-point check",
    text: "Check the street and door in your confirmation before leaving.",
  },
  {
    icon: Moon,
    time: "00:30",
    title: "Pre-arranged return pickup",
    text: "Meet the return car at the agreed address.",
  },
  {
    icon: KeyRound,
    time: "01:00",
    title: "Hotel drop-off",
    text: "Finish the journey at your hotel entrance.",
  },
];
export const benefits = [
  {
    icon: CarFront,
    title: "Private Transportation Arrangements",
    text: "Plan a direct ride for yourself or the people travelling with you.",
  },
  {
    icon: KeyRound,
    title: "Premium Vehicle Options",
    text: "Choose a preferred category with room for passengers and their belongings.",
  },
  {
    icon: Users,
    title: "Individual and Group Transfers",
    text: "Set different passenger numbers for the outbound and return legs when requesting a quote.",
  },
  {
    icon: Plane,
    title: "Hotel and Airport Connections",
    text: "Build baggage collection and hotel check-in into your onward travel plans.",
  },
  {
    icon: Route,
    title: "Personalised Journey Planning",
    text: "List additional stops in order so the provider can check timings and charges.",
  },
  {
    icon: Clock3,
    title: "Pre-arranged Return Transportation",
    text: "Share one agreed collection point and departure time with your group before travelling.",
  },
];
export const checklist = [
  "Choose the travel date and local pickup time.",
  "Record both addresses, including the hotel name and postcode.",
  "Count passengers for each part of the journey.",
  "Choose a vehicle category and list bags or mobility equipment.",
  "Check which entrance allows vehicle access.",
  "Include additional stops and the time you expect to spend at each.",
  "Set a return date and time, using the next date after midnight.",
  "Name the collection point and share it with the group.",
  "Confirm charges, waiting conditions and how to request changes.",
];
export const comparison = [
  ["Passengers", "Up to 3", "Up to 3", "Up to 7", "8–16", "Chosen category limit"],
  [
    "Group coordination",
    "Solo or small party",
    "Private pickup for a couple",
    "One shared hotel departure",
    "Named group contact",
    "Several planned collections",
  ],
  [
    "Additional stops",
    "Agree before travel",
    "Include hotel detours",
    "List pickup order",
    "Check access for each stop",
    "Agree a timed itinerary",
  ],
  [
    "Luggage",
    "Up to 2 cases",
    "Up to 2 cases, check large items",
    "Up to 6 cases",
    "Depends on layout",
    "Depends on vehicle",
  ],
  [
    "Return travel",
    "Request a second journey",
    "Specify preferred category",
    "Confirm group size",
    "Agree a boarding point",
    "Check the end time",
  ],
  [
    "Flexibility",
    "Fixed route",
    "Check waiting terms",
    "Confirm extra stops",
    "Allow boarding time",
    "Agree hours and changes",
  ],
];
export const steps = [
  {
    icon: MapPinned,
    title: "Share Your Journey Requirements",
    text: "Preview your route here. Send the addresses, date and passenger count to the provider separately.",
  },
  {
    icon: CarFront,
    title: "Choose Your Vehicle",
    text: "Compare cabin and luggage space, then check availability for each transfer.",
  },
  {
    icon: ClipboardCheck,
    title: "Confirm Your Transportation Arrangements",
    text: "Review the written price, meeting points, return date and waiting terms before booking.",
  },
  {
    title: "Travel in Comfort",
    text: "Keep your confirmation to hand and meet at the agreed entrance with your group.",
  },
];
export const labels: Record<string, string> = { MPV: "Premium MPV", Minibus: "Premium Minibus" };

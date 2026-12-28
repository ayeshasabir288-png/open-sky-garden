import {
  CarFront,
  Users,
  BriefcaseBusiness,
  MapPinned,
  Plane,
  Route,
  CalendarDays,
  ClipboardCheck,
} from "lucide-react";
import skyline from "@/assets/photos/dest-frankfurt.webp.asset.json";

export const services = [
  {
    title: "Airport and Hotel Transfers",
    image: "airport",
    alt: "Chauffeur greeting a passenger with a suitcase in an airport terminal",
    text: "For an airport pickup, share your flight details and hotel entrance. For departures, work back from check-in and allow time to load suitcases and any bulky luggage.",
    href: "/airports/",
    link: "Explore airport transfers",
  },
  {
    title: "Business and Executive Travel",
    image: "executive",
    alt: "Two executives leaving an office building for a waiting car",
    text: "When arranging corporate travel for a guest, give them the meeting point as well as the office address. Check which entrance serves reception before agreeing on a drop-off.",
  },
  {
    title: "Private City Transportation",
    image: "city",
    alt: "A driver opens the rear door outside a restaurant",
    text: "Plan a private car and driver for the trip from your hotel to a personal appointment or dinner. If shopping comes first, include space for your purchases on the return.",
  },
  {
    title: "Hourly Chauffeur Hire",
    image: "hour",
    alt: "Passenger checking his watch beside an open diary in the rear seat",
    text: "For several appointments, set out the order of stops and the time you expect to spend at each. Agree on the duration and how waiting or changes would be charged.",
    href: "/services/hourly-chauffeur/",
    link: "Plan hire by the hour",
  },
  {
    title: "Long-Distance Chauffeur Journeys",
    image: "alpine",
    alt: "Black sedan on a lakeside road beneath the Alps",
    text: "For travel between European cities, compare a direct drive with a journey that includes a break. Confirm the route, any border crossings and your final arrival time.",
    href: "/services/city-to-city-transfers/",
    link: "Explore city-to-city transfers",
  },
  {
    title: "Special Occasions",
    image: "occasion",
    alt: "Newlyweds approaching a chauffeur at the steps of a villa",
    text: "For weddings, celebrations and private events, coordinate separate pickup times for each party. Tell the driver which entrance guests should use and when the venue opens.",
  },
];
export const cities = [
  {
    city: "Frankfurt",
    slug: "frankfurt",
    src: skyline.url,
    alt: "Frankfurt skyline across the river Main",
    text: "Heading from a city hotel to the banking district? Use the visitor entrance on your meeting invitation, especially for offices in a shared tower.",
  },
  {
    city: "Paris",
    slug: "paris-cdg",
    src: "/images/paris-cdg/seine.webp",
    alt: "Eiffel Tower and the Seine viewed from Tour Saint-Jacques",
    text: "For dinner after a train arrival, consider a hotel stop to leave your luggage. Include both addresses when asking for a quote.",
  },
  {
    city: "Amsterdam",
    slug: "amsterdam-schiphol",
    src: "/images/amsterdam-ams/canal.webp",
    alt: "Boat passing under a bridge in Amsterdam",
    text: "For a canal-side hotel, ask reception about the nearest accessible pickup point. Agree which side of the water to meet on before leaving.",
  },
  {
    city: "Barcelona",
    slug: "barcelona",
    src: "/images/barcelona-bcn/centre.webp",
    alt: "Plaça de Catalunya in central Barcelona",
    text: "Travelling to a conference after check-in? Give the venue campus and hall number so the drop-off is close to registration.",
  },
  {
    city: "Rome",
    slug: "rome-fiumicino",
    src: "/images/rome-fco/centre.webp",
    alt: "Rome rooftops and the Vittoriano",
    text: "For a personal appointment in the historic centre, check how close the car can get and allow time to walk the final stretch.",
  },
  {
    city: "London",
    slug: "london-heathrow",
    src: "/images/heathrow-lhr/centre.webp",
    alt: "Nelson’s Column in Trafalgar Square",
    text: "For a West End performance, plan around the theatre doors opening. Pick a quieter street nearby for the return after the show.",
  },
];
export const benefits = [
  {
    icon: Users,
    title: "Private Journey Arrangements",
    text: "Choose who travels with you and where your party meets the driver.",
  },
  {
    icon: CarFront,
    title: "Premium Vehicle Options",
    text: "Compare seating and luggage space alongside the style of car you prefer.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Business and Executive Transportation",
    text: "Give visiting colleagues a clear pickup plan from their hotel to the meeting entrance.",
  },
  {
    icon: MapPinned,
    title: "Personalised Itineraries",
    text: "Build the route around the appointment or connection you need to make.",
  },
  {
    icon: Route,
    title: "Comfortable Group Travel",
    text: "Plan for everyone’s bags, child seats and boarding needs before settling on a vehicle.",
  },
  {
    icon: Plane,
    title: "Airport and Long-Distance Connections",
    text: "Include both flight details and the onward address when planning a longer drive.",
  },
];
export const comparison = [
  [
    "Advance arrangements",
    "Confirm a pickup with the provider",
    "Hail, queue or pre-book where offered",
    "Check departures and ticket requirements",
  ],
  [
    "Vehicle selection",
    "Request a category in advance",
    "Choice varies by operator and rank",
    "Vehicle follows the scheduled service",
  ],
  [
    "Passenger privacy",
    "Your party travels together with a driver",
    "Typically private unless shared",
    "Usually shared with other passengers",
  ],
  [
    "Journey planning",
    "Agree on addresses and timing",
    "Give the destination or pre-book a route",
    "Choose stops and connections",
  ],
  [
    "Multiple stops",
    "Agree on visits and waiting beforehand",
    "Ask the driver or operator",
    "Plan each leg and check ticket validity",
  ],
  [
    "Passengers and luggage",
    "Match seats and boot space to the group",
    "Check available space before boarding",
    "Check baggage rules and boarding access",
  ],
  [
    "Pricing confirmation",
    "Request a written quote and inclusions",
    "Metered, fixed or quoted fares can apply",
    "Check fares, zones and ticket conditions",
  ],
];
export const steps = [
  {
    icon: CalendarDays,
    title: "Plan Your Private Journey",
    text: "Preview the addresses, date, local pickup time and return details for your party.",
  },
  {
    icon: CarFront,
    title: "Choose Your Vehicle",
    text: "Compare the passenger and luggage guidance, then note your preferred category.",
  },
  {
    icon: ClipboardCheck,
    title: "Confirm Your Arrangements",
    text: "Contact the provider separately. Agree on the meeting point, vehicle, total charge and terms before booking.",
  },
  {
    title: "Travel in Comfort",
    text: "Once your booking is confirmed, meet the driver at the agreed location with your party and luggage.",
  },
];
export const labels: Record<string, string> = { MPV: "Premium MPV", Minibus: "Premium Minibus" };

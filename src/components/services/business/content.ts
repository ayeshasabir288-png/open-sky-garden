import {
  CarFront,
  Users,
  BriefcaseBusiness,
  MapPinned,
  Plane,
  Route,
  CalendarDays,
  ClipboardCheck,
  Hotel,
  Building2,
  Utensils,
  Presentation,
} from "lucide-react";
import skyline from "@/assets/photos/dest-frankfurt.webp.asset.json";
export const services = [
  {
    title: "Corporate Airport Transfers",
    image: "airport",
    alt: "Business traveller with cabin luggage walking through an airport terminal",
    text: "For executive airport transfers, share the flight number and agreed meeting point with your guest. Decide whether to stop at the hotel or take luggage straight to the first appointment.",
    href: "/airports/",
    link: "Explore airport guides",
  },
  {
    title: "Business Meetings and Appointments",
    image: "meeting",
    alt: "Colleagues discussing a visit in an office reception area",
    text: "Use the visitor entrance on the invitation for an office pickup. Set an onward collection time that leaves room for reception, a lift ride and a closing conversation.",
  },
  {
    title: "Corporate Roadshows",
    image: "roadshow",
    alt: "Passenger reviewing a route on a tablet between appointments",
    text: "For corporate roadshow transportation, list each address and the time needed on site. Agree where the driver can wait and who can approve a change of plan.",
    href: "/services/hourly-chauffeur/",
    link: "Compare hourly hire",
  },
  {
    title: "Conferences and Exhibitions",
    image: "conference",
    alt: "Conference delegates walking through a glass exhibition centre",
    text: "Plan conference transportation around registration, speaker rehearsals and the last session. Give each delegate the hall entrance and a separate collection point for the return.",
  },
  {
    title: "Executive and VIP Transportation",
    image: "vip",
    alt: "Senior executive travelling in the rear of a private vehicle",
    text: "Ask your guest about seating preferences and agree on a discreet meeting point. Confirm any specific vehicle requirements before sharing the final travel plan.",
  },
  {
    title: "Corporate Group Transportation",
    image: "group",
    alt: "Visiting delegation with suitcases meeting a chauffeur beside an executive van",
    text: "Count the team, checked bags and exhibition materials together. Compare an MPV with a minibus and check whether staggered arrivals would be better served by separate vehicles.",
  },
];
export const cities = [
  {
    city: "Frankfurt",
    slug: "frankfurt",
    src: skyline.url,
    alt: "Frankfurt skyline across the river Main",
    text: "For a morning in the banking district followed by Messe Frankfurt, list the corporate office entrance and the exhibition gate separately.",
  },
  {
    city: "Paris",
    slug: "paris-cdg",
    src: "/images/paris-cdg/seine.webp",
    alt: "Eiffel Tower and the Seine viewed from Tour Saint-Jacques",
    text: "For appointments in La Défense, share the tower name and visitor access level. Confirm where to meet outside the business hotel.",
  },
  {
    city: "Amsterdam",
    slug: "amsterdam-schiphol",
    src: "/images/amsterdam-ams/canal.webp",
    alt: "Boat passing under a bridge in Amsterdam",
    text: "Pair meetings in Zuidas with a visit to RAI Amsterdam. Match the pickup to the exhibition hall where your executive guest finishes.",
  },
  {
    city: "Barcelona",
    slug: "barcelona",
    src: "/images/barcelona-bcn/centre.webp",
    alt: "Plaça de Catalunya in central Barcelona",
    text: "For international conferences at Fira Barcelona, check the campus on the invitation before planning the drive from the 22@ business district.",
  },
  {
    city: "Rome",
    slug: "rome-fiumicino",
    src: "/images/rome-fco/centre.webp",
    alt: "Rome rooftops and the Vittoriano",
    text: "For visits to corporate offices in EUR, give the building number and allow time to collect bags at the business hotel before departure.",
  },
  {
    city: "London",
    slug: "london-heathrow",
    src: "/images/heathrow-lhr/centre.webp",
    alt: "Nelson’s Column in Trafalgar Square",
    text: "A day split between Canary Wharf and the City of London needs time for visitor checks. Work backwards from the second executive meeting.",
  },
];

export const benefits = [
  {
    icon: CalendarDays,
    title: "Professional Journey Planning",
    text: "Start with the time your guest needs to be seated and allow for the walk from the car.",
  },
  {
    icon: CarFront,
    title: "Premium Executive Vehicle Options",
    text: "Compare saloons, MPVs and minibuses by passenger numbers, luggage and guest preferences.",
  },
  {
    icon: Users,
    title: "Corporate Guest Transportation",
    text: "Give visitors one set of directions for the meeting point and the next destination.",
  },
  {
    icon: Route,
    title: "Flexible Business Itineraries",
    text: "Identify which stops can move and check the cost before extending a journey.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Private Travel Arrangements",
    text: "Plan a vehicle for your own party so colleagues can travel together between venues.",
  },
  {
    icon: Plane,
    title: "Airport and Intercity Connections",
    text: "Include flight details and the onward city in the same request for a route review.",
  },
];
export const comparison = [
  [
    "Journey purpose",
    "Meetings and visiting guests",
    "A car for an agreed period",
    "Travel to or from a flight",
    "Travel between cities",
  ],
  [
    "Multiple appointments",
    "List each meeting",
    "Plan stops within the period",
    "Check additional stops",
    "Request visits along the route",
  ],
  [
    "Requested duration",
    "Set arrival deadlines",
    "Specify start and finish",
    "Match the flight schedule",
    "Allow for distance and breaks",
  ],
  [
    "Vehicle selection",
    "Match guest preferences",
    "Request a category for the day",
    "Check seats and bags",
    "Consider longer journeys",
  ],
  [
    "Waiting arrangements",
    "Agree on time at each office",
    "Check how waiting is counted",
    "Confirm pickup terms",
    "Discuss breaks in advance",
  ],
  [
    "Route planning",
    "Use reception entrances",
    "Sequence local stops",
    "Give terminal and address",
    "Confirm the intercity route",
  ],
  [
    "Passenger needs",
    "Guests or delegations",
    "Travellers with several visits",
    "Passengers with luggage",
    "Colleagues heading to another city",
  ],
];
export const steps = [
  {
    icon: CalendarDays,
    title: "Share Your Business Itinerary",
    text: "Preview your trip here, then share the dates, addresses and meeting times separately with the provider.",
  },
  {
    icon: CarFront,
    title: "Choose Your Executive Vehicle",
    text: "Match seats and boot space to passengers, luggage and presentation equipment.",
  },
  {
    icon: ClipboardCheck,
    title: "Confirm Your Travel Arrangements",
    text: "Agree on availability, pickup instructions, waiting and the written quote before booking.",
  },
  {
    title: "Travel in Comfort",
    text: "Once confirmed, give each traveller their meeting point, pickup time and onward schedule.",
  },
];
export const schedule = [
  { time: "08:00", title: "Hotel pickup", icon: Hotel, note: "Meet at the agreed entrance." },
  {
    time: "09:00",
    title: "Executive meeting",
    icon: BriefcaseBusiness,
    note: "Allow for visitor registration.",
  },
  {
    time: "11:30",
    title: "Corporate office visit",
    icon: Building2,
    note: "Check the second office entrance.",
  },
  {
    time: "13:00",
    title: "Business lunch",
    icon: Utensils,
    note: "Agree where to rejoin the car.",
  },
  {
    time: "15:00",
    title: "Conference or client appointment",
    icon: Presentation,
    note: "Use the delegate drop-off point.",
  },
  {
    time: "18:00",
    title: "Hotel or airport transfer",
    icon: MapPinned,
    note: "Check luggage and the final address.",
  },
];
export const labels: Record<string, string> = { MPV: "Premium MPV", Minibus: "Premium Minibus" };

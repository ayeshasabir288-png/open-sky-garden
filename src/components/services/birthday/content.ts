import {
  Users,
  CarFront,
  ClipboardCheck,
  MapPinned,
  Cake,
  Gift,
  Camera,
  Utensils,
  Moon,
  House,
  Baby,
  Route,
  Clock3,
} from "lucide-react";
import skyline from "@/assets/photos/dest-frankfurt.webp.asset.json";
export const services = [
  {
    title: "Children's Birthday Party Transfers",
    image: "children",
    alt: "Mother and daughter walking past a black van and balloons at a garden party",
    text: "Count every child and adult joining at each family pickup. Ask about restraints before choosing a vehicle and give the entrance nearest the party room.",
    href: "/services/family-group-transfers/",
    link: "Family travel advice",
  },
  {
    title: "Adult Birthday Taxi Service",
    image: "adult",
    alt: "Friends carrying a wrapped present beside a sedan at a restaurant",
    text: "Start at your hotel and ride together to dinner. Give the restaurant reservation time as well as the time you want to leave for the evening celebration.",
    href: "/airports/",
    link: "Plan airport arrivals",
  },
  {
    title: "Milestone Birthday Transportation",
    image: "milestone",
    alt: "Three family members with roses and a gift beside a black car",
    text: "For a surprise lunch with three generations, arrange for the guest of honour to arrive last. Pick one relative to receive any calls about changes.",
    href: "#timeline",
    link: "See a sample day",
  },
  {
    title: "Birthday Group Transfers",
    image: "group",
    alt: "Friends gathering at the sliding door of a black minivan with presents",
    text: "Share a pickup with friends or list the stops in order. Compare birthday minivan hire for up to seven passengers with a minibus for a bigger reunion.",
    href: "#fleet",
    link: "Compare group vehicles",
  },
  {
    title: "Luxury Birthday Chauffeur Service",
    image: "luxury",
    alt: "Chauffeur opening a rear door for a guest in coral carrying a gift",
    text: "For a private journey for two, specify your preferred sedan and any photo stops. Discuss the time you need at each location with the chauffeur provider.",
    href: "/services/private-chauffeur/",
    link: "Private chauffeur service",
  },
  {
    title: "Birthday Evening and Return Transfers",
    image: "return",
    alt: "Couple carrying gifts to a waiting car under evening lanterns",
    text: "Agree a meeting point away from the departing crowd. List hotel drop-offs in order and use the following date if collection falls after midnight.",
    href: "/services/night-party-taxi-service/",
    link: "Evening travel ideas",
  },
];
export const cities = [
  {
    city: "Frankfurt",
    slug: "frankfurt",
    src: skyline.url,
    alt: "Frankfurt skyline across the river Main",
    text: "For a birthday lunch by the Main, decide whether guests landing at Frankfurt should join you at the hotel or go straight to the restaurant with their bags.",
  },
  {
    city: "Paris",
    slug: "paris-cdg",
    src: "/images/paris-cdg/seine.webp",
    alt: "Eiffel Tower and the Seine viewed from Tour Saint-Jacques",
    text: "Planning a family portrait by the Seine before dinner? Agree a meeting point with the photographer and leave time to walk back to your Paris pickup.",
  },
  {
    city: "Amsterdam",
    slug: "amsterdam-schiphol",
    src: "/images/amsterdam-ams/canal.webp",
    alt: "Boat passing under a bridge in Amsterdam",
    text: "Before a birthday canal cruise, share the boarding pier with your driver. Check whether the return boat lands near the same Amsterdam street.",
  },
  {
    city: "Barcelona",
    slug: "barcelona",
    src: "/images/barcelona-bcn/centre.webp",
    alt: "Plaça de Catalunya in central Barcelona",
    text: "For relatives staying near Plaça de Catalunya, choose one hotel entrance. Ask where a larger vehicle can collect everyone for a seaside celebration.",
  },
  {
    city: "Rome",
    slug: "rome-fiumicino",
    src: "/images/rome-fco/centre.webp",
    alt: "Rome rooftops and the Vittoriano",
    text: "For a birthday dinner in a small Roman square, ask the restaurant which approach works for grandparents who prefer a shorter walk.",
  },
  {
    city: "London",
    slug: "london-heathrow",
    src: "/images/heathrow-lhr/centre.webp",
    alt: "Nelson’s Column in Trafalgar Square",
    text: "If friends are flying into Heathrow for a London birthday weekend, leave bags at the hotel before the show. Use the theatre exit closest to your onward pickup.",
  },
];

export const plan = [
  {
    icon: Users,
    title: "Family and friends pickup",
    text: "Meet in the hotel lobby with gifts packed and the guest list checked.",
    time: "16:00",
  },
  {
    icon: Gift,
    title: "Birthday venue arrival",
    text: "Leave time to put presents away before the guest of honour walks in.",
    time: "16:30",
  },
  {
    icon: Utensils,
    title: "Restaurant transfer",
    text: "Count the dinner guests again and take the cake box with you.",
    time: "18:30",
  },
  {
    icon: Cake,
    title: "Evening celebration arrival",
    text: "Use the side entrance if friends are waiting inside for a surprise.",
    time: "20:00",
  },
  {
    icon: Moon,
    title: "Pre-arranged return pickup",
    text: "Gather at the agreed door with coats, bags and presents.",
    time: "23:30",
  },
  {
    icon: House,
    title: "Hotel or home drop-off",
    text: "Check the seats for cards and small gifts before saying goodnight.",
    time: "00:15",
  },
];
export const benefits = [
  {
    icon: Gift,
    title: "Private Birthday Transportation",
    text: "Plan a car for the guest of honour while friends arrive separately to set up the room.",
  },
  {
    icon: CarFront,
    title: "Premium Celebration Vehicle Options",
    text: "Choose by door access, room to stretch out or space for a special parcel.",
  },
  {
    icon: Baby,
    title: "Family-Friendly Journey Planning",
    text: "Note which children join each leg and where their seats will be needed.",
  },
  {
    icon: Users,
    title: "Coordinated Group Transfers",
    text: "Give guests a single list of meeting points and a contact for last-minute questions.",
  },
  {
    icon: MapPinned,
    title: "Restaurant and Venue Connections",
    text: "Work back from your table reservation to allow for the walk from the car.",
  },
  {
    icon: Clock3,
    title: "Personalised Return Journeys",
    text: "Plan an early family departure and request a later ride for friends staying on.",
  },
];
export const checklist = [
  "Write down the birthday date and local pickup time.",
  "Add each venue’s address, entrance and any additional stops.",
  "Count everyone on each leg, including babies.",
  "Request suitable child restraints and confirm any fees.",
  "Measure bulky gifts, cake boxes and folded pushchairs.",
  "Choose a vehicle that fits the people and equipment together.",
  "Give a discreet contact for surprise arrival arrangements.",
  "Check the return date, time and final drop-offs.",
  "Get written confirmation of charges, waiting conditions and special requests.",
];
export const comparison = [
  [
    "Family travel",
    "Check child seat fit",
    "Confirm rear seat space",
    "Plan space for a pushchair",
    "Check seat fittings",
    "List restraints per leg",
  ],

  ["Passengers", "Up to 3", "Up to 3", "Up to 7", "8–16", "Chosen category limit"],
  [
    "Group coordination",
    "Solo or small party",
    "Private pickup for a couple",
    "Shared family pickup",
    "Named group contact",
    "Several planned collections",
  ],
  [
    "Additional stops",
    "Agree before travel",
    "Include photo stops",
    "List pickup order",
    "Check access for each stop",
    "Agree a timed itinerary",
  ],
  [
    "Bags and gifts",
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
    icon: Route,
    title: "Share Your Birthday Plans",
    text: "Preview your route, then contact the provider separately with your party size and venue details.",
  },
  {
    icon: CarFront,
    title: "Choose Your Celebration Vehicle",
    text: "Discuss the seats and bags you need on both journeys, including gifts on the way home.",
  },
  {
    icon: ClipboardCheck,
    title: "Confirm Your Transportation Arrangements",
    text: "Check the written quote, pickup times and special requests before agreeing the booking.",
  },
  {
    icon: Camera,
    title: "Enjoy Your Special Day",
    text: "Share the meeting point with guests and keep your return instructions handy.",
  },
];
export const labels: Record<string, string> = { MPV: "Premium MPV", Minibus: "Premium Minibus" };

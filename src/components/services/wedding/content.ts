import {
  Users,
  CalendarClock,
  CarFront,
  ClipboardCheck,
  Plane,
  Route,
  MapPinned,
  Flower2,
  Camera,
  Church,
  Moon,
  Heart,
  Hotel,
} from "lucide-react";
import skyline from "@/assets/photos/dest-frankfurt.webp.asset.json";
export const services = [
  {
    title: "Bridal Taxi Service",
    image: "bride",
    alt: "Bride in a lace veil holding roses in the back of a wedding car",
    text: "Choose who will ride with the bride and tell us about the dress and train. Agree a pickup point where the door can open fully and allow time to settle in before leaving for the ceremony.",
    href: "#fleet",
    link: "Explore bridal cars",
  },
  {
    title: "Taxis for the Groom and Groomsmen",
    image: "groom",
    alt: "Groom and groomsmen in dark suits beside a hotel minivan",
    text: "Work back from the moment the groom needs to greet guests. Meet in one hotel lobby and check whether the groomsmen, garment bags and any overnight cases fit in one vehicle.",
    href: "/services/private-chauffeur/",
    link: "Explore private chauffeur travel",
  },
  {
    title: "Wedding Guest Taxi Service",
    image: "group",
    alt: "Wedding guests gathering beside a black passenger minibus",
    text: "Group guests by hotel and assign a contact to each departure. Compare a minivan for close relatives with wedding minibus hire for a larger party travelling together.",
    href: "#guests",
    link: "Coordinate guest arrivals",
  },
  {
    title: "Ceremony and Reception Transfers",
    image: "chapel",
    alt: "Newlyweds descending stone chapel steps towards a waiting car",
    text: "While guests head to the reception, you might want a quiet stop for portraits. Check how long the car can stay and agree when to leave for the wedding breakfast.",
    href: "/services/hourly-taxi-service/",
    link: "Consider hourly taxi hire",
  },
  {
    title: "Destination Wedding Transfers",
    image: "airport",
    alt: "Two travellers with suitcases and a garment bag in an airport terminal",
    text: "Share flight numbers and hotel details for guests arriving from abroad. For venues in another city, check onward travel and luggage space before grouping arrivals.",
    href: "/services/city-to-city-taxi/",
    link: "Plan travel between cities",
  },
  {
    title: "Evening Taxis for Wedding Guests",
    image: "return",
    alt: "Chauffeur welcoming evening guests outside a softly lit reception",
    text: "Offer an earlier collection for relatives leaving after dinner and a later one for guests staying to dance. Confirm both departure times, the meeting point and each hotel stop in advance.",
    href: "#book",
    link: "Preview a return journey",
  },
];
export const cities = [
  {
    city: "Frankfurt",
    country: "Germany",
    slug: "frankfurt",
    src: skyline.url,
    alt: "Frankfurt skyline across the river Main",
    text: "For a city wedding in Frankfurt followed by dinner on an estate, check which gate admits minibuses and where guests can board for the trip back.",
  },
  {
    city: "Paris",
    country: "France",
    slug: "paris-cdg",
    src: "/images/paris-cdg/seine.webp",
    alt: "Eiffel Tower and the Seine viewed from Tour Saint-Jacques",
    text: "Give guests flying into Paris the full château address and village name. For countryside venues, agree a hotel meeting point before the wedding morning.",
  },
  {
    city: "Amsterdam",
    country: "Netherlands",
    slug: "amsterdam-schiphol",
    src: "/images/amsterdam-ams/canal.webp",
    alt: "Boat passing under a bridge in Amsterdam",
    text: "For an Amsterdam canal-side ceremony, ask where a minivan can stop. Mark the walking route and any bridges before the onward trip to a historic estate.",
  },
  {
    city: "Barcelona",
    country: "Spain",
    slug: "barcelona",
    src: "/images/barcelona-bcn/centre.webp",
    alt: "Plaça de Catalunya in central Barcelona",
    text: "For a Mediterranean wedding outside Barcelona, group pickups by coastal resort and check which approach road leads to the ceremony entrance.",
  },
  {
    city: "Rome",
    country: "Italy",
    slug: "rome-fiumicino",
    src: "/images/rome-fco/centre.webp",
    alt: "Rome rooftops and the Vittoriano",
    text: "For a villa or lakeside reception beyond Rome, check the last stretch of the driveway and whether guests need to change vehicles at the gate.",
  },
  {
    city: "London",
    country: "United Kingdom",
    slug: "london-heathrow",
    src: "/images/heathrow-lhr/centre.webp",
    alt: "Nelson’s Column in Trafalgar Square",
    text: "Allow for different Heathrow arrival terminals. Coordinate luggage drop-off at the London hotel before guests leave for a country house ceremony.",
  },
];

export const plan = [
  {
    icon: Flower2,
    time: "10:00",
    title: "Bridal party pickup",
    text: "Meet at the hotel entrance with bouquets and everything needed for the ceremony.",
  },
  {
    icon: Church,
    time: "11:30",
    title: "Ceremony arrival",
    text: "Use the agreed side entrance so the couple can arrive separately.",
  },
  {
    icon: Camera,
    time: "13:00",
    title: "Wedding photography",
    text: "Pause at the garden gate for portraits while guests travel ahead.",
  },
  {
    icon: Heart,
    time: "14:30",
    title: "Reception venue transfer",
    text: "Meet the car after photographs and take the drive to the reception.",
  },
  {
    icon: Hotel,
    time: "18:00",
    title: "Evening guest arrivals",
    text: "Collect the next group from their hotel for the evening celebration.",
  },
  {
    icon: Moon,
    time: "23:30",
    title: "Pre-arranged return journeys",
    text: "Gather by the illuminated main doors for the agreed hotel departures.",
  },
];
export const benefits = [
  {
    icon: CarFront,
    title: "Luxury Wedding Vehicle Options",
    text: "Match the car to your dress, companions and preferred arrival photographs.",
  },
  {
    icon: CalendarClock,
    title: "Personalised Wedding Transportation Planning",
    text: "Build the journey around when you want to arrive and who should be there first.",
  },
  {
    icon: Heart,
    title: "Bridal and Groom Transfers",
    text: "Plan separate approaches if you want to save your first look for the aisle.",
  },
  {
    icon: Users,
    title: "Coordinated Wedding Guest Transportation",
    text: "Give each hotel group its own departure time and a clear place to meet.",
  },
  {
    icon: Plane,
    title: "Destination Wedding Transfers",
    text: "Connect international arrivals with hotel check-in and the next day’s events.",
  },
  {
    icon: Route,
    title: "Ceremony and Reception Connections",
    text: "Send guests directly to the reception while you take a different route for portraits.",
  },
];
export const checklist = [
  "Record the wedding date and full addresses, including the right gate at each venue.",
  "Count the bridal party for each leg and note who travels with the couple.",
  "Group guests by hotel and list child seats, mobility aids and bags.",
  "Agree ceremony arrival times and the order in which cars should arrive.",
  "Check vehicle access, turning space and parking with the venue.",
  "Mark photography stops and a wet-weather alternative.",
  "List evening departures, including the correct date for trips after midnight.",
  "Describe your preferred decorations and ask who can fit and remove them.",
  "Review the written price, waiting charges, changes and cancellation conditions before confirming.",
];
export const comparison = [
  ["Passengers", "Up to 3", "Up to 3", "Up to 7", "8–16", "Depends on category"],
  [
    "Bridal party",
    "Couple or witnesses",
    "Check dress space beside a companion",
    "Attendants together",
    "Larger wedding party",
    "Same party across stops",
  ],
  [
    "Guest travel",
    "One hotel pickup",
    "Parents or close relatives",
    "Small hotel group",
    "Shared guest departure",
    "Staggered collections by agreement",
  ],
  [
    "Multiple venues",
    "Agree route",
    "Allow for portraits",
    "List hotel stops",
    "Check gates and turning space",
    "Plan a sequence of visits",
  ],
  [
    "Luggage",
    "Up to 2 cases",
    "Up to 2 cases, check dress bags",
    "Up to 6 cases",
    "Depends on layout",
    "Check the chosen vehicle",
  ],
  [
    "Flexibility",
    "Set pickup",
    "Agree waiting",
    "Plan collections",
    "Fix a meeting time",
    "Agree hours and route changes",
  ],
];
export const steps = [
  {
    icon: MapPinned,
    title: "Share Your Wedding Plans",
    text: "Preview the route, then send the date, venues and party sizes separately to the provider.",
  },
  {
    icon: CarFront,
    title: "Choose Your Wedding Vehicles",
    text: "Compare cars for the couple and group vehicles for the guests. Check access and luggage space.",
  },
  {
    icon: ClipboardCheck,
    title: "Confirm Your Transportation Arrangements",
    text: "Review the itinerary, charges and conditions. Get written confirmation for each journey.",
  },
  {
    title: "Enjoy Your Special Day",
    text: "Give the final pickup list to a trusted guest so you can spend the day with the people you love.",
  },
];
export const labels: Record<string, string> = { MPV: "Premium MPV", Minibus: "Premium Minibus" };

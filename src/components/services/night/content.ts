import {
  Users,
  CarFront,
  ClipboardCheck,
  Route,
  MapPinned,
  Hotel,
  Utensils,
  Music,
  AudioLines,
  Moon,
  KeyRound,
  Clock3,
  MapPin,
} from "lucide-react";
export const services = [
  {
    title: "Nightclub Taxi Transfers",
    image: "club",
    alt: "Friends walking beside a nightclub entrance lit by violet arches",
    text: "Share the club address and check which entrance admits cars. For your return, agree on a nearby pickup point you can find even if the queue has spread along the pavement.",
    href: "#book",
    link: "Plan both journeys",
  },
  {
    title: "Concert and Festival Transfers",
    image: "concert",
    alt: "An outdoor audience facing a stage lit by blue spotlights",
    text: "For concert taxi transfers, use the gate on your ticket for arrival. For festival transportation, check the organiser’s collection map and allow time to walk from the last stage to the pickup zone.",
    href: "/services/city-to-city-transfers/",
    link: "Travel between cities",
  },
  {
    title: "Private Party Transportation",
    image: "party",
    alt: "Guests sharing a candlelit dinner beneath stone arches",
    text: "For an evening reception, count guests by hotel and agree a departure time for each group. If the celebration follows a ceremony, include the couple’s separate travel arrangements.",
    href: "/services/wedding-taxi-service/",
    link: "Plan wedding travel",
  },
  {
    title: "VIP Nightlife Transfers",
    image: "vip",
    alt: "View past a chauffeur towards a violet-lit city street",
    text: "For VIP nightlife transportation, tell us which car category you prefer and where you want to meet between venues. Confirm access to each entrance with the venue directly.",
    href: "/services/private-chauffeur/",
    link: "Explore private chauffeur travel",
  },
  {
    title: "Group Night Out Taxi Service",
    image: "friends",
    alt: "Five friends walking by an illuminated river bridge",
    text: "Choose one meeting point if friends are staying near each other. Compare party minivan hire for a smaller group with a minibus for a larger party and check the space for bags.",
    href: "#guests",
    link: "Coordinate your group",
  },
  {
    title: "Late-Night Return Transfers",
    image: "return",
    alt: "Passenger looking through a rain-speckled car window at city lights",
    text: "Arrange late-night taxi transfers before you set out. Give the actual collection date after midnight, the last venue and the order of hotel drop-offs. Check availability for that time.",
    href: "#timeline",
    link: "See an overnight example",
  },
];
export const cities = [
  {
    city: "Frankfurt",
    slug: "frankfurt",
    alt: "Evening skyline of Frankfurt reflected in the Main",
    text: "Heading from a city hotel to dinner in Sachsenhausen? Name the riverside meeting point and which side of the Main you’ll leave from.",
  },
  {
    city: "Paris",
    slug: "paris-cdg",
    alt: "Ornate lamps on Pont Alexandre III against a pink evening sky",
    text: "For dinner near the Seine before a show in Pigalle, share the theatre entrance and agree where to meet for the ride back to your hotel.",
  },
  {
    city: "Amsterdam",
    slug: "amsterdam-schiphol",
    alt: "Golden bridge lights mirrored in an Amsterdam canal",
    text: "For an evening around Leidseplein, check vehicle access and choose a specific street corner for the return instead of a canal name alone.",
  },
  {
    city: "Barcelona",
    slug: "barcelona",
    alt: "Barcelona at dusk with traffic trails around Plaça d’Espanya",
    text: "Going from a waterfront hotel to a concert on Montjuïc? Check the event collection area and leave time to walk there after the encore.",
  },
  {
    city: "Rome",
    slug: "rome-fiumicino",
    alt: "Light trails passing the illuminated arches of the Colosseum",
    text: "Before an evening in Trastevere, ask which streets a car can reach. Share a nearby landmark and the full hotel address for the return.",
  },
  {
    city: "London",
    slug: "london-heathrow",
    alt: "Aerial evening view of Tower Bridge and the Thames in London",
    text: "After a West End performance, meet away from the theatre doors at an agreed spot. List each hotel if your party is splitting up.",
  },
].map((c) => ({ ...c, src: "/images/night/" + c.city.toLowerCase() + ".webp" }));
export const plan = [
  {
    icon: Hotel,
    time: "18:30",
    title: "Hotel pickup",
    text: "Meet in the lobby and check everyone is ready before heading outside.",
  },
  {
    icon: Utensils,
    time: "19:00",
    title: "Restaurant arrival",
    text: "Agree where to meet again after dinner.",
  },
  {
    icon: Music,
    time: "21:30",
    title: "Evening event transfer",
    text: "Use the event entrance listed on your tickets.",
  },
  {
    icon: AudioLines,
    time: "23:30",
    title: "Nightlife venue arrival",
    text: "Check the return meeting point on the way in.",
  },
  {
    icon: Moon,
    time: "02:00",
    title: "Pre-arranged return pickup",
    text: "Gather at the agreed collection point with the return group.",
  },
  {
    icon: KeyRound,
    time: "02:30",
    title: "Hotel drop-off",
    text: "Follow the hotel order confirmed before the night began.",
  },
];
export const benefits = [
  {
    icon: Moon,
    title: "Private Evening Transportation",
    text: "Travel with the people you invited, from the first collection to the last agreed stop.",
  },
  {
    icon: CarFront,
    title: "Premium Vehicle Options",
    text: "Compare a quiet sedan for two with a larger vehicle for friends travelling together.",
  },
  {
    icon: Users,
    title: "Group Travel Coordination",
    text: "Give each hotel group a time and a named contact for the evening.",
  },
  {
    icon: Route,
    title: "Flexible Itinerary Planning",
    text: "Include dinner, a show and a final venue in the route you submit for confirmation.",
  },
  {
    icon: MapPin,
    title: "Hotel and Venue Connections",
    text: "Specify entrances and collection zones even when a venue has several street addresses.",
  },
  {
    icon: Clock3,
    title: "Pre-arranged Return Journeys",
    text: "Set the date, meeting point and drop-off order before the music starts.",
  },
];
export const checklist = [
  "Write down the travel date and local pickup time.",
  "Count passengers for the outward and return trips separately.",
  "Copy the venue addresses and entrance names from your tickets.",
  "Put extra stops in order, including any hotel collections.",
  "Check the expected finish and allow time for the cloakroom.",
  "Find the designated pickup area and agree a meeting point.",
  "Use the following calendar date for a return after midnight.",
  "Match the vehicle to your group, luggage and equipment.",
  "Confirm the price, waiting conditions and how to request changes.",
];
export const comparison = [
  ["Passengers", "Up to 3", "Up to 3", "Up to 7", "8–16", "Chosen vehicle limit"],
  [
    "Group travel",
    "Couple or trio",
    "Small private party",
    "Friends riding together",
    "Larger group",
    "Party making several trips",
  ],
  [
    "Venue stops",
    "Set destination",
    "Agree entrances",
    "List extra pickups",
    "Check turning space",
    "Agree a sequence of visits",
  ],
  [
    "Return plan",
    "Book a pickup",
    "Request a car category",
    "Recount passengers",
    "Assign a meeting point",
    "Check the finish time",
  ],
  [
    "Luggage",
    "Up to 2 cases",
    "Up to 2 cases, check bulky items",
    "Up to 6 cases",
    "Depends on layout",
    "Depends on vehicle",
  ],
  [
    "Flexibility",
    "Agree route first",
    "Check waiting terms",
    "Confirm detours",
    "Plan access ahead",
    "Agree hours and changes",
  ],
];
export const steps = [
  {
    icon: MapPinned,
    title: "Share Your Night Out Plans",
    text: "Preview the evening here. Send the route, dates and party size to the provider separately.",
  },
  {
    icon: CarFront,
    title: "Choose Your Vehicle",
    text: "Compare seats and luggage space for the busiest leg of your evening.",
  },
  {
    icon: ClipboardCheck,
    title: "Confirm Your Transportation Arrangements",
    text: "Check availability, charges, pickup locations and the date of the return. Obtain confirmation before travelling.",
  },
  {
    title: "Enjoy Your Evening",
    text: "Share the confirmed details with friends so everyone knows where to meet at the end of the night.",
  },
];
export const labels: Record<string, string> = { MPV: "Premium MPV", Minibus: "Premium Minibus" };

import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CalendarCheck,
  CarFront,
  Clock,
  ClipboardList,
  DoorOpen,
  Globe,
  MapPin,
  MapPinned,
  Plane,
  Route,
  ShieldCheck,
  Users,
  Headset,
  Luggage,
  Compass,
  Building2,
} from "lucide-react";
import { useEffect, useRef, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { Eyebrow, Reveal } from "./primitives";
import { PHOTOS, type Photo } from "./photos";
import paris from "@/assets/city-paris.jpg";
import amsterdam from "@/assets/city-amsterdam.jpg";
import barcelona from "@/assets/city-barcelona.jpg";
import rome from "@/assets/city-rome.jpg";
import sedanTop from "@/assets/sedan-top.webp";
import economy from "@/assets/fleet-economy-sedan.jpg";
import business from "@/assets/fleet-business-sedan.jpg";
import van from "@/assets/fleet-business-van.jpg";
import minibus from "@/assets/fleet-minibus.jpg";

/* ---------- Intro ---------- */
const CITIES = [
  {
    name: "Paris",
    note: "France",
    img: paris,
    alt: "Paris street at sunset with the Eiffel Tower",
    slug: "paris-cdg-airport-transfer",
    guide: "Paris Charles de Gaulle Airport guide",
  },
  {
    name: "Amsterdam",
    note: "Netherlands",
    img: amsterdam,
    alt: "Amsterdam canal houses with bicycles on a bridge",
    slug: "amsterdam-schiphol-airport-transfer",
    guide: "Amsterdam Schiphol Airport guide",
  },
  {
    name: "Barcelona",
    note: "Spain",
    img: barcelona,
    alt: "Sagrada Família in Barcelona framed by palm trees",
    slug: "barcelona-airport-transfer",
    guide: "Barcelona Airport guide",
  },
  {
    name: "Rome",
    note: "Italy",
    img: rome,
    alt: "The Colosseum in Rome at golden hour",
    slug: "rome-fiumicino-airport-transfer",
    guide: "Rome Fiumicino Airport guide",
  },
];

const INTRO_BENEFITS = [
  { icon: Clock, label: "24/7 Transfer Service" },
  { icon: DoorOpen, label: "Private Door-to-Door Travel" },
  { icon: CarFront, label: "Standard to Luxury Vehicles" },
  { icon: CalendarCheck, label: "Flexible Booking Options" },
];

export function Intro() {
  return (
    <section id="about" aria-labelledby="intro-title" className="py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
        <Reveal>
          <Eyebrow>Your trusted travel connection</Eyebrow>
          <h2
            id="intro-title"
            className="mt-4 text-[2rem] font-extrabold leading-[1.12] text-navy sm:text-4xl md:text-5xl"
          >
            Private Transfers Across Europe, <span className="text-primary">Made Simple</span>
          </h2>
          <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            Europe Airport Taxi connects you to airports, cities, hotels and business destinations
            across Europe. Whether you're travelling for work, enjoying a family holiday or planning
            a city-to-city journey, we make private transportation simple and comfortable.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Choose from standard, executive and luxury vehicles, with flexible transfer options
            tailored to your journey.
          </p>
          <ul className="mt-7 grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {INTRO_BENEFITS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-pale text-primary">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="min-w-0 text-[15px] font-semibold leading-snug text-navy">
                  {label}
                </span>
              </li>
            ))}
          </ul>
          <a
            href="#book"
            className="group mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-7 py-3 text-[15px] font-semibold text-primary-foreground shadow-soft transition-colors duration-200 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            Plan Your Transfer
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
              aria-hidden
            />
          </a>
        </Reveal>
        <div className="grid grid-cols-2 gap-3 pb-8 sm:gap-5 sm:pb-12">
          {CITIES.map((c, i) => (
            <Reveal
              key={c.name}
              delay={i * 90}
              className={i % 2 === 1 ? "translate-y-8 sm:translate-y-12" : ""}
            >
              <Link
                to="/airports/$slug/"
                params={{ slug: c.slug }}
                aria-label={`${c.name}, ${c.note}: ${c.guide}`}
                className="group block rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
              >
                <figure className="relative aspect-[3/4] overflow-hidden rounded-3xl shadow-soft">
                  <img
                    src={c.img}
                    alt={c.alt}
                    width={768}
                    height={1024}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-overlay/85 via-overlay/15 to-transparent" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5 sm:pr-16">
                    <span className="block min-w-0">
                      <span className="block text-xs font-medium uppercase tracking-widest text-navy-foreground/85">
                        {c.note}
                      </span>
                      <span className="font-display text-xl font-bold text-navy-foreground sm:text-2xl">
                        {c.name}
                      </span>
                    </span>
                  </figcaption>
                  <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-card/90 text-primary transition-transform motion-safe:group-hover:rotate-45 sm:top-auto sm:right-5 sm:bottom-5">
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </span>
                </figure>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Benefits ---------- */
const BENEFITS = [
  {
    icon: Clock,
    title: "24/7 Transfer Service",
    text: "Travel day or night with round-the-clock airport transfers and private transportation, subject to local vehicle availability.",
  },
  {
    icon: MapPin,
    title: "Door-to-Door Transfers",
    text: "Travel directly between airports, hotels, homes and business destinations with private transportation arranged around your journey.",
  },
  {
    icon: CarFront,
    title: "Premium Vehicle Selection",
    text: "Choose from standard, executive and luxury vehicles, MPVs and minibuses to suit your passengers and luggage.",
  },
  {
    icon: Plane,
    title: "Airport Meet & Greet",
    text: "Arrange an airport pickup with a designated meeting point or Meet & Greet service where available.",
  },
  {
    icon: CalendarCheck,
    title: "Flexible Booking Options",
    text: "Plan one-way transfers, return journeys, hourly chauffeur hire or personalised multi-stop journeys.",
  },
  {
    icon: Globe,
    title: "European Coverage",
    text: "Explore private airport transfers and city-to-city transportation across European destinations, with availability checked for your chosen route.",
  },
];

/**
 * One-time entrance for the section. Everything is visible in the server HTML and
 * without scripts; parts still below the fold after hydration are hidden, then
 * revealed once when scrolled to. Wide screens reveal the whole composition
 * together; narrow screens reveal each stacked part as it arrives.
 */
function useAdvantageEntrance() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = ref.current;
    if (!section || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const find = (name: string) =>
      Array.from(section.querySelectorAll<HTMLElement>(`[data-adv="${name}"]`));
    const car = find("car")[0];
    const startLights = () => {
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        car?.classList.add("adv-lights-ready");
      }
    };
    const onArrival = (event: TransitionEvent) => {
      if (event.target === car && event.propertyName === "translate") startLights();
    };
    car?.addEventListener("transitionend", onArrival);
    const wide = window.matchMedia("(min-width: 1024px)").matches;
    const plan: [trigger: string, parts: string[]][] = wide
      ? [
          ["head", ["head"]],
          ["row", ["left", "car", "right", "ring"]],
        ]
      : [
          ["head", ["head"]],
          ["left", ["left"]],
          ["car", ["car", "ring"]],
          ["right", ["right"]],
        ];
    const pending = new Map<Element, HTMLElement[]>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          pending.get(entry.target)?.forEach((el) => el.classList.remove("adv-pending"));
          pending.delete(entry.target);
          io.unobserve(entry.target);
        }
      },
      { threshold: 0, rootMargin: "0px 0px -15% 0px" },
    );
    for (const [triggerName, partNames] of plan) {
      const trigger = find(triggerName)[0];
      if (!trigger || trigger.getBoundingClientRect().top < window.innerHeight * 0.85) continue;
      const parts = partNames.flatMap(find);
      parts.forEach((el) => el.classList.add("adv-pending"));
      pending.set(trigger, parts);
      io.observe(trigger);
    }
    // Also handle a restored scroll position where the car is already visible.
    const lightObserver = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        if (car && !car.classList.contains("adv-pending")) startLights();
        lightObserver.disconnect();
      }
    });
    if (car && !car.classList.contains("adv-pending")) lightObserver.observe(car);
    return () => {
      io.disconnect();
      lightObserver.disconnect();
      car?.removeEventListener("transitionend", onArrival);
      pending.forEach((parts) => parts.forEach((el) => el.classList.remove("adv-pending")));
    };
  }, []);
  return ref;
}

export function Benefits() {
  const left = BENEFITS.slice(0, 3);
  const right = BENEFITS.slice(3);
  const sectionRef = useAdvantageEntrance();
  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="benefits-title"
      className="relative overflow-hidden bg-pale py-16 md:py-20"
    >
      <div
        aria-hidden
        data-adv="ring"
        className="adv-ring pointer-events-none absolute left-1/2 top-1/2 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/10 sm:h-[42rem] sm:w-[42rem]"
      />
      <div
        aria-hidden
        data-adv="ring"
        className="adv-ring pointer-events-none absolute left-1/2 top-1/2 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/15 sm:h-[30rem] sm:w-[30rem]"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div data-adv="head" className="adv-head mx-auto max-w-2xl text-center">
          <Eyebrow className="justify-center">The Europe Airport Taxi Advantage</Eyebrow>
          <h2
            id="benefits-title"
            className="mt-4 text-[2rem] font-extrabold leading-[1.12] text-navy sm:text-4xl md:text-5xl"
          >
            Why Choose <span className="text-primary">Europe Airport Taxi</span>
          </h2>
          <p className="mt-4 leading-7 text-muted-foreground">
            Private transportation designed around your comfort, convenience and travel needs.
          </p>
        </div>
        <div
          data-adv="row"
          className="mt-10 grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(15rem,0.8fr)_minmax(0,1fr)] lg:gap-8"
        >
          <ul
            data-adv="left"
            className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1 lg:grid-rows-3 lg:gap-8"
          >
            {left.map((b, i) => (
              <BenefitItem key={b.title} {...b} side="left" index={i} />
            ))}
          </ul>
          <div data-adv="car" className="adv-car mx-auto flex h-full items-center justify-center">
            <div className="relative">
              <div
                aria-hidden
                className="absolute inset-x-4 bottom-2 top-8 rounded-full bg-primary/20 blur-3xl"
              />
              <img
                src={sedanTop}
                alt="Black executive sedan viewed from directly above"
                width={768}
                height={1344}
                loading="lazy"
                decoding="async"
                className="relative h-[25rem] w-auto drop-shadow-2xl sm:h-[30rem] lg:h-[34rem]"
              />
              <svg
                aria-hidden="true"
                data-testid="vehicle-lights"
                className="adv-lights pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 768 1344"
                fill="none"
              >
                <g
                  className="adv-headlights"
                  stroke="white"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path
                    d="M188 157 Q199 120 239 94 L221 119 Z M580 157 Q569 120 529 94 L547 119 Z"
                    strokeWidth="7"
                  />
                </g>
                <g
                  className="adv-taillights"
                  stroke="#ff3535"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path
                    d="M177 1151 Q175 1195 204 1212 L238 1230 M591 1151 Q593 1195 564 1212 L530 1230"
                    strokeWidth="8"
                  />
                </g>
              </svg>
            </div>
          </div>
          <ul
            data-adv="right"
            className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1 lg:grid-rows-3 lg:gap-8"
          >
            {right.map((b, i) => (
              <BenefitItem key={b.title} {...b} side="right" index={i} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function BenefitItem({
  icon: Icon,
  title,
  text,
  side,
  index,
}: {
  icon: typeof Plane;
  title: string;
  text: string;
  side: "left" | "right";
  index: number;
}) {
  return (
    <li className="adv-item h-full" style={{ "--adv-i": index } as CSSProperties}>
      <div
        className={`group flex h-full items-start gap-3.5 sm:max-lg:flex-col sm:max-lg:gap-3 ${side === "left" ? "lg:flex-row-reverse lg:text-right" : ""}`}
      >
        <span
          aria-hidden
          className={`adv-line mt-6 hidden h-px w-8 shrink-0 from-primary/60 to-transparent lg:block ${side === "left" ? "origin-left bg-gradient-to-r" : "origin-right bg-gradient-to-l"}`}
        />
        <span className="adv-icon shrink-0">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-card text-primary shadow-soft ring-1 ring-primary/20 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:bg-accent group-hover:ring-primary/35 motion-safe:group-hover:scale-105">
            <Icon className="h-5 w-5" strokeWidth={2} />
          </span>
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-[17px] font-bold leading-snug text-navy">{title}</h3>
          <p className="mt-1.5 text-[15px] leading-6 text-muted-foreground">{text}</p>
        </div>
      </div>
    </li>
  );
}

/* ---------- Airports ---------- */
const AIRPORTS = [
  {
    code: "FRA",
    slug: "frankfurt-airport-transfer",
    photo: PHOTOS["airport-fra"],
    welcome: "Frankfurt Airport",
    name: "Frankfurt Airport",
    city: "Frankfurt am Main",
    country: "Germany",
  },
  {
    code: "AMS",
    slug: "amsterdam-schiphol-airport-transfer",
    photo: PHOTOS["airport-ams"],
    welcome: "Schiphol Airport",
    name: "Amsterdam Schiphol Airport",
    city: "Near Amsterdam",
    country: "Netherlands",
  },
  {
    code: "CDG",
    slug: "paris-cdg-airport-transfer",
    photo: PHOTOS["airport-cdg"],
    welcome: "Charles de Gaulle Airport",
    name: "Paris Charles de Gaulle Airport",
    city: "Near Paris",
    country: "France",
  },
  {
    code: "BCN",
    slug: "barcelona-airport-transfer",
    photo: PHOTOS["airport-bcn"],
    welcome: "Barcelona–El Prat Airport",
    name: "Barcelona El Prat Airport",
    city: "Near Barcelona",
    country: "Spain",
  },
  {
    code: "FCO",
    slug: "rome-fiumicino-airport-transfer",
    photo: PHOTOS["airport-fco"],
    welcome: "Fiumicino Airport",
    name: "Rome Fiumicino Airport",
    city: "Fiumicino, near Rome",
    country: "Italy",
  },
  {
    code: "LHR",
    slug: "london-heathrow-airport-transfer",
    photo: PHOTOS["airport-lhr"],
    welcome: "Heathrow Airport",
    name: "London Heathrow Airport",
    city: "Greater London",
    country: "United Kingdom",
  },
];

export function Airports() {
  return (
    <>
      <section id="airports" aria-labelledby="airports-title" className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Eyebrow>Explore our airport destinations</Eyebrow>
              <h2
                id="airports-title"
                className="mt-4 text-[2rem] font-extrabold leading-[1.12] text-navy sm:text-4xl md:text-5xl"
              >
                Private Transfers from <span className="text-primary">Major European Airports</span>
              </h2>
            </div>
            <p className="max-w-md leading-7 text-muted-foreground">
              Arriving in Europe or heading to the airport? Explore private airport taxi services at
              major international airports and plan your onward journey with Europe Airport Taxi.
            </p>
          </Reveal>
          <ul className="airport-grid mt-10 grid gap-5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {AIRPORTS.map((a) => (
              <li key={a.code} className="h-full">
                <Reveal className="h-full">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:border-primary/40 hover:shadow-float focus-within:border-primary/40 motion-safe:hover:-translate-y-1">
                    <figure className="relative aspect-[16/10] overflow-hidden bg-muted">
                      <img
                        src={a.photo.src}
                        alt={a.photo.alt}
                        width={800}
                        height={500}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-overlay/80 via-overlay/10 to-transparent" />
                      <p className="absolute inset-x-4 bottom-3 font-display text-lg font-bold leading-tight text-navy-foreground sm:text-xl">
                        <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-navy-foreground/85">
                          Welcome to
                        </span>
                        {a.welcome}
                      </p>
                    </figure>
                    <PhotoCredit photo={a.photo} className="relative z-10 px-6 pt-2 sm:px-7" />
                    <div className="flex flex-1 flex-col p-6 pt-4 sm:p-7 sm:pt-4">
                      <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-pale px-3 py-1.5 text-[11px] font-bold tracking-widest text-primary ring-1 ring-primary/10">
                        <Plane className="h-3.5 w-3.5" aria-hidden /> {a.code}
                      </span>
                      <h3 className="mt-4 text-xl font-bold leading-snug text-navy [overflow-wrap:anywhere]">
                        {a.name}
                      </h3>
                      <p className="mt-2 text-[15px] leading-6 text-muted-foreground">
                        {a.city} · {a.country}
                      </p>
                      {/* One link per card; its ::after stretches over the card so the whole card is clickable. */}
                      <Link
                        to="/airports/$slug/"
                        params={{ slug: a.slug }}
                        aria-label={`Explore Airport Transfers: ${a.name} (${a.code}) guide`}
                        className="mt-auto inline-flex w-fit items-center gap-1.5 pt-6 text-sm font-semibold text-primary after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-hidden focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-navy"
                      >
                        Explore Airport Transfers
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                          aria-hidden
                        />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal className="mt-10 flex justify-center">
            <Link
              to="/airports/"
              className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-7 py-3 text-[15px] font-semibold text-primary-foreground shadow-soft transition-colors duration-200 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              View All European Airports
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
          </Reveal>
        </div>
      </section>
      <PopularRoutes />
    </>
  );
}

/* ---------- Popular routes ---------- */
const ROUTES = [
  {
    code: "FRA",
    country: "Germany",
    pickup: "Frankfurt Airport",
    destination: "Frankfurt City Centre",
  },
  {
    code: "AMS",
    country: "Netherlands",
    pickup: "Amsterdam Schiphol Airport",
    destination: "Amsterdam City Centre",
  },
  {
    code: "CDG",
    country: "France",
    pickup: "Paris Charles de Gaulle Airport",
    destination: "Paris City Centre",
  },
  {
    code: "BCN",
    country: "Spain",
    pickup: "Barcelona El Prat Airport",
    destination: "Barcelona City Centre",
  },
  {
    code: "FCO",
    country: "Italy",
    pickup: "Rome Fiumicino Airport",
    destination: "Rome City Centre",
  },
  {
    code: "LHR",
    country: "United Kingdom",
    pickup: "London Heathrow Airport",
    destination: "Central London",
  },
];

function PopularRoutes() {
  return (
    <section id="routes" aria-labelledby="routes-title" className="bg-pale/60 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <Eyebrow>Popular transfer routes</Eyebrow>
          <h2
            id="routes-title"
            className="mt-4 text-[2rem] font-extrabold leading-[1.12] text-navy sm:text-4xl md:text-5xl"
          >
            From the Airport to <span className="text-primary">Your Destination</span>
          </h2>
          <p className="mt-5 leading-7 text-muted-foreground">
            Explore popular airport-to-city journeys with Europe Airport Taxi. Plan your private
            transfer directly to your hotel, home or business destination.
          </p>
        </Reveal>
        <ul className="route-grid mt-10 grid gap-5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {ROUTES.map((r) => (
            <li key={r.code} className="h-full">
              <Reveal className="h-full">
                <article className="group relative flex h-full flex-col rounded-3xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-float focus-within:border-primary/40 motion-safe:hover:-translate-y-1 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-pale px-3 py-1.5 text-[11px] font-bold tracking-widest text-primary ring-1 ring-primary/10">
                      <Plane className="h-3.5 w-3.5" aria-hidden /> {r.code}
                    </span>
                    <span className="text-right text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      {r.country}
                    </span>
                  </div>
                  <h3 className="mt-6 flex flex-col gap-9 font-display">
                    <span className="relative block min-h-11 pl-15">
                      <span className="absolute left-0 top-0 grid h-11 w-11 place-items-center rounded-full bg-gradient-teal text-primary-foreground shadow-soft">
                        <Plane className="h-5 w-5" aria-hidden />
                      </span>
                      <span
                        className="route-line absolute left-[21px] top-13 -bottom-7 w-0.5 rounded-full"
                        aria-hidden
                      />
                      <span className="block font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                        Pickup<span className="sr-only">: </span>
                      </span>
                      <span className="mt-1 block text-lg font-bold leading-snug text-navy [overflow-wrap:anywhere]">
                        {r.pickup}
                      </span>
                    </span>
                    <span className="sr-only"> to </span>
                    <span className="relative block min-h-11 pl-15">
                      <span className="absolute left-0 top-0 grid h-11 w-11 place-items-center rounded-full bg-pale text-primary ring-1 ring-primary/20">
                        <MapPin className="h-5 w-5" aria-hidden />
                      </span>
                      <span className="block font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                        Destination<span className="sr-only">: </span>
                      </span>
                      <span className="mt-1 block text-lg font-bold leading-snug text-navy [overflow-wrap:anywhere]">
                        {r.destination}
                      </span>
                    </span>
                  </h3>
                  <div className="mt-auto pt-6">
                    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-border pt-4">
                      <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-navy">
                        <CarFront className="h-4 w-4 text-primary" aria-hidden /> Private Transfer
                      </span>
                      {/* One link per card; its ::after stretches over the card so the whole card is clickable. */}
                      <a
                        href="#book"
                        aria-label={`Plan Transfer: ${r.pickup} (${r.code}) to ${r.destination}`}
                        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-hidden focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-navy"
                      >
                        Plan Transfer
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                          aria-hidden
                        />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Fleet ---------- */
const FLEET = [
  {
    name: "Economy Sedan",
    img: economy,
    alt: "Black economy sedan on a European city street",
    use: "Suited to one to three passengers with standard luggage",
    icon: CarFront,
  },
  {
    name: "Business Sedan",
    img: business,
    alt: "Black executive sedan at an airport departures curb",
    use: "Suited to business travellers wanting a more spacious car",
    icon: Briefcase,
  },
  {
    name: "Business Van",
    img: van,
    alt: "Black passenger van at airport arrivals",
    use: "Suited to families and small groups with several suitcases",
    icon: Users,
  },
  {
    name: "Minibus",
    img: minibus,
    alt: "Black passenger minibus outside an airport terminal",
    use: "Suited to larger groups, sports gear or bulky luggage",
    icon: Luggage,
  },
];

export function Fleet() {
  return (
    <section
      id="fleet"
      aria-labelledby="fleet-title"
      className="bg-navy py-16 text-navy-foreground md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <Eyebrow className="text-primary-bright">Our fleet</Eyebrow>
          <h2
            id="fleet-title"
            className="mt-4 text-[2rem] font-extrabold leading-[1.12] sm:text-4xl md:text-5xl"
          >
            A Vehicle for <span className="text-primary-bright">Every Journey</span>
          </h2>
          <p className="mt-4 leading-7 text-navy-foreground/75">
            Choose by group size and luggage. The descriptions are a guide only; exact passenger and
            luggage capacity and vehicle models are confirmed for each journey.
          </p>
        </Reveal>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FLEET.map((f, i) => (
            <li key={f.name}>
              <Reveal delay={i * 80}>
                <article className="group overflow-hidden rounded-3xl bg-navy-foreground/5 ring-1 ring-navy-foreground/10 transition-all hover:-translate-y-1 hover:ring-primary-bright/50">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={f.img}
                      alt={f.alt}
                      width={1024}
                      height={768}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold">{f.name}</h3>
                    <p className="mt-2 flex items-center gap-2 text-[15px] text-navy-foreground/75">
                      <f.icon className="h-4 w-4 text-primary-bright" /> {f.use}
                    </p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- How it works ---------- */
const STEPS = [
  {
    icon: Route,
    title: "Enter Your Journey",
    text: "Add your pickup, drop-off, date, time and number of passengers.",
  },
  {
    icon: CarFront,
    title: "Compare Transfer Options",
    text: "Review the vehicle guidance for your group and luggage before checking the demo summary.",
  },
  {
    icon: CalendarCheck,
    title: "Review Your Request",
    text: "Check the journey summary. Online confirmation and payment are not available yet.",
  },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow className="justify-center">How it works</Eyebrow>
          <h2
            id="how-title"
            className="mt-4 text-[2rem] font-extrabold leading-[1.12] text-navy sm:text-4xl md:text-5xl"
          >
            How Airport Taxi <span className="text-primary">Booking Works</span>
          </h2>
        </Reveal>
        <ol className="relative mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
          <span
            aria-hidden
            className="absolute left-[16%] right-[16%] top-8 hidden border-t-2 border-dashed border-primary/30 md:block"
          />
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative text-center">
              <Reveal delay={i * 120}>
                <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-teal text-primary-foreground shadow-float">
                  <s.icon className="h-6 w-6" />
                  <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-coral text-xs font-bold text-coral-foreground">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-6 text-xl font-bold text-navy">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-[15px] leading-6 text-muted-foreground">
                  {s.text}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Destinations ---------- */
const COUNTRIES = [
  { name: "Germany", photo: PHOTOS["dest-germany"] },
  { name: "France", photo: PHOTOS["dest-france"] },
  { name: "Spain", photo: PHOTOS["dest-spain"] },
  { name: "Italy", photo: PHOTOS["dest-italy"] },
  { name: "Netherlands", photo: PHOTOS["dest-netherlands"] },
  { name: "Switzerland", photo: PHOTOS["dest-switzerland"] },
  { name: "Austria", photo: PHOTOS["dest-austria"] },
  { name: "Portugal", photo: PHOTOS["dest-portugal"] },
];

export function Destinations() {
  return (
    <section id="countries" aria-labelledby="dest-title" className="bg-pale py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <Eyebrow>Destinations</Eyebrow>
            <h2
              id="dest-title"
              className="mt-4 text-[2rem] font-extrabold leading-[1.12] text-navy sm:text-4xl md:text-5xl"
            >
              Popular Destinations <span className="text-primary">Across Europe</span>
            </h2>
          </div>
          <p className="max-w-sm leading-7 text-muted-foreground">
            Countries travellers often plan trips to. Coverage is checked route by route, so
            availability for a specific airport or address is confirmed when you make a request.
          </p>
        </Reveal>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {COUNTRIES.map((c, i) => (
            <li key={c.name}>
              <Reveal delay={(i % 4) * 70} className="h-full">
                <figure className="group relative aspect-[4/5] overflow-hidden rounded-3xl shadow-soft ring-1 ring-overlay/5">
                  <img
                    src={c.photo.src}
                    alt={c.photo.alt}
                    width={640}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover contrast-[1.04] saturate-[1.03] transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-overlay/90 via-overlay/20 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
                  <figcaption className="absolute inset-x-3 bottom-3 rounded-2xl bg-overlay/25 px-3 py-2.5 font-display text-base font-bold text-navy-foreground backdrop-blur-sm sm:inset-x-4 sm:bottom-4 sm:text-xl">
                    {c.name}
                  </figcaption>
                </figure>
                <PhotoCredit photo={c.photo} className="mt-1.5 px-1" />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function PhotoCredit({ photo, className }: { photo: Photo; className?: string }) {
  return (
    <p
      className={`text-[11px] leading-4 text-muted-foreground [overflow-wrap:anywhere] ${className ?? ""}`}
    >
      Photo:{" "}
      <a
        href={photo.source}
        target="_blank"
        rel="noopener noreferrer license"
        className="underline-offset-2 hover:text-primary hover:underline"
      >
        {photo.credit}
      </a>{" "}
      · {photo.license}
    </p>
  );
}

/* ---------- Trust ---------- */
const JOURNEY = [
  {
    icon: ClipboardList,
    title: "Clear details up front",
    text: "Your route, date, time and passenger count are captured in one place before you travel.",
  },
  {
    icon: MapPinned,
    title: "Direct to your address",
    text: "A private transfer takes your group straight to where you need to be, without changes.",
  },
  {
    icon: ShieldCheck,
    title: "Plan before you fly",
    text: "Arranging your ride in advance means one less thing to organise after landing.",
  },
  {
    icon: Headset,
    title: "Support before you travel",
    text: "Contact details are listed at the bottom of this page for questions or special requests.",
  },
];

export function Trust() {
  return (
    <section aria-labelledby="trust-title" className="py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <Eyebrow>Your journey</Eyebrow>
          <h2
            id="trust-title"
            className="mt-4 text-[2rem] font-extrabold leading-[1.12] text-navy sm:text-4xl md:text-5xl"
          >
            A Calmer Way to <span className="text-primary">Arrive</span>
          </h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            You send the journey details; the route, vehicle and price are then confirmed with you
            before travel. Details of how each transfer is carried out will be published here once
            finalised.
          </p>
          <div className="mt-8 flex items-center gap-4 rounded-3xl bg-gradient-teal p-6 text-primary-foreground shadow-float">
            <Compass className="h-10 w-10 shrink-0" />
            <p className="font-display text-lg font-bold leading-snug">
              Land, meet your ride, and continue your journey.
            </p>
          </div>
        </Reveal>
        <ul className="grid gap-4 sm:grid-cols-2">
          {JOURNEY.map((j, i) => (
            <li key={j.title}>
              <Reveal delay={i * 80}>
                <article className="h-full rounded-3xl border border-border bg-card p-6 transition-shadow hover:shadow-soft">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-pale text-primary">
                    <j.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-navy">{j.title}</h3>
                  <p className="mt-2 text-[15px] leading-6 text-muted-foreground">{j.text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Services ---------- */
const SERVICES = [
  {
    icon: Plane,
    title: "Airport Transfers",
    text: "Private airport pickups and drop-offs connecting airports, hotels, homes and business destinations.",
    link: true,
  },
  {
    icon: Route,
    title: "City-to-City Transfers",
    text: "Comfortable door-to-door journeys between European cities, without unnecessary stops.",
    link: false,
  },
  {
    icon: Clock,
    title: "Hourly Chauffeur Service",
    text: "Flexible private chauffeur hire for meetings, sightseeing and personalised itineraries.",
    link: false,
  },
  {
    icon: Briefcase,
    title: "Business & VIP Transfers",
    text: "Professional executive and luxury transportation for corporate travellers and special occasions.",
    link: false,
  },
  {
    icon: Users,
    title: "Group & Family Transfers",
    text: "Spacious private vehicles for families, friends and groups travelling together.",
    link: false,
  },
];

/* Desktop: three cards, then two wider cards. Tablet: two columns, last card full width. */
const SERVICE_SPANS = [
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-3",
  "sm:col-span-2 lg:col-span-3",
];

export function Services() {
  return (
    <section id="transfer-services" aria-labelledby="services-title" className="pb-16 md:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-3xl">
          <Eyebrow>Our transfer services</Eyebrow>
          <h2
            id="services-title"
            className="mt-4 text-[2rem] font-extrabold leading-[1.12] text-navy sm:text-4xl md:text-5xl"
          >
            Private Taxi &amp; Chauffeur Services{" "}
            <span className="text-primary">Across Europe</span>
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            From airport pickups to business journeys and family holidays, Europe Airport Taxi
            offers private transportation tailored to your travel needs, 24 hours a day.
          </p>
        </Reveal>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-6">
          {SERVICES.map((sv, i) => (
            <li key={sv.title} className={`h-full ${SERVICE_SPANS[i] ?? ""}`}>
              <Reveal delay={i * 80} className="h-full">
                <article className="flex h-full flex-col rounded-3xl border border-border bg-card p-6 transition-[border-color,box-shadow,transform] duration-200 hover:border-primary/40 hover:shadow-soft motion-safe:hover:-translate-y-1 sm:p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-teal text-primary-foreground shadow-soft">
                    <sv.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-lg font-bold leading-snug text-navy">{sv.title}</h3>
                  <p className="mt-2 text-[15px] leading-6 text-muted-foreground">{sv.text}</p>
                  {sv.link && (
                    <Link
                      to="/airports/"
                      aria-label={`Explore Service: ${sv.title} — airport guides`}
                      className="group/link mt-auto inline-flex min-h-11 items-center gap-1.5 self-start pt-4 text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                    >
                      Explore Service
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover/link:translate-x-1"
                        aria-hidden
                      />
                    </Link>
                  )}
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Pickup info ---------- */
const PICKUP = [
  {
    title: "Select an airport pickup",
    text: "Enter the airport name or code as your pickup location.",
  },
  {
    title: "Use your arrival time",
    text: "Enter your arrival date and time as part of the demo journey summary.",
  },
  {
    title: "Confirm the pickup point",
    text: "The exact meeting point at the terminal is agreed with you before travel.",
  },
  {
    title: "Passengers",
    text: "Enter the number of passengers; vehicle choices are confirmed outside this demo form.",
  },
  {
    title: "Receive journey details",
    text: "Journey details are sent once your request is confirmed. Online confirmation is not live yet.",
  },
];

export function PickupInfo() {
  return (
    <section aria-labelledby="pickup-title" className="pb-16 md:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="rounded-[2rem] bg-pale p-6 sm:p-10">
          <h2
            id="pickup-title"
            className="text-[1.75rem] font-extrabold leading-[1.15] text-navy sm:text-4xl"
          >
            Airport Pickup <span className="text-primary">Information</span>
          </h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PICKUP.map((p, i) => (
              <li key={p.title} className="rounded-2xl bg-card p-5 shadow-soft">
                <span className="font-display text-sm font-extrabold text-primary">0{i + 1}</span>
                <h3 className="mt-2 font-bold leading-snug text-navy">{p.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{p.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

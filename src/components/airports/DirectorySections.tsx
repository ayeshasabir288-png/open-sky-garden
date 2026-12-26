import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BriefcaseBusiness,
  CarFront,
  Check,
  Clock3,
  Plus,
  Minus,
  Handshake,
  Hotel,
  Luggage,
  MapPin,
  Plane,
  Route,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Eyebrow, Reveal } from "@/components/home/primitives";
import { FLEET_VEHICLES } from "@/components/home/FleetCarousel";
import { AIRPORTS, type Airport } from "@/lib/airports";
import {
  COUNTRY_PHOTOS,
  DIRECTORY_COUNTRIES,
  DIRECTORY_FAQS,
  DIRECTORY_NAMES,
  DIRECTORY_ROUTES,
} from "@/lib/airports/directory";
import { PHOTOS } from "@/components/home/photos";
import type { Photo } from "@/components/home/photos";
import meetImage from "@/assets/arrival/arrival-meet-and-greet.webp";
import pickupImage from "@/assets/arrival/arrival-standard-pickup.webp";
import chauffeurWelcome from "@/assets/photos/airport-chauffeur-welcome.webp.asset.json";
import styles from "./DirectorySections.module.css";

const shell = "mx-auto max-w-6xl px-4 sm:px-6";
const section = "py-12 md:py-16";
const routePhotos: Record<string, Photo> = {
  AMS: PHOTOS["dest-netherlands"],
  CDG: PHOTOS["dest-france"],
  BCN: PHOTOS["dest-spain"],
  FCO: PHOTOS["dest-italy"],
};
const planner = (
  <Link to="/" hash="book">
    Plan Your Airport Journey <ArrowRight aria-hidden="true" />
  </Link>
);

export function DirectoryHeading({
  label,
  title,
  text,
  dark = false,
}: {
  label: string;
  title: string;
  text?: string;
  dark?: boolean;
}) {
  return (
    <div className="mx-auto max-w-[50rem] text-center">
      <Eyebrow className={dark ? "text-primary-bright" : ""}>{label}</Eyebrow>
      <h2
        className={`mt-3 text-3xl font-extrabold leading-tight sm:text-4xl ${dark ? "text-navy-foreground" : "text-navy"}`}
      >
        {title}
      </h2>
      {text && (
        <p
          className={`mt-4 text-base leading-7 ${dark ? "text-navy-foreground/80" : "text-muted-foreground"}`}
        >
          {text}
        </p>
      )}
    </div>
  );
}

function Credit({ photo }: { photo: Photo }) {
  return (
    <p className="sr-only" data-photo-credit>
      Photo: {photo.credit} · {photo.license} · Full attribution on the Photo credits page.
    </p>
  );
}

export function DirectoryAirportCard({ airport: a }: { airport: Airport }) {
  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-shadow hover:shadow-soft">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={a.photo.src}
          alt={a.photo.alt}
          width={900}
          height={563}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 motion-reduce:transition-none motion-safe:group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-overlay/85 via-transparent to-transparent" />
        <span className="absolute top-4 left-4 rounded-full bg-overlay/80 px-3 py-1.5 text-xs font-bold tracking-wider text-navy-foreground">
          {a.code}
        </span>
        <span className="absolute top-4 right-4 rounded-full bg-card/95 px-3 py-1.5 text-xs font-semibold text-navy">
          {a.country}
        </span>
        <h3 className="absolute inset-x-5 bottom-5 text-2xl font-extrabold leading-tight text-navy-foreground">
          {DIRECTORY_NAMES[a.code]}
        </h3>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          {a.city}, {a.country}
        </p>
        <details className="mt-3 mb-5 text-sm text-muted-foreground">
          <summary className="cursor-pointer font-semibold text-primary">Airport overview</summary>
          <p className="mt-2 leading-6">{a.description}</p>
        </details>
        <Credit photo={a.photo} />
        <Button asChild variant="outline" className="mt-auto justify-between rounded-full">
          <Link
            to="/airports/$slug/"
            params={{ slug: a.slug }}
            aria-label={`Explore Airport: ${DIRECTORY_NAMES[a.code]}`}
          >
            Explore Airport <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </article>
  );
}

export function DirectoryServices() {
  const items: { icon: LucideIcon; title: string; text: string }[] = [
    {
      icon: Plane,
      title: "Private airport arrivals",
      text: "Plan the connection after baggage collection and border checks, with your terminal and final address clearly identified.",
    },
    {
      icon: Clock3,
      title: "Airport departures",
      text: "Discuss a pickup time that accounts for your airline’s check-in advice, the departure terminal and possible road delays.",
    },
    {
      icon: Hotel,
      title: "Airport-to-hotel journeys",
      text: "Provide the full hotel address, including any access restrictions, rather than relying on the hotel name alone.",
    },
    {
      icon: MapPin,
      title: "Airport-to-city journeys",
      text: "Choose the actual city address. A station, business district and private home may require very different onward connections.",
    },
    {
      icon: BriefcaseBusiness,
      title: "Executive chauffeur transportation",
      text: "Explain your meeting schedule and preferred vehicle category so a provider can assess the journey you need.",
    },
    {
      icon: Users,
      title: "Group and family transportation",
      text: "Count every passenger and bag, and discuss child seats or accessibility requirements before agreeing to transport.",
    },
  ];
  return (
    <section className={`${section} bg-background`} aria-label="Private airport taxi services">
      <div className={`${shell} grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14`}>
        <Reveal className="relative pb-14 pr-8 sm:pr-14">
          <figure className="relative overflow-hidden rounded-3xl bg-card shadow-soft">
            <img
              src={chauffeurWelcome.url}
              alt="Illustrative chauffeurs assisting passengers beside black vehicles outside a glass airport terminal"
              width={1200}
              height={515}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover object-[60%_center]"
            />
            <figcaption className="absolute top-3 right-3 left-3 rounded-xl bg-overlay/85 px-3 py-2 text-xs leading-5 text-navy-foreground">
              Illustrative image — not a photograph of our staff or operations.
            </figcaption>
          </figure>
          <figure className="absolute right-0 bottom-0 w-3/5 overflow-hidden rounded-2xl border-4 border-card bg-card shadow-soft">
            <img
              src={meetImage}
              alt="Illustrative chauffeur greeting in an airport arrivals hall"
              width={1200}
              height={800}
              loading="lazy"
              className="aspect-[3/2] w-full object-cover"
            />
            <figcaption className="px-3 py-2 text-xs text-muted-foreground">
              Illustrative greeting experience
            </figcaption>
          </figure>
        </Reveal>
        <div>
          <Eyebrow>Beyond the terminal</Eyebrow>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight text-navy sm:text-4xl">
            Private Airport Taxi Services Across Europe
          </h2>
          <p className="mt-5 leading-7 text-muted-foreground">
            A private airport taxi can connect your arrival or departure with the place you actually
            need to reach: a hotel, business location or private address. Start with the whole
            itinerary, not just the airport name. Comparing airport transportation options is easier
            when terminal access, luggage and the last part of the journey are considered together.
          </p>
          <ul className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2">
            {items.map(({ icon: Icon, title, text }) => (
              <li key={title} className="border-t border-border pt-4">
                <Icon className="mb-2 h-5 w-5 text-primary" aria-hidden="true" />
                <h3 className="font-bold text-navy">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-6 text-muted-foreground">
            Airport taxi services and chauffeur arrangements remain subject to local availability
            and provider confirmation. The current planner does not make a reservation or take
            payment.
          </p>
          <Button asChild className="mt-6 rounded-full">
            {planner}
          </Button>
        </div>
      </div>
    </section>
  );
}

export function DirectoryCountries({ onCountry }: { onCountry: (country: string) => void }) {
  return (
    <section className={`${section} bg-card`} aria-label="Airports by country">
      <div className={shell}>
        <DirectoryHeading
          label="Six countries, one starting point"
          title="Find European Airports by Country"
          text="Explore airport destinations by country and discover useful information for planning your private taxi journey."
        />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DIRECTORY_COUNTRIES.map((country) => {
            const photo = COUNTRY_PHOTOS[country.name];
            return (
              <li key={country.name}>
                <button
                  type="button"
                  onClick={() => onCountry(country.name)}
                  aria-label={`Explore Airports in ${country.name}`}
                  className="group flex w-full items-center gap-4 overflow-hidden rounded-2xl border border-border bg-card text-left transition-colors hover:border-primary"
                >
                  {photo && (
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={240}
                      height={240}
                      loading="lazy"
                      className="h-28 w-24 shrink-0 object-cover"
                    />
                  )}
                  <span className="min-w-0 py-4 pr-4">
                    <span className="block font-display text-lg font-bold text-navy">
                      {country.name}
                    </span>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      {country.count} airport {country.count === 1 ? "guide" : "guides"}
                    </span>
                    <span className="mt-2 flex items-center gap-2 text-sm font-semibold text-primary">
                      Explore Airports <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </span>
                </button>
                {photo && <Credit photo={photo} />}
              </li>
            );
          })}
        </ul>
        <p className="mx-auto mt-5 max-w-2xl text-center text-sm leading-6 text-muted-foreground">
          Counts reflect completed guides, not all airports or confirmed service coverage. Country
          images illustrate the destination; the United Kingdom card shows Heathrow’s terminal.
        </p>
        <div className="mt-6 text-center">
          <Button asChild variant="outline" className="rounded-full">
            <Link to="/countries/">
              Explore All Countries <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function DirectoryPickup() {
  return (
    <section className={`${section} bg-background`} aria-label="Airport pickup options">
      <div className={shell}>
        <DirectoryHeading
          label="Arrive with a clear plan"
          title="Choose the Right Airport Pickup Experience"
          text="Pickup arrangements vary between airports. Agree the meeting location and what is included before travelling, then keep those instructions accessible when you land."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {[
            {
              title: "Standard Airport Pickup",
              image: pickupImage,
              alt: "Illustration of a black sedan in a designated airport pickup bay",
              text: "Arrange to meet at a location agreed with your provider. This may be a designated pickup bay rather than the public taxi rank. Confirm the terminal, level and any walking directions; collect your luggage before proceeding to the meeting point.",
              extra:
                "Keep the provider’s contact details and pickup instructions with your travel documents.",
            },
            {
              title: "Meet & Greet Service",
              image: meetImage,
              alt: "Illustration of a suited chauffeur holding a name board in an arrivals terminal",
              text: "The planned greeting experience includes a chauffeur welcome, guidance towards the vehicle and assistance with luggage where available. Ask where the chauffeur can wait and how you will recognise them. Access and arrangements depend on the airport and the provider.",
              extra: "Confirm any greeting requirements, assistance needs and charges in advance.",
            },
          ].map((o) => (
            <Reveal key={o.title}>
              <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-card shadow-soft">
                <div className="relative overflow-hidden">
                  <img
                    src={o.image}
                    alt={o.alt}
                    width={1200}
                    height={800}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <span className="absolute bottom-3 right-3 rounded-full bg-overlay/80 px-3 py-1 text-xs text-navy-foreground">
                    Illustrative image
                  </span>
                </div>
                <div className="relative mx-4 -mt-5 flex-1 rounded-t-2xl bg-card p-5 sm:mx-6 sm:p-6">
                  <h3 className="text-2xl font-extrabold text-navy">{o.title}</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">{o.text}</p>
                  <p className="mt-4 flex gap-2 text-sm leading-6 text-primary">
                    <Check className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                    {o.extra}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <aside className="mt-6 flex flex-col gap-4 rounded-2xl bg-navy p-6 text-navy-foreground sm:flex-row sm:items-start">
          <Clock3 className="h-7 w-7 shrink-0 text-primary-bright" aria-hidden="true" />
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary-bright">
              Planned integration
            </p>
            <h3 className="mt-1 text-xl font-bold">Flight Monitoring & Arrival Support</h3>
            <p className="mt-2 max-w-4xl leading-7 text-navy-foreground/80">
              Flight monitoring is intended to help coordinate pickup when the operational
              integration becomes available. It does not currently track flights or update drivers
              on this website. If your schedule changes, contact the provider responsible for your
              journey; waiting arrangements must be confirmed separately.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

export function DirectoryRoutes() {
  return (
    <section className={`${section} bg-card`} aria-label="Popular airport routes">
      <div className={shell}>
        <DirectoryHeading
          label="The journey beyond arrivals"
          title="Popular Airport-to-City Journeys"
          text="Discover common onward journeys from major European airports to nearby city centres, hotels and business districts."
        />
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AIRPORTS.map((a) => {
            const route = DIRECTORY_ROUTES[a.code];
            if (!route) return null;
            const photo = routePhotos[a.code] ?? a.photo;
            return (
              <li key={a.code}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-shadow hover:shadow-soft">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={900}
                      height={506}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105 motion-reduce:transition-none"
                    />
                    <span className="absolute right-3 bottom-3 rounded-full bg-overlay/80 px-3 py-1 text-xs text-navy-foreground">
                      {routePhotos[a.code] ? route.destination : "Departure airport"}
                    </span>
                  </div>
                  <Credit photo={photo} />
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-primary">
                      {a.code} · {a.country}
                    </p>
                    <h3 className="mt-3 text-lg font-bold text-navy">
                      {DIRECTORY_NAMES[a.code]} to {route.destination}
                    </h3>
                    <div className="relative mt-5 space-y-5 pl-7">
                      <span
                        className="absolute top-3 bottom-3 left-2 w-px bg-primary/30"
                        aria-hidden="true"
                      />
                      <p className="relative text-sm">
                        <Plane
                          className="absolute -left-7 h-4 w-4 bg-card text-primary"
                          aria-hidden="true"
                        />
                        {DIRECTORY_NAMES[a.code]}
                      </p>
                      <p className="relative text-sm font-semibold">
                        <MapPin
                          className="absolute -left-7 h-4 w-4 bg-card text-primary"
                          aria-hidden="true"
                        />
                        {route.destination}
                      </p>
                    </div>
                    <p className="mt-5 mb-5 text-sm leading-6 text-muted-foreground">
                      {route.text}
                    </p>
                    <Button asChild variant="link" className="mt-auto justify-start px-0">
                      <Link
                        to="/airports/$slug/"
                        params={{ slug: a.slug }}
                        aria-label={`Plan Your Journey: ${a.code}`}
                      >
                        Plan Your Journey <ArrowRight aria-hidden="true" />
                      </Link>
                    </Button>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
        <p className="mt-5 text-center text-sm text-muted-foreground">
          Read the relevant guide for official transport sources. No live fares, distances or travel
          times are quoted here.
        </p>
      </div>
    </section>
  );
}

export function DirectoryFleet() {
  return (
    <section className={`${section} bg-navy text-navy-foreground`} aria-label="Airport taxi fleet">
      <div className={shell}>
        <DirectoryHeading
          dark
          label="Travel with the right space"
          title="Find the Right Vehicle for Your Airport Journey"
          text="Choose a vehicle according to your passenger numbers, luggage requirements and preferred travel experience."
        />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {FLEET_VEHICLES.map((v) => (
            <li
              key={v.name}
              className="flex flex-col rounded-2xl border border-navy-foreground/15 bg-navy-foreground/5 p-4"
            >
              <img
                src={v.img}
                alt={v.alt}
                width={960}
                height={560}
                loading="lazy"
                className="aspect-[960/560] w-full object-contain"
              />
              <h3 className="mt-3 font-extrabold">{v.name}</h3>
              <p className="mt-1 min-h-10 text-xs leading-5 text-navy-foreground/75">{v.model}</p>
              <p className="mt-4 flex items-center gap-2 text-xs">
                <Users className="h-4 w-4 shrink-0 text-primary-bright" aria-hidden="true" />
                {v.passengers}
              </p>
              <p className="mt-2 flex items-start gap-2 text-xs leading-5">
                <Luggage className="h-4 w-4 shrink-0 text-primary-bright" aria-hidden="true" />
                {v.luggage}
              </p>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-6 text-navy-foreground/75">
          Illustrative vehicles, not photographs of a confirmed fleet. Models are examples or
          equivalents; availability and luggage space must be confirmed for your journey. Oversized
          items, child seats and mobility equipment may affect the category you need.
        </p>
      </div>
    </section>
  );
}

export function DirectoryBenefits() {
  const benefits: { icon: LucideIcon; title: string; text: string }[] = [
    {
      icon: Route,
      title: "Private Door-to-Door Travel",
      text: "Plan around your destination address, reducing the need to connect between stations and onward transport where a direct vehicle journey is suitable.",
    },
    {
      icon: MapPin,
      title: "Flexible Airport Pickup Options",
      text: "Consider an agreed pickup location or the planned Meet & Greet option, with the precise arrangement checked for your terminal.",
    },
    {
      icon: Handshake,
      title: "Professional Chauffeur Experience",
      text: "Discuss greeting, communication and luggage assistance expectations with the provider before agreeing to the journey.",
    },
    {
      icon: CarFront,
      title: "Comfortable Vehicle Selection",
      text: "Compare category guidance against passenger numbers and bags, rather than selecting a vehicle by appearance alone.",
    },
    {
      icon: Users,
      title: "Business and Family Travel",
      text: "Include meeting schedules, children and equipment in your plan so the practical details are clear from the beginning.",
    },
    {
      icon: ShieldCheck,
      title: "European Airport Coverage",
      text: "Explore six completed airport guides across six countries. Check local service availability separately for the route you need.",
    },
  ];
  return (
    <section className={`${section} bg-card`} aria-label="Airport taxi benefits">
      <div className={shell}>
        <DirectoryHeading
          label="Thoughtful airport planning"
          title="Why Choose Europe Airport Taxi for Airport Travel?"
        />
        <ul className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(({ icon: Icon, title, text }) => (
            <li key={title} className="border-t border-border pt-5">
              <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
              <h3 className="mt-3 text-lg font-bold text-navy">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function DirectoryJourney() {
  const journey = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = journey.current;
    if (
      !el ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          el.dataset["started"] = "true";
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <section
      ref={journey}
      className={`${section} bg-background ${styles["journey"]}`}
      aria-label="How airport journey planning works"
    >
      <div className={shell}>
        <DirectoryHeading
          label="Prepare before you travel"
          title="Plan Your Airport Taxi in Four Simple Steps"
          text="Use this directory to prepare a clear itinerary. The existing booking interface is a journey preview until the live booking engine becomes available."
        />
        <div className={styles["road"]} aria-hidden="true">
          <span className={styles["roadProgress"]} />
          <svg className={styles["vehicle"]} viewBox="0 0 80 36" fill="none">
            <path d="M8 24v-8l11-3 10-10h27l13 12 7 3v10H8Z" fill="currentColor" />
            <path d="m26 13 7-7h20l8 7H26Z" fill="var(--navy-foreground)" opacity=".8" />
            <circle cx="23" cy="28" r="6" fill="var(--overlay)" />
            <circle cx="62" cy="28" r="6" fill="var(--overlay)" />
            <circle cx="23" cy="28" r="2.5" fill="var(--navy-foreground)" />
            <circle cx="62" cy="28" r="2.5" fill="var(--navy-foreground)" />
          </svg>
        </div>
        <ol className="mt-8 grid gap-6 md:grid-cols-4">
          {[
            [
              "Select Your Airport",
              "Open the completed guide for your arrival or departure airport and check the terminal information and official transport links.",
            ],
            [
              "Enter Your Destination",
              "Use the homepage journey planner to enter your address, date, time and passenger numbers. Include the actual hotel or business address.",
            ],
            [
              "Choose Your Vehicle",
              "Compare the category guidance here with your luggage and passengers. Record your preference separately; the preview has no vehicle-selection field.",
            ],
            [
              "Review Your Journey",
              "Check the details shown in the preview. It does not send an enquiry, reserve transport, confirm a price or take payment.",
            ],
          ].map(([title, text], i) => (
            <li
              key={title}
              className="relative border-l-2 border-primary/25 pl-5 md:border-t-2 md:border-l-0 md:pt-5 md:pl-0"
            >
              <span className={styles["stepNumber"]} style={{ animationDelay: `${i * 1.2}s` }}>
                0{i + 1}
              </span>
              <h3 className="mt-3 text-lg font-bold text-navy">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 text-center">
          <Button asChild className="rounded-full">
            {planner}
          </Button>
        </div>
      </div>
    </section>
  );
}

export function DirectoryFaq() {
  return (
    <section
      id="directory-faq"
      className={`${section} bg-card`}
      aria-label="Airport taxi frequently asked questions"
    >
      <div className={shell}>
        <DirectoryHeading
          label="Clear answers before you go"
          title="Frequently Asked Questions About Airport Taxi Services"
          text="Practical answers to help you plan pickup, luggage and your onward journey."
        />
        <div className="mx-auto mt-10 max-w-4xl space-y-3">
          {DIRECTORY_FAQS.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-border bg-background transition-colors open:border-primary/40 open:bg-card"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-6 text-base leading-6 sm:px-7 font-display font-bold text-navy [&::-webkit-details-marker]:hidden">
                <span>{f.q}</span>
                <span
                  className="shrink-0 text-xl text-primary group-open:hidden"
                  aria-hidden="true"
                >
                  <Plus className="h-5 w-5" />
                </span>
                <span
                  className="hidden shrink-0 text-xl text-primary group-open:block"
                  aria-hidden="true"
                >
                  <Minus className="h-5 w-5" />
                </span>
              </summary>
              <p className="px-5 pb-6 leading-7 text-muted-foreground sm:px-7 sm:pr-16">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-5 text-center text-sm text-muted-foreground">
          Photograph sources and licences are preserved on the{" "}
          <Link
            to="/photo-credits/"
            className="font-semibold text-primary underline underline-offset-4"
          >
            Photo Credits page
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

export function DirectoryFinalCta() {
  return (
    <section
      className="relative isolate overflow-hidden bg-navy py-20 text-navy-foreground md:py-24"
      aria-label="Plan your airport journey"
    >
      <img
        src={pickupImage}
        alt="Illustrative premium black sedan outside an airport terminal"
        width={1200}
        height={800}
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-overlay/95 via-overlay/85 to-overlay/65" />
      <div className={`${shell} relative text-center`}>
        <DirectoryHeading
          dark
          label="From airport to destination"
          title="Your Airport Journey Starts Here"
          text="Explore your arrival airport, choose a suitable vehicle and plan your onward journey with Europe Airport Taxi."
        />
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button asChild className="rounded-full">
            {planner}
          </Button>
          <Button
            asChild
            variant="outline"
            className="rounded-full border-navy-foreground/30 bg-transparent text-navy-foreground hover:bg-navy-foreground/10 hover:text-navy-foreground"
          >
            <a href="#airport-list">
              Explore All Airports <ArrowRight aria-hidden="true" />
            </a>
          </Button>
        </div>
        <p className="mt-5 text-sm text-navy-foreground/80">
          Journey preview only — online confirmation and payments are not yet available.
        </p>
      </div>
      <p className="absolute right-4 bottom-3 rounded-full bg-overlay/80 px-3 py-1 text-xs text-navy-foreground">
        Illustrative image
      </p>
    </section>
  );
}

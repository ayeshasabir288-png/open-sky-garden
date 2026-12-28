import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  CalendarDays,
  CarFront,
  Check,
  Clock3,
  Gift,
  Globe2,
  Heart,
  Luggage,
  MapPin,
  Minus,
  Moon,
  Navigation,
  Plane,
  Plus,
  Route,
  Users,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { BookingForm } from "@/components/home/BookingForm";
import { SiteFooter } from "@/components/home/Closing";
import { FLEET_VEHICLES } from "@/components/home/FleetCarousel";
import { Eyebrow, Reveal } from "@/components/home/primitives";
import { PHOTOS, type Photo } from "@/components/home/photos";
import { SiteHeader } from "@/components/home/SiteHeader";
import { AIRPORTS } from "@/lib/airports";
import { DESTINATION_PHOTOS } from "@/lib/airports/destinations";
import { MAIN_SERVICES, OCCASION_SERVICES, SERVICE_FAQS, type ServiceRecord } from "@/lib/services";
import { SERVICES_HERO } from "@/lib/servicesPhotos";
import riverAerial from "@/assets/hero-slide-river-town-aerial.jpg";
import twilightTransfer from "@/assets/countries/twilight_luxury_airport_transfer.png";
import { ServicesJourney } from "./ServicesJourney";
import styles from "./ServicesPage.module.css";

const SERVICE_ICONS: Record<string, LucideIcon> = {
  "airport-transfers": Plane,
  "city-to-city-transfers": Route,
  "hourly-chauffeur": Clock3,
  "private-chauffeur": CarFront,
  "business-travel": Briefcase,
  "group-transportation": UsersRound,
  "long-distance-taxi": Navigation,
  "night-party-transportation": Moon,
  "wedding-chauffeur": Heart,
  "casino-transportation": Building2,
  "birthday-transportation": Gift,
};

function PhotoCredit({ photo }: { photo?: Photo | undefined }) {
  if (!photo) return null;
  return (
    <span className="sr-only" data-photo-credit>
      Photo: {photo.credit} · {photo.license} · Wikimedia Commons
    </span>
  );
}

function SectionHeading({
  eyebrow,
  title,
  intro,
  dark = false,
  left = false,
  compact = false,
  animated = true,
  id,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  dark?: boolean;
  left?: boolean;
  compact?: boolean;
  animated?: boolean;
  id: string;
}) {
  const HeadingContainer = animated ? Reveal : "div";
  return (
    <HeadingContainer
      className={left ? "max-w-2xl" : "mx-auto flex max-w-3xl flex-col items-center text-center"}
    >
      {eyebrow && <Eyebrow className={dark ? "text-primary-bright" : ""}>{eyebrow}</Eyebrow>}
      <h2
        id={id}
        className={`${compact ? "mt-3" : "mt-4"} text-3xl font-extrabold leading-[1.15] sm:text-4xl md:text-5xl ${dark ? "text-navy-foreground" : "text-navy"}`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`${compact ? "mt-3" : "mt-5"} leading-7 ${dark ? "text-navy-foreground/75" : "text-muted-foreground"}`}
        >
          {intro}
        </p>
      )}
    </HeadingContainer>
  );
}

function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="services-title"
      className="relative isolate flex min-h-[43rem] items-center overflow-hidden bg-navy text-navy-foreground sm:min-h-[46rem] lg:min-h-[42rem]"
    >
      <img
        src={SERVICES_HERO.large}
        srcSet={`${SERVICES_HERO.small} 960w, ${SERVICES_HERO.medium} 1600w, ${SERVICES_HERO.large} 2560w`}
        sizes="100vw"
        alt={SERVICES_HERO.alt}
        width={2560}
        height={1090}
        fetchPriority="high"
        decoding="async"
        className={`${styles["heroImage"]} absolute inset-0 -z-30 h-full w-full object-cover object-[66%_center] sm:object-center`}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-gradient-to-r from-navy/85 via-navy/60 to-navy/10"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/50 via-transparent to-navy/10"
      />
      <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-32 sm:px-6 sm:pb-28 lg:py-36">
        <div className="max-w-2xl">
          <p
            className={`${styles["heroEyebrow"]} text-xs font-semibold uppercase tracking-[0.2em] text-primary-bright`}
          >
            Exceptional service. Every journey.
          </p>
          <h1
            id="services-title"
            className={`${styles["heroTitle"]} mt-5 text-4xl font-extrabold leading-[1.06] sm:text-5xl lg:text-6xl`}
          >
            Private Taxi & Chauffeur Services Across Europe
          </h1>
          <p
            className={`${styles["heroDescription"]} mt-6 max-w-xl text-base leading-7 text-navy-foreground/85 sm:text-lg sm:leading-8`}
          >
            Discover comfortable private transportation for airport journeys, business travel,
            city-to-city trips, weddings and special occasions across Europe.
          </p>
          <div className={`${styles["heroActions"]} mt-8 flex flex-col gap-3 min-[420px]:flex-row`}>
            <a
              href="#book"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-teal px-7 py-3 font-semibold text-primary-foreground shadow-float transition-transform hover:-translate-y-0.5"
            >
              Plan Your Journey <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <a
              href="#services"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-navy-foreground/35 bg-navy/20 px-7 py-3 font-semibold text-navy-foreground backdrop-blur-sm transition-colors hover:bg-navy-foreground/10"
            >
              Explore Our Services
            </a>
          </div>
        </div>
      </div>
      <p className="absolute bottom-4 right-4 rounded-full bg-navy/60 px-3 py-1 text-[11px] text-navy-foreground/80 sm:right-6">
        Illustrative image
      </p>
    </section>
  );
}

function ServiceCard({
  service,
  occasion = false,
  featured = false,
}: {
  service: ServiceRecord;
  occasion?: boolean;
  featured?: boolean;
}) {
  const displayName =
    service.id === "birthday-transportation"
      ? "Birthday Taxi Service"
      : service.id === "casino-transportation"
        ? "Casino Taxi Service"
        : service.id === "night-party-transportation"
          ? "Night Party Taxi Service"
          : service.id === "wedding-chauffeur"
            ? "Wedding Taxi Service"
            : service.name;
  const Icon = SERVICE_ICONS[service.id] ?? CarFront;
  return (
    <article
      id={service.id}
      className={`group flex h-full scroll-mt-28 flex-col ${featured ? "md:flex-row" : ""} overflow-hidden rounded-3xl border transition-[transform,box-shadow,border-color] duration-300 motion-safe:hover:-translate-y-1 ${occasion ? "border-navy-foreground/15 bg-navy-foreground/[0.06] text-navy-foreground hover:border-primary-bright/50" : "border-border bg-card shadow-soft hover:border-primary/35 hover:shadow-float"}`}
    >
      <figure
        className={`relative aspect-[16/10] shrink-0 overflow-hidden bg-pale ${featured ? "md:aspect-auto md:w-1/2 md:min-h-80" : ""}`}
      >
        <img
          src={service.image.src}
          alt={service.image.alt}
          width={1200}
          height={750}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.04]"
        />
        <div
          aria-hidden
          className={`absolute inset-0 ${occasion ? "bg-gradient-to-t from-navy/45 to-transparent" : "bg-gradient-to-t from-overlay/25 to-transparent"}`}
        />
        <span
          className={`absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-2xl shadow-soft ${occasion ? "bg-navy/80 text-primary-bright ring-1 ring-navy-foreground/20" : "bg-card/95 text-primary"}`}
        >
          <Icon className="h-5 w-5" aria-hidden />
        </span>
        {service.illustrative && (
          <figcaption
            className={`absolute bottom-3 left-4 rounded-full px-2.5 py-1 text-[10px] ${occasion ? "bg-navy/75 text-navy-foreground/85" : "bg-navy/65 text-navy-foreground"}`}
          >
            Illustrative image
          </figcaption>
        )}
        <PhotoCredit photo={service.photo} />
      </figure>
      <div
        className={`flex flex-1 flex-col p-6 ${featured ? "md:justify-center md:p-9 lg:p-12" : ""}`}
      >
        <h3
          className={`${featured ? "text-2xl lg:text-3xl" : "text-xl"} font-extrabold leading-snug ${occasion ? "text-navy-foreground" : "text-navy"}`}
        >
          {displayName}
        </h3>
        <p
          className={`mt-3 flex-1 text-[15px] leading-6 ${occasion ? "text-navy-foreground/70" : "text-muted-foreground"}`}
        >
          {service.description}
        </p>
        {service.id === "airport-transfers" ||
        service.id === "city-to-city-transfers" ||
        service.id === "hourly-chauffeur" ||
        service.id === "private-chauffeur" ||
        service.id === "business-travel" ||
        service.id === "group-transportation" ||
        service.id === "birthday-transportation" ||
        service.id === "casino-transportation" ||
        service.id === "night-party-transportation" ||
        service.id === "wedding-chauffeur" ? (
          <Link
            to={
              service.id === "airport-transfers"
                ? "/airports/"
                : service.id === "hourly-chauffeur"
                  ? "/services/hourly-chauffeur/"
                  : service.id === "private-chauffeur"
                    ? "/services/private-chauffeur/"
                    : service.id === "business-travel"
                      ? "/services/business-executive-transfers/"
                      : service.id === "birthday-transportation"
                        ? "/services/birthday-taxi-service/"
                        : service.id === "casino-transportation"
                          ? "/services/casino-taxi-service/"
                          : service.id === "night-party-transportation"
                            ? "/services/night-party-taxi-service/"
                            : service.id === "wedding-chauffeur"
                              ? "/services/wedding-taxi-service/"
                              : service.id === "group-transportation"
                                ? "/services/family-group-transfers/"
                                : "/services/city-to-city-transfers/"
            }
            aria-label={`Explore ${displayName}`}
            className={`mt-6 inline-flex min-h-11 items-center justify-between gap-3 border-t pt-4 font-semibold ${occasion ? "border-navy-foreground/15 text-primary-bright" : "border-border text-primary"}`}
          >
            Explore Service <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
          </Link>
        ) : (
          <a
            href="#book"
            aria-label={`Explore ${displayName}: go to the journey planner`}
            className={`mt-6 inline-flex min-h-11 items-center justify-between gap-3 border-t pt-4 font-semibold ${occasion ? "border-navy-foreground/15 text-primary-bright" : "border-border text-primary"}`}
          >
            Explore Service{" "}
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-1"
              aria-hidden
            />
          </a>
        )}
      </div>
    </article>
  );
}

function ServicesCollections() {
  return (
    <>
      <section
        id="services"
        aria-labelledby="services-intro-title"
        className="bg-background pb-8 pt-12 md:pb-10 md:pt-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            compact
            animated={false}
            id="services-intro-title"
            eyebrow="Travel your way"
            title="Professional Transportation for Every Occasion"
            intro="Explore private transportation for airport arrivals, business schedules, city journeys, family travel and personal celebrations. Choose according to your destination, occasion, passenger and luggage requirements and preferred vehicle category; exact availability is confirmed for each journey."
          />
        </div>
      </section>
      <section aria-labelledby="private-services-title" className="bg-background pb-12 md:pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            compact
            animated={false}
            id="private-services-title"
            title="Airport & Private Transportation Services"
            intro="From a single airport pickup to a personalised multi-stop itinerary, compare the service options for your travel plans."
          />
          <ul className="mt-8 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MAIN_SERVICES.map((service, index) => (
              <li
                key={service.id}
                className={
                  index === MAIN_SERVICES.length - 1 ? "sm:col-span-2 lg:col-span-3" : undefined
                }
              >
                <ServiceCard service={service} featured={index === MAIN_SERVICES.length - 1} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section
        aria-labelledby="occasion-services-title"
        className="bg-navy py-16 text-navy-foreground md:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            dark
            id="occasion-services-title"
            eyebrow="Make every occasion special"
            title="Events & Special Occasion Transportation"
            intro="Plan private travel around your event, with vehicle categories for individuals, couples, families and groups. Transportation remains subject to journey and vehicle confirmation."
          />
          <ul className="mt-10 grid items-stretch gap-6 md:grid-cols-2">
            {OCCASION_SERVICES.map((service) => (
              <li key={service.id}>
                <ServiceCard service={service} occasion />
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-6 text-navy-foreground/60">
            Casino transportation refers only to private travel to and from venues; no gambling
            activities or promotions are offered.
          </p>
        </div>
      </section>
    </>
  );
}

function EuropeEditorial() {
  const paris = PHOTOS["dest-france"];
  const items = [
    [
      Plane,
      "Airport-to-hotel journeys",
      "Plan a direct road journey between the terminal and your accommodation.",
    ],
    [
      Route,
      "Regional and cross-border travel",
      "Consider private transportation for city-to-city and extended itineraries, subject to route confirmation.",
    ],
    [
      Briefcase,
      "Business destinations",
      "Coordinate pickups around meetings, conferences and appointments.",
    ],
    [
      UsersRound,
      "Family holidays",
      "Compare passenger and luggage capacity before choosing an MPV or minibus.",
    ],
    [
      Heart,
      "Special occasions",
      "Arrange travel around the timing and addresses of your celebration.",
    ],
    [
      Navigation,
      "Door-to-door planning",
      "Provide exact addresses and discuss access, stops and any mobility requirements.",
    ],
  ] as const;
  return (
    <section aria-labelledby="europe-editorial-title" className="bg-card py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <Reveal className="relative pb-12 pr-5 sm:pr-12">
          <figure className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-float">
            <img
              src={paris.src}
              alt={paris.alt}
              width={1200}
              height={900}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <PhotoCredit photo={paris} />
          </figure>
          <figure className="absolute bottom-0 right-0 w-[48%] overflow-hidden rounded-3xl border-4 border-card bg-navy shadow-float">
            <img
              src={riverAerial}
              alt="Illustrative aerial view of a European river, bridge and road through a hillside town"
              width={1920}
              height={1088}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] h-full w-full object-cover"
            />
            <figcaption className="absolute bottom-2 left-2 rounded-full bg-navy/70 px-2 py-1 text-[9px] text-navy-foreground">
              Illustrative image
            </figcaption>
          </figure>
        </Reveal>
        <div>
          <SectionHeading
            left
            id="europe-editorial-title"
            eyebrow="Private transportation across Europe"
            title="Discover Europe with Private Door-to-Door Transportation"
            intro="Private transportation can be shaped around the addresses, timing, passengers and luggage that matter to your journey. It is one option alongside taxis, rail and coaches; the right choice depends on your route, budget and travel needs."
          />
          <ul className="mt-8 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {items.map(([Icon, title, text]) => (
              <li key={title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                <Icon className="mt-1 h-5 w-5 text-primary" aria-hidden />
                <div>
                  <h3 className="font-display text-base font-bold text-navy">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function TravelStyles() {
  const financial = DESTINATION_PHOTOS["FRA"]?.["Frankfurt Financial District"];
  const leisure = PHOTOS["dest-italy"];
  return (
    <section aria-labelledby="travel-styles-title" className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="travel-styles-title"
          title="Transportation Designed Around Your Journey"
          intro="Different itineraries call for different planning. Consider the schedule, group, luggage and setting rather than treating every journey as the same transfer."
        />
        <div className="mt-10 grid gap-7 lg:grid-cols-2">
          <article className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-soft">
            {financial && (
              <figure className="aspect-[16/9] overflow-hidden">
                <img
                  src={financial.src}
                  alt={financial.alt}
                  width={1200}
                  height={675}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <PhotoCredit photo={financial} />
              </figure>
            )}
            <div className="p-7 sm:p-9">
              <Briefcase className="h-7 w-7 text-primary" aria-hidden />
              <h3 className="mt-5 text-2xl font-extrabold text-navy">
                Business & Corporate Travel
              </h3>
              <p className="mt-4 leading-7 text-muted-foreground">
                Coordinate executive transportation around the real shape of a working day: an early
                arrival, a conference venue, several appointments or a return to the airport.
                Passenger numbers, waiting requirements and exact addresses help determine a
                suitable plan.
              </p>
              <p className="mt-4 leading-7 text-muted-foreground">
                Corporate accounts, negotiated rates and automatic invoicing are not currently
                connected; any such arrangement would need separate confirmation.
              </p>
            </div>
          </article>
          <article className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-soft lg:mt-16">
            <figure className="aspect-[16/9] overflow-hidden">
              <img
                src={leisure.src}
                alt={leisure.alt}
                width={1200}
                height={675}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <PhotoCredit photo={leisure} />
            </figure>
            <div className="p-7 sm:p-9">
              <Heart className="h-7 w-7 text-primary" aria-hidden />
              <h3 className="mt-5 text-2xl font-extrabold text-navy">Leisure & Personal Travel</h3>
              <p className="mt-4 leading-7 text-muted-foreground">
                Build personal travel around the places and people involved, from a family arrival
                with luggage to sightseeing between districts or an evening celebration. A private
                itinerary can include the addresses and timing you need without assuming every stop
                or vehicle is automatically available.
              </p>
              <p className="mt-4 leading-7 text-muted-foreground">
                For weddings, birthdays and group outings, confirm the schedule, return journey,
                access at the venue and a vehicle suited to everyone travelling.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function ServicesFleet() {
  return (
    <section
      id="fleet"
      aria-labelledby="services-fleet-title"
      className="bg-navy py-16 text-navy-foreground md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          dark
          id="services-fleet-title"
          eyebrow="Travel in comfort"
          title="Choose the Right Vehicle for Your Journey"
          intro="Compare approved vehicle categories by passengers, luggage and the character of your journey. Models shown are examples, not a guaranteed vehicle for a particular booking."
        />
        <ul className="mt-10 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FLEET_VEHICLES.map((vehicle, index) => (
            <li
              key={vehicle.name}
              className={
                index === FLEET_VEHICLES.length - 1 ? "sm:col-span-2 lg:col-span-1" : undefined
              }
            >
              <article className="fleet-card flex h-full flex-col overflow-hidden rounded-3xl bg-navy-foreground/[0.06] ring-1 ring-navy-foreground/15 transition-[transform,box-shadow] motion-safe:hover:-translate-y-1 hover:ring-primary-bright/50">
                <div className="fleet-stage relative aspect-[960/560] overflow-hidden">
                  <img
                    src={vehicle.img}
                    alt={vehicle.alt}
                    width={960}
                    height={640}
                    loading="lazy"
                    decoding="async"
                    className="fleet-img absolute inset-x-0 bottom-[-2.7%] h-auto w-full origin-bottom transition-transform motion-safe:hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-bold">{vehicle.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-primary-bright">{vehicle.model}</p>
                  <p className="mt-3 flex-1 text-sm leading-6 text-navy-foreground/70">
                    {vehicle.text}
                  </p>
                  <ul className="mt-5 grid gap-2 border-t border-navy-foreground/15 pt-4 text-sm text-navy-foreground/85">
                    <li className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-primary-bright" aria-hidden />
                      {vehicle.passengers}
                    </li>
                    <li className="flex items-center gap-2">
                      <Luggage className="h-4 w-4 text-primary-bright" aria-hidden />
                      {vehicle.luggage}
                    </li>
                  </ul>
                  <a
                    href="#book"
                    aria-label={`Plan a journey with the ${vehicle.name} category`}
                    className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-bright hover:text-navy"
                  >
                    Plan This Vehicle
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-5 border-t border-navy-foreground/15 pt-7 text-sm leading-6 text-navy-foreground/70 md:grid-cols-3">
          <p>
            <strong className="block font-display text-base text-navy-foreground">
              Everyday and executive journeys
            </strong>
            Sedans may suit up to three passengers with two suitcases; consider executive or luxury
            categories according to preference.
          </p>
          <p>
            <strong className="block font-display text-base text-navy-foreground">
              Families and small groups
            </strong>
            The MPV category provides the listed capacity for up to seven passengers and six
            suitcases.
          </p>
          <p>
            <strong className="block font-display text-base text-navy-foreground">
              Larger parties
            </strong>
            Minibus passenger and luggage capacity depends on the selected configuration; discuss
            both before confirming.
          </p>
        </div>
        <p className="mt-6 text-xs leading-5 text-navy-foreground/55">
          Vehicle images are illustrative examples. Exact models, configuration and availability
          require confirmation for each journey.
        </p>
      </div>
    </section>
  );
}

const BENEFITS = [
  [
    Navigation,
    "Private door-to-door transportation",
    "Plan around your own pickup and destination addresses rather than a fixed route.",
  ],
  [
    CarFront,
    "Premium vehicle options",
    "Compare sedan, MPV and minibus categories for different travel requirements.",
  ],
  [
    CalendarDays,
    "Flexible journey planning",
    "Prepare outbound and return details around your intended schedule.",
  ],
  [
    Briefcase,
    "Business and leisure transportation",
    "Choose service options for working itineraries, holidays and personal journeys.",
  ],
  [
    UsersRound,
    "Family and group travel",
    "Consider passenger and luggage capacity together when comparing vehicles.",
  ],
  [
    Heart,
    "Special-occasion transportation",
    "Plan travel for weddings, celebrations and evening events.",
  ],
  [
    MapPin,
    "Personalised travel arrangements",
    "Share the addresses, stops and requirements that shape your itinerary.",
  ],
  [
    Globe2,
    "European destination coverage",
    "Explore airport and country guides; availability is confirmed for each specific journey.",
  ],
] as const;

function Benefits() {
  return (
    <section aria-labelledby="services-benefits-title" className="bg-card py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          compact
          animated={false}
          id="services-benefits-title"
          title="Why Choose Europe Airport Taxi?"
          intro="A service range designed to help you compare private transportation by journey, occasion and vehicle needs, without assuming availability before confirmation."
        />
        <ul className="mt-8 grid gap-x-7 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map(([Icon, title, text]) => (
            <li key={title} className="border-t-2 border-primary/25 pt-5">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-pale text-primary">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-4 text-lg font-bold leading-snug text-navy">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Coverage() {
  return (
    <section aria-labelledby="coverage-title" className="bg-pale py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          compact
          animated={false}
          id="coverage-title"
          eyebrow="Plan with local information"
          title="Explore Our European Transportation Network"
          intro="Use the existing airport and country directories to review arrival guidance and compare private transportation with official taxi, rail and bus information. Listing a guide does not guarantee transfer availability at every location."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Link
            to="/airports/"
            className="group flex flex-col rounded-3xl border border-border bg-card p-7 shadow-soft transition-transform motion-safe:hover:-translate-y-1 sm:p-8"
          >
            <Plane className="h-7 w-7 text-primary" aria-hidden />
            <h3 className="mt-5 text-2xl font-extrabold text-navy">
              Airport arrival and transfer guides
            </h3>
            <p className="mb-6 mt-3 flex-1 leading-7 text-muted-foreground">
              Explore terminal information and onward transport options for the airports currently
              covered.
            </p>
            <span className="mt-auto inline-flex items-center gap-2 font-semibold text-primary">
              Explore European airports{" "}
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </span>
          </Link>
          <Link
            to="/countries/"
            className="group flex flex-col rounded-3xl border border-border bg-card p-7 shadow-soft transition-transform motion-safe:hover:-translate-y-1 sm:p-8"
          >
            <Globe2 className="h-7 w-7 text-primary" aria-hidden />
            <h3 className="mt-5 text-2xl font-extrabold text-navy">
              Airport guides organised by country
            </h3>
            <p className="mb-6 mt-3 flex-1 leading-7 text-muted-foreground">
              Start with a country to find its available airport guide and official transport
              sources.
            </p>
            <span className="mt-auto inline-flex items-center gap-2 font-semibold text-primary">
              Explore country guides{" "}
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </span>
          </Link>
        </div>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {AIRPORTS.map((airport) => (
            <li key={airport.code}>
              <Link
                to="/airports/$slug/"
                params={{ slug: airport.slug }}
                className="flex min-h-14 items-center justify-between gap-3 rounded-2xl border border-border bg-card px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-primary/40 hover:text-primary"
              >
                <span>
                  {airport.shortName}{" "}
                  <span className="text-muted-foreground">({airport.code})</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-primary" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center text-sm leading-6 text-muted-foreground">
          You can also{" "}
          <a href="/#about" className="font-semibold text-primary underline underline-offset-4">
            learn about the service
          </a>{" "}
          or{" "}
          <a href="#book" className="font-semibold text-primary underline underline-offset-4">
            prepare a journey preview
          </a>
          .
        </p>
      </div>
    </section>
  );
}

function ServicesFaq() {
  return (
    <section id="faq" aria-labelledby="services-faq-title" className="bg-card py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          id="services-faq-title"
          eyebrow="Your questions, answered"
          title="Frequently Asked Questions About Our Transportation Services"
          intro="Clear answers about the service range, vehicle categories and what the current journey planner can and cannot do."
        />
        <div className={`${styles["faq"]} mt-10 space-y-4`}>
          {SERVICE_FAQS.map((faq, index) => (
            <details
              key={faq.q}
              name="services-faq"
              open={index === 0}
              className="group rounded-2xl border border-border bg-background open:bg-pale/60"
            >
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 font-display text-base font-bold text-navy marker:hidden sm:px-6 sm:text-lg">
                <span className="min-w-0">{faq.q}</span>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-pale text-primary ring-1 ring-primary/15">
                  <Plus className={`${styles["closedIcon"]} h-4 w-4`} aria-hidden />
                  <Minus className={`${styles["openIcon"]} h-4 w-4`} aria-hidden />
                </span>
              </summary>
              <div className="px-5 pb-6 pr-16 leading-7 text-muted-foreground sm:px-6 sm:pr-20">
                <p>{faq.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function ClosingCta() {
  return (
    <section
      aria-labelledby="services-cta-title"
      className="bg-background px-3 py-12 sm:px-6 md:py-16"
    >
      <Reveal>
        <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2rem] px-6 py-20 text-center text-navy-foreground sm:px-12 md:py-24">
          <img
            src={twilightTransfer}
            alt="Illustrative premium chauffeur vehicle beside a European city skyline at twilight"
            width={1600}
            height={900}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 -z-30 h-full w-full object-cover object-[62%_center]"
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-20 bg-gradient-to-r from-navy/95 via-navy/75 to-navy/45"
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/65 to-transparent"
          />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-bright">
            Your destination. Your experience.
          </p>
          <h2
            id="services-cta-title"
            className="mx-auto mt-4 max-w-2xl text-4xl font-extrabold sm:text-5xl"
          >
            Your Journey, Your Way
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-navy-foreground/80">
            From airport arrivals and business appointments to weddings and special celebrations,
            discover private transportation designed around your travel requirements.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 min-[420px]:flex-row">
            <a
              href="#book"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-teal px-7 py-3 font-semibold text-primary-foreground shadow-float"
            >
              Plan Your Journey <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-navy-foreground/35 px-7 py-3 font-semibold text-navy-foreground hover:bg-navy-foreground/10"
            >
              Contact Us
            </a>
          </div>
          <p className="absolute bottom-4 right-4 rounded-full bg-navy/60 px-3 py-1 text-[10px] text-navy-foreground/75">
            Illustrative image
          </p>
        </div>
      </Reveal>
    </section>
  );
}

export function ServicesPage() {
  return (
    <>
      <SiteHeader homepage={false} />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <section aria-label="Journey planner" className="relative z-10 -mt-10 bg-background pb-4">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <BookingForm />
            <p className="mt-3 text-center text-xs leading-5 text-muted-foreground">
              Journey preview only. This form does not send an enquiry, confirm availability,
              reserve a vehicle or take payment.
            </p>
          </div>
        </section>
        <ServicesCollections />
        <EuropeEditorial />
        <TravelStyles />
        <ServicesFleet />
        <Benefits />
        <ServicesJourney />
        <Coverage />
        <ServicesFaq />
        <ClosingCta />
      </main>
      <SiteFooter homepage={false} />
    </>
  );
}

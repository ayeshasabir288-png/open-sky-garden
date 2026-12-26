import { Link } from "@tanstack/react-router";
import { useState, type KeyboardEvent } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  CarFront,
  Check,
  Heart,
  Luggage,
  MapPin,
  Minus,
  Plus,
  Route,
  Users,
} from "lucide-react";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/Closing";
import { BookingForm } from "@/components/home/BookingForm";
import { Eyebrow } from "@/components/home/primitives";
import { GENERATED_SERVICE_IMAGES } from "@/lib/servicesPhotos";
import { FLEET_SHOWCASES, FLEET_FAQS, FLEET_CAPACITY_NOTE, FLEET_CLOSING } from "@/lib/fleetPage";
import styles from "./FleetPage.module.css";

const wrap = "mx-auto max-w-6xl px-4 sm:px-6";
const button =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-teal px-7 py-3 font-semibold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const outline =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-current px-7 py-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
function Heading({
  id,
  eyebrow,
  title,
  intro,
  dark = false,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  dark?: boolean;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <Eyebrow className={dark ? "text-primary-bright" : ""}>{eyebrow}</Eyebrow>
      <h2 id={id} className="mt-4 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p
        className={`mt-5 text-base leading-7 ${dark ? "text-navy-foreground/80" : "text-muted-foreground"}`}
      >
        {intro}
      </p>
    </div>
  );
}
function Plan({ label = "Choose This Vehicle" }: { label?: string }) {
  return (
    <a href="#book" className={button}>
      {label}
      <ArrowRight className="h-4 w-4" aria-hidden />
    </a>
  );
}
function Capacities({ vehicle }: { vehicle: (typeof FLEET_SHOWCASES)[number] }) {
  return (
    <dl className="mt-6 grid gap-4 sm:grid-cols-2">
      <div>
        <dt className="flex items-center gap-2 text-sm">
          <Users className="h-4 w-4 text-primary-bright" aria-hidden />
          Passengers
        </dt>
        <dd className="mt-1 font-semibold">{vehicle.passengers}</dd>
      </div>
      <div>
        <dt className="flex items-center gap-2 text-sm">
          <Luggage className="h-4 w-4 text-primary-bright" aria-hidden />
          Luggage
        </dt>
        <dd className="mt-1 font-semibold">{vehicle.luggage}</dd>
      </div>
    </dl>
  );
}
function Hero() {
  return (
    <section
      aria-labelledby="fleet-hero-title"
      className={`relative overflow-hidden bg-navy pb-12 pt-32 text-navy-foreground sm:pt-36 ${styles["showroom"]}`}
    >
      <div className={wrap}>
        <div className="grid items-center gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <div className="relative z-10">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-primary-bright">
              EXCEPTIONAL VEHICLES. EXCEPTIONAL JOURNEYS.
            </p>
            <h1
              id="fleet-hero-title"
              className="mt-5 max-w-xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl"
            >
              Our Premium Taxi &amp; Chauffeur Fleet
            </h1>
            <p className="mt-6 max-w-xl leading-7 text-navy-foreground/85">
              Discover our range of premium sedans, luxury vehicles, spacious MPVs and minibuses for
              private airport journeys, business travel and special occasions across Europe.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#showroom" className={button}>
                Explore Our Fleet
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
              <a href="#book" className={outline}>
                Plan Your Journey
              </a>
            </div>
          </div>
          <div className="min-w-0 overflow-hidden rounded-3xl border border-navy-foreground/15 px-6 pb-4 pt-10 sm:px-12 lg:pt-20">
            <p className="mb-5 text-center text-xs font-semibold uppercase tracking-[.2em] text-primary-bright">
              Five categories. Your choice.
            </p>
            <div className={styles["lineup"]}>
              {FLEET_SHOWCASES.map((vehicle, index) => (
                <img
                  key={vehicle.id}
                  src={vehicle.img}
                  alt={vehicle.alt}
                  width={960}
                  height={640}
                  fetchPriority={index === 2 ? "high" : "auto"}
                />
              ))}
            </div>
            <div className="border-t border-navy-foreground/15 pt-4 text-center text-xs leading-5 text-navy-foreground/75">
              Illustrative vehicle lineup — example models, not photographs of the actual fleet.
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 border-t border-navy-foreground/15 pt-6 text-sm text-navy-foreground/80">
          {FLEET_SHOWCASES.map((v) => (
            <a key={v.id} href={`#${v.id}`} className="hover:text-primary-bright">
              {v.category}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
function Selector() {
  const [index, setIndex] = useState(0);
  const vehicle = FLEET_SHOWCASES[index] ?? FLEET_SHOWCASES[0]!;
  const onKey = (event: KeyboardEvent<HTMLButtonElement>, current: number) => {
    const next =
      event.key === "ArrowRight"
        ? (current + 1) % 5
        : event.key === "ArrowLeft"
          ? (current + 4) % 5
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? 4
              : null;
    if (next === null) return;
    event.preventDefault();
    setIndex(next);
    document.getElementById(`fleet-choice-${next}`)?.focus();
  };
  return (
    <section
      id="showroom"
      aria-labelledby="fleet-selector-title"
      className="bg-background py-16 md:py-20"
    >
      <div className={wrap}>
        <Heading
          id="fleet-selector-title"
          eyebrow="Your private showroom"
          title="Find the Perfect Vehicle for Your Journey"
          intro="Compare passenger space, luggage guidance and journey types. Every category is also detailed below, so you can explore without using the selector."
        />
        <div
          role="group"
          aria-label="Vehicle categories"
          className="mt-9 flex flex-wrap justify-center gap-2"
        >
          {FLEET_SHOWCASES.map((v, i) => (
            <button
              type="button"
              key={v.id}
              id={`fleet-choice-${i}`}
              aria-pressed={i === index}
              aria-controls="fleet-selected"
              onClick={() => setIndex(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`min-h-12 rounded-full border px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${i === index ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-navy hover:border-primary"}`}
            >
              {v.category}
            </button>
          ))}
        </div>
        <div
          id="fleet-selected"
          data-testid="fleet-selected"
          className="mt-8 grid overflow-hidden rounded-[2rem] bg-navy text-navy-foreground md:grid-cols-[1.2fr_1fr]"
        >
          <div className={`${styles["showroom"]} grid min-w-0 place-items-center px-5 py-8`}>
            <img
              key={vehicle.id}
              src={vehicle.img}
              alt={vehicle.alt}
              width={960}
              height={640}
              loading="lazy"
              className={`${styles["feature"]} w-full object-contain`}
            />
          </div>
          <div className="px-6 py-9 sm:px-10" aria-live="polite" aria-atomic="true">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary-bright">
              {vehicle.category}
            </p>
            <h3 className="mt-3 text-3xl font-extrabold">{vehicle.model}</h3>
            <p className="mt-4 leading-7 text-navy-foreground/80">{vehicle.description}</p>
            <Capacities vehicle={vehicle} />
            <p className="mt-5 text-sm leading-6 text-navy-foreground/80">
              Suitable for: {vehicle.journeys.join(", ")}.
            </p>
            <div className="mt-7">
              <Plan />
            </div>
            <p className="mt-4 text-xs leading-5 text-navy-foreground/70">
              Illustrative example. Category choice is not carried into the planner.
            </p>
          </div>
        </div>
        <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-6 text-muted-foreground">
          {FLEET_CAPACITY_NOTE}
        </p>
      </div>
    </section>
  );
}
function Showcases() {
  return (
    <section aria-labelledby="fleet-showcases-title" className="bg-card py-16 md:py-20">
      <div className={wrap}>
        <Heading
          id="fleet-showcases-title"
          eyebrow="Space for every journey"
          title="Explore Our Premium Fleet"
          intro="Five categories, from individual journeys to travelling together. Choose a category for your needs, not a guaranteed make or model."
        />
        <div className="mt-12 space-y-8">
          {FLEET_SHOWCASES.map((v, i) => (
            <article
              id={v.id}
              key={v.id}
              aria-labelledby={`${v.id}-title`}
              className="grid overflow-hidden rounded-[2rem] bg-navy text-navy-foreground md:grid-cols-2"
            >
              <div
                className={`${styles["showroom"]} grid min-w-0 place-items-center p-5 sm:p-8 ${i % 2 ? "md:order-2" : ""}`}
              >
                <img
                  src={v.img}
                  alt={v.alt}
                  width={960}
                  height={640}
                  loading="lazy"
                  className="w-full object-contain"
                />
              </div>
              <div className="p-6 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary-bright">
                  Vehicle 0{i + 1}
                </p>
                <h3 id={`${v.id}-title`} className="mt-3 text-3xl font-extrabold">
                  {v.category}
                </h3>
                <p className="mt-2 text-lg text-navy-foreground/85">{v.model}</p>
                <p className="mt-5 leading-7 text-navy-foreground/80">{v.description}</p>
                <Capacities vehicle={v} />
                <ul className="mt-6 grid gap-2 text-sm text-navy-foreground/85">
                  {v.journeys.map((j) => (
                    <li key={j} className="flex gap-2">
                      <Check className="h-4 w-4 shrink-0 text-primary-bright" aria-hidden />
                      {j}
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  <Plan />
                </div>
                <p className="mt-4 text-xs text-navy-foreground/65">
                  Illustrative vehicle image; model and availability not guaranteed.
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
const comforts = [
  [
    CarFront,
    "Your space on the road",
    "Compare categories for the passenger space you need. Seating layouts and cabin finishes vary with the actual vehicle.",
  ],
  [
    Users,
    "Travel comfortably together",
    "Use the approved passenger guidelines to shortlist sedans, MPVs or minibuses, then confirm the seating configuration.",
  ],
  [
    Luggage,
    "Room for what matters",
    "Consider suitcase dimensions, extra bags and equipment alongside passenger numbers. Minibus luggage space is configuration dependent.",
  ],
] as const;
function Interiors() {
  return (
    <section aria-labelledby="fleet-interior-title" className="bg-background py-16 md:py-20">
      <div className={wrap}>
        <Heading
          id="fleet-interior-title"
          eyebrow="Inside your journey"
          title="Experience Comfort Throughout Your Journey"
          intro="A considered choice starts with passenger space and practical luggage needs. Cabin layouts vary by vehicle; the images on this page illustrate category examples, not a specific interior."
        />
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {comforts.map(([Icon, title, text]) => (
            <div key={title} className="border-t border-primary/25 pt-6">
              <Icon className="h-8 w-8 text-primary" aria-hidden />
              <h3 className="mt-4 text-xl font-bold">{title}</h3>
              <p className="mt-3 leading-7 text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-6 text-muted-foreground">
          Wi-Fi, refreshments, charging facilities and other equipment are not verified for every
          vehicle. Confirm any essential requirements with the provider before arranging travel.
        </p>
      </div>
    </section>
  );
}
function Comparison() {
  return (
    <section aria-labelledby="fleet-comparison-title" className="bg-card py-16 md:py-20">
      <div className={wrap}>
        <Heading
          id="fleet-comparison-title"
          eyebrow="At a glance"
          title="Compare Our Vehicle Categories"
          intro="Start with the people travelling, then consider luggage dimensions and the purpose of your journey."
        />
        <p className="mt-8 text-center text-sm text-muted-foreground sm:hidden">
          Swipe the comparison to see every column.
        </p>
        <div
          role="region"
          aria-label="Vehicle comparison, scroll horizontally on smaller screens"
          tabIndex={0}
          className="mt-4 overflow-x-auto rounded-2xl border border-border focus-visible:outline-2 focus-visible:outline-ring sm:mt-10"
        >
          <table className="w-full min-w-[640px] table-fixed text-left text-sm">
            <caption className="sr-only">
              Approved vehicle-category passenger and luggage guidelines
            </caption>
            <thead className="bg-navy text-navy-foreground">
              <tr>
                {["Vehicle", "Passengers", "Luggage", "Best suited for"].map((label) => (
                  <th key={label} scope="col" className="p-2 font-semibold sm:p-5">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FLEET_SHOWCASES.map((v, i) => (
                <tr key={v.id} className="border-t border-border even:bg-pale/40">
                  <th scope="row" className="break-words p-2 font-semibold sm:p-5">
                    {v.category}
                  </th>
                  <td className="p-2 align-top leading-6 sm:p-5">
                    <Users className="mb-1 h-4 w-4 text-primary" aria-hidden />
                    {v.passengers}
                  </td>
                  <td className="break-words p-2 align-top leading-6 sm:p-5">
                    <Luggage className="mb-1 h-4 w-4 text-primary" aria-hidden />
                    {v.luggage}
                  </td>
                  <td className="break-words p-2 align-top leading-6 sm:p-5">
                    {
                      [
                        "Individuals and couples",
                        "Business travel",
                        "Premium and special-occasion travel",
                        "Families and small groups",
                        "Larger groups",
                      ][i]
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-6 text-muted-foreground">
          {FLEET_CAPACITY_NOTE}
        </p>
      </div>
    </section>
  );
}
const occasions = [
  {
    title: "Airport transfers",
    text: "Sedans for individuals and couples; MPVs for families; minibuses for larger groups.",
    photo: GENERATED_SERVICE_IMAGES.private,
    to: "/airports/",
  },
  {
    title: "City-to-city transfers",
    text: "Consider passenger comfort and all luggage for your address-to-address itinerary.",
    photo: GENERATED_SERVICE_IMAGES.longDistance,
    to: "/services/city-to-city-transfers/",
  },
  {
    title: "Hourly chauffeur services",
    text: "Compare Executive Sedan and Luxury VIP for a private schedule of appointments.",
    photo: GENERATED_SERVICE_IMAGES.hourly,
    to: "/services/",
  },
  {
    title: "Business and executive travel",
    text: "Executive Sedan for smaller parties; MPV or minibus categories for delegations.",
    photo: GENERATED_SERVICE_IMAGES.business,
    to: "/services/",
  },
  {
    title: "Family and group transportation",
    text: "Compare MPV and minibus seating with your passenger numbers and luggage dimensions.",
    photo: GENERATED_SERVICE_IMAGES.birthday,
    to: "/services/",
  },
  {
    title: "Weddings and special occasions",
    text: "Luxury VIP for a premium private journey; group categories for guests travelling together.",
    photo: GENERATED_SERVICE_IMAGES.wedding,
    to: "/services/",
  },
] as const;
function Occasions() {
  return (
    <section aria-labelledby="fleet-occasions-title" className="bg-background py-16 md:py-20">
      <div className={wrap}>
        <Heading
          id="fleet-occasions-title"
          eyebrow="Chosen around your plans"
          title="The Right Vehicle for Every Occasion"
          intro="Use these recommendations as a starting point. Vehicle suitability and availability must be checked for your specific journey."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {occasions.map((o) => (
            <article
              key={o.title}
              className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card"
            >
              <div className="relative">
                <img
                  src={o.photo.src}
                  alt={o.photo.alt}
                  width={1200}
                  height={750}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <p className="absolute bottom-3 left-3 rounded-full bg-navy/85 px-3 py-1 text-xs text-navy-foreground">
                  Illustrative image
                </p>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold">{o.title}</h3>
                <p className="mb-6 mt-3 leading-7 text-muted-foreground">{o.text}</p>
                <Link
                  to={o.to}
                  className="mt-auto inline-flex min-h-11 items-center gap-2 font-semibold text-primary"
                >
                  Explore {o.title.toLowerCase()}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
const benefits = [
  [
    Heart,
    "Passenger comfort",
    "Select a category around your party and the experience you are looking for.",
  ],
  [
    Luggage,
    "Suitable luggage capacity",
    "Check every bag against the actual vehicle configuration before travel.",
  ],
  [
    CarFront,
    "Private transportation",
    "Plan an intended journey for your own party rather than a shared scheduled service.",
  ],
  [
    Check,
    "Vehicle category selection",
    "Compare five clear categories without relying on a guaranteed model.",
  ],
  [
    BriefcaseBusiness,
    "Business and leisure travel",
    "Match your category to meetings, holidays or special occasions.",
  ],
  [
    Users,
    "Group travel requirements",
    "Consider seating, luggage and equipment together when travelling as a group.",
  ],
] as const;
function Benefits() {
  return (
    <section
      aria-labelledby="fleet-benefits-title"
      className="bg-navy py-16 text-navy-foreground md:py-20"
    >
      <div className={wrap}>
        <Heading
          dark
          id="fleet-benefits-title"
          eyebrow="A considered vehicle choice"
          title="Designed Around Your Travel Requirements"
          intro="Practical guidance for matching a vehicle category to your plans, without unverified promises about facilities or availability."
        />
        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(([Icon, title, text]) => (
            <div key={title}>
              <Icon className="h-7 w-7 text-primary-bright" aria-hidden />
              <h3 className="mt-4 text-xl font-bold">{title}</h3>
              <p className="mt-3 leading-7 text-navy-foreground/80">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function Planner() {
  return (
    <section aria-labelledby="fleet-planner-title" className="bg-background py-16 md:py-20">
      <div className={wrap}>
        <Heading
          id="fleet-planner-title"
          eyebrow="From choice to journey"
          title="Choose Your Vehicle and Plan Your Journey"
          intro="Prepare your pickup, destination, date and passenger numbers. The planner creates a demo summary only; it does not send an enquiry, check availability, reserve a vehicle or take payment."
        />
        <div className="mt-10">
          <BookingForm />
        </div>
        <p className="mt-5 text-center text-sm leading-6 text-muted-foreground">
          Keep your preferred category in mind: the current planner has no vehicle-selection field.
        </p>
      </div>
    </section>
  );
}
function Faq() {
  return (
    <section aria-labelledby="fleet-faq-title" className="bg-card py-16 md:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Heading
          id="fleet-faq-title"
          eyebrow="Your questions, answered"
          title="Frequently Asked Questions About Our Fleet"
          intro="Clear answers about categories, capacities and choosing a vehicle for your intended journey."
        />
        <div className={`${styles["faq"]} mt-10 space-y-3`}>
          {FLEET_FAQS.map((f, index) => (
            <details
              key={f.q}
              name="fleet-faq"
              open={index === 0}
              className="rounded-2xl border border-border bg-background open:bg-pale/50"
            >
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 p-5 font-display font-bold focus-visible:outline-2 focus-visible:outline-ring sm:text-lg">
                <span>{f.q}</span>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-pale text-primary">
                  <Plus className={`${styles["plus"]} h-4 w-4`} aria-hidden />
                  <Minus className={`${styles["minus"]} h-4 w-4`} aria-hidden />
                </span>
              </summary>
              <p className="px-5 pb-6 leading-7 text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
function Closing() {
  return (
    <section
      aria-labelledby="fleet-closing-title"
      className="relative isolate overflow-hidden bg-navy px-4 py-20 text-center text-navy-foreground sm:py-28"
    >
      <img
        src={FLEET_CLOSING.src}
        alt={FLEET_CLOSING.alt}
        width={1200}
        height={750}
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/90 via-navy/85 to-navy/65"
        aria-hidden
      />
      <div className={wrap}>
        <p className="text-xs font-semibold uppercase tracking-[.2em] text-primary-bright">
          YOUR JOURNEY. YOUR VEHICLE.
        </p>
        <h2
          id="fleet-closing-title"
          className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold sm:text-5xl"
        >
          Travel in a Vehicle That Suits Your Journey
        </h2>
        <p className="mx-auto mt-5 max-w-2xl leading-7 text-navy-foreground/85">
          Choose from our premium vehicle categories and plan private transportation around your
          destination, passenger numbers and travel requirements.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Plan label="Plan Your Journey" />
          <a href="#contact" className={outline}>
            Contact Us
          </a>
        </div>
        <p className="mt-7 text-xs text-navy-foreground/75">
          Illustrative image — not a photograph of actual fleet operations.
        </p>
        <Link
          to="/photo-credits/"
          className="mt-3 inline-flex min-h-11 items-center text-sm underline"
        >
          Photo credits and illustration details
        </Link>
      </div>
    </section>
  );
}
export function FleetPage() {
  return (
    <>
      <SiteHeader homepage={false} />
      <main id="main-content" className="text-navy">
        <Hero />
        <Selector />
        <Showcases />
        <Interiors />
        <Comparison />
        <Occasions />
        <Benefits />
        <Planner />
        <Faq />
        <Closing />
      </main>
      <SiteFooter homepage={false} />
    </>
  );
}

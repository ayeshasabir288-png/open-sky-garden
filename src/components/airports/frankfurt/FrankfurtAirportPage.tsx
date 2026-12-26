import { useEffect, useRef, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CarFront,
  Check,
  ChevronDown,
  Globe2,
  Route,
  Info,
  Luggage,
  MapPin,
  Plane,
  Users,
} from "lucide-react";
import chauffeur from "@/assets/arrival/arrival-meet-and-greet.webp";
import pickup from "@/assets/arrival/arrival-standard-pickup.webp";
import departure from "@/assets/hero-slide-sedan-airport.jpg";
import { FrankfurtHero } from "./FrankfurtHero";
import styles from "./FrankfurtPage.module.css";
import { BookingForm } from "@/components/home/BookingForm";
import { FLEET_VEHICLES } from "@/components/home/FleetCarousel";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/Closing";
import type { Photo } from "@/components/home/photos";
import { OfficialLink, PhotoCredit } from "@/components/airports/AirportParts";
import { galleryFor } from "@/components/airports/GuideBlocks";
import { Button } from "@/components/ui/button";
import { AIRPORTS, type Airport } from "@/lib/airports";
import { DESTINATION_PHOTOS } from "@/lib/airports/destinations";
import { FRANKFURT_DESTINATIONS, frankfurtFaqs } from "@/lib/airports/frankfurtLanding";
import { previewNotice, type Transport } from "@/lib/airports/types";
import { cn } from "@/lib/utils";

const shell = "mx-auto max-w-6xl px-4 sm:px-6";
const section = "py-14 md:py-20";
function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  center = true,
}: {
  eyebrow: string;
  title: string;
  description?: ReactNode | undefined;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div className={cn("max-w-3xl", center && "mx-auto text-center")}>
      <p
        className={cn(
          "flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em]",
          light ? "text-primary-bright" : "text-primary",
          center && "justify-center",
        )}
      >
        <span aria-hidden className="h-px w-7 bg-current" />
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-4 font-display text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl md:text-5xl",
          light ? "text-navy-foreground" : "text-navy",
        )}
      >
        {title}
      </h2>
      {description && (
        <div
          className={cn(
            "mt-3 text-base leading-7 sm:text-lg",
            light ? "text-navy-foreground/80" : "text-muted-foreground",
          )}
        >
          {description}
        </div>
      )}
    </div>
  );
}

function PhotoFrame({
  photo,
  caption,
  ratio = "aspect-[4/3]",
  eager = false,
}: {
  photo: Photo;
  caption?: string | undefined;
  ratio?: string | undefined;
  eager?: boolean | undefined;
}) {
  return (
    <figure>
      <div className={cn("group relative overflow-hidden rounded-[1.75rem] shadow-float", ratio)}>
        <img
          src={photo.src}
          alt={photo.alt}
          width={1200}
          height={900}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "low"}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-overlay/65 via-transparent to-transparent" />
        {caption && (
          <p className="absolute bottom-5 left-6 right-6 font-display text-lg font-bold text-navy-foreground [text-shadow:0_1px_10px_rgb(0_0_0/0.45)] sm:text-xl">
            {caption}
          </p>
        )}
      </div>
      <div className="sr-only">
        <PhotoCredit photo={photo} />
      </div>
    </figure>
  );
}

const comparisonColumns: { key: Exclude<keyof Transport, "url">; label: string; width: string }[] =
  [
    { key: "option", label: "Option", width: "w-[15%]" },
    { key: "route", label: "Typical route", width: "w-[17%]" },
    { key: "time", label: "Time", width: "w-[14%]" },
    { key: "fare", label: "Fare", width: "w-[13%]" },
    { key: "luggage", label: "Luggage", width: "w-[15%]" },
    { key: "advantage", label: "Advantage", width: "w-[13%]" },
    { key: "limitation", label: "Trade-off", width: "w-[13%]" },
  ];

function ComparisonTable({ airport }: { airport: Airport }) {
  return (
    <>
      <div className="hidden overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-soft xl:block">
        <table className="w-full table-fixed border-collapse text-left">
          <colgroup>
            {comparisonColumns.map((column) => (
              <col key={column.key} className={column.width} />
            ))}
          </colgroup>
          <caption className="sr-only">Transport options from {airport.name}</caption>
          <thead className="bg-navy">
            <tr>
              <th
                scope="col"
                className="px-4 py-5 text-sm font-semibold leading-6 text-navy-foreground"
              >
                Transport option
              </th>
              {comparisonColumns.slice(1).map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={cn(
                    "border-l border-navy-foreground/15 px-4 py-5 text-sm font-semibold leading-6 text-navy-foreground",
                    column.width,
                  )}
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {airport.comparison.map((row) => (
              <tr key={row.option} className="border-t border-border even:bg-background/70">
                <th
                  scope="row"
                  className="px-4 py-6 align-top font-display text-base font-bold leading-6 text-navy"
                >
                  {row.option}
                </th>
                {comparisonColumns.slice(1).map((column) => (
                  <td
                    key={column.key}
                    className="border-l border-border/60 px-4 py-6 align-top text-sm leading-6 text-navy/85 [overflow-wrap:anywhere]"
                  >
                    {row[column.key]}
                    {column.key === "fare" && (
                      <div className="mt-3">
                        <OfficialLink href={row.url}>
                          {row.url === "#book" ? "Enquiry preview" : "Official source"}
                        </OfficialLink>
                      </div>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:hidden">
        {airport.comparison.map((row) => (
          <article
            key={row.option}
            className="overflow-hidden rounded-[1.5rem] border border-border bg-card p-5 shadow-sm sm:p-6"
          >
            <h3 className="font-display text-xl font-extrabold text-navy">{row.option}</h3>
            <dl className="mt-5 grid gap-x-5 gap-y-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
              {comparisonColumns.slice(1).map((column) => (
                <div key={column.key} className="min-w-0 border-t border-border/70 pt-3">
                  <dt className="text-xs font-bold uppercase tracking-wide text-primary">
                    {column.label}
                  </dt>
                  <dd className="mt-2 text-sm leading-6 text-navy/85">{row[column.key]}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 border-t border-border pt-4">
              <OfficialLink href={row.url}>
                {row.url === "#book" ? "Enquiry preview" : "Official source"}
              </OfficialLink>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

function FaqList({ faqs }: { faqs: Airport["faqs"] }) {
  return (
    <div className="divide-y divide-border rounded-[2rem] bg-card px-5 shadow-soft sm:px-8">
      {faqs.map((faq) => (
        <details key={faq.q} className="group py-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-display text-lg font-bold text-navy marker:content-none focus-visible:outline-2 focus-visible:outline-ring sm:text-xl">
            {faq.q}
            <ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-180" />
          </summary>
          <p className="mt-4 max-w-3xl text-base leading-8 text-navy/80">{faq.a}</p>
        </details>
      ))}
    </div>
  );
}

function ExperiencePanel({
  image,
  title,
  text,
  alt,
}: {
  image: string;
  title: string;
  text: string;
  alt: string;
}) {
  return (
    <article className="relative isolate flex min-h-[440px] flex-col justify-end overflow-hidden rounded-[2rem] bg-navy p-6 text-navy-foreground sm:p-8">
      <img
        src={image}
        alt={alt}
        width={1200}
        height={800}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-overlay via-overlay/65 to-overlay/10"
      />
      <p className="text-xs font-bold uppercase tracking-widest text-primary-bright">
        Illustrative airport experience
      </p>
      <h3 className="mt-3 font-display text-3xl font-extrabold">{title}</h3>
      <p className="mt-4 max-w-lg text-base leading-7 text-navy-foreground/90">{text}</p>
    </article>
  );
}

function FrankfurtJourney() {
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
    <section ref={journey} id="journey" className={`${section} ${styles["journey"]} bg-background`}>
      <div className={shell}>
        <SectionHeading
          center
          eyebrow="Your itinerary, made clear"
          title="Plan Your Frankfurt Airport Journey in Four Simple Steps"
          description="Prepare your journey here. The planner is a demo preview, not a live booking or payment service."
        />
        <div className={styles["road"]} aria-hidden="true">
          <span className={styles["roadProgress"]} />
          <svg className={styles["vehicle"]} viewBox="0 0 80 36" fill="none">
            <path d="M8 24v-8l11-3 10-10h27l13 12 7 3v10H8Z" fill="currentColor" />
            <path d="m26 13 7-7h20l8 7H26Z" fill="var(--navy-foreground)" />
            <circle cx="23" cy="28" r="6" fill="var(--overlay)" />
            <circle cx="62" cy="28" r="6" fill="var(--overlay)" />
          </svg>
        </div>
        <ol className="mt-8 grid gap-7 md:grid-cols-4">
          {[
            [
              "Enter Your Pickup Location",
              "Use your actual airport terminal, hotel or address, with the date and time of travel.",
            ],
            [
              "Choose Your Destination",
              "Enter the complete drop-off address, including the event entrance or hotel where relevant.",
            ],
            [
              "Select Your Vehicle",
              "Compare the illustrative categories below and note your preference separately; the form does not select a vehicle.",
            ],
            [
              "Review Your Journey",
              "Check your demo summary. Nothing is sent, reserved or charged, and availability is not confirmed.",
            ],
          ].map(([title, text], i) => (
            <li
              key={title}
              className="border-l-2 border-primary/25 pl-5 md:border-t-2 md:border-l-0 md:pt-5 md:pl-0"
            >
              <span className={styles["stepNumber"]} style={{ animationDelay: `${i * 1.2}s` }}>
                0{i + 1}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-navy">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FrankfurtAirportPage({ airport: a }: { airport: Airport }) {
  const [hall, rail] = galleryFor(a);
  const photos = DESTINATION_PHOTOS["FRA"] ?? {};
  const skyline = photos["Frankfurt city centre"];
  const benefitIcons = [MapPin, CarFront, Plane, Building2, Users, Route];
  const faqs = frankfurtFaqs(a);
  return (
    <>
      <SiteHeader homepage={false} />
      <main id="main-content" tabIndex={-1}>
        <FrankfurtHero />
        <div className="relative z-30 -mt-20 pb-8 sm:-mt-24">
          <div className={shell}>
            <section
              aria-label="Transfer enquiry preview"
              className="rounded-[2rem] border border-border/70 bg-gradient-to-br from-pale/90 to-card p-3 shadow-float backdrop-blur"
            >
              <p className="mb-3 flex items-start gap-3 px-3 pt-2 text-sm leading-6 text-navy sm:px-4">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {previewNotice}
              </p>
              <BookingForm />
            </section>
          </div>
        </div>

        <section id="services" className={`${section} bg-card`}>
          <div className={`${shell} grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16`}>
            <div>
              <SectionHeading
                center={false}
                eyebrow="Frankfurt, on your terms"
                title="Private Airport Taxi Services in Frankfurt"
                description="Plan a private journey between Frankfurt Airport and the address that matters to you: a hotel, city-centre destination, business meeting or onward stop."
              />
              <p className="mt-5 text-base leading-7 text-muted-foreground">
                For a prearranged transfer, the route, vehicle and meeting instructions should be
                agreed before travel. Use this page to prepare those details, then obtain a
                provider’s written confirmation; the current planner does not make a booking.
              </p>
              <ul className="mt-7 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                {[
                  "Private airport pickups",
                  "Airport departures",
                  "Airport-to-hotel journeys",
                  "Business and executive travel",
                  "Family and group transportation",
                  "Long-distance private journeys",
                ].map((text) => (
                  <li key={text} className="flex items-start gap-3 text-sm font-semibold text-navy">
                    <Check aria-hidden className="h-5 w-5 shrink-0 text-primary" />
                    {text}
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-8 rounded-full">
                <a href="#book">
                  Plan Your Journey <ArrowRight />
                </a>
              </Button>
            </div>
            <div className="relative pb-10 pr-8">
              <img
                src={chauffeur}
                alt="Illustrative chauffeur greeting passengers with luggage in an airport arrivals hall"
                width={1200}
                height={800}
                loading="lazy"
                className="aspect-[4/5] w-full rounded-[2rem] object-cover"
              />
              <div className="absolute right-0 bottom-0 max-w-[80%] rounded-2xl bg-navy p-6 text-navy-foreground shadow-float">
                <CarFront className="h-7 w-7 text-primary-bright" aria-hidden />
                <p className="mt-3 font-display text-xl font-bold">Your address. Your itinerary.</p>
                <p className="mt-2 text-xs leading-5 text-navy-foreground/80">
                  Illustrative welcome — not actual Frankfurt footage. Private availability must be
                  confirmed.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="arrivals" className={`${section} bg-background`}>
          <div className={shell}>
            <SectionHeading
              center
              eyebrow="From terminal to destination"
              title="Frankfurt Airport Arrivals & Departures"
              description="Prepare the details on both sides of your flight, from collecting luggage to reaching the correct departure terminal."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <ExperiencePanel
                image={chauffeur}
                alt="Illustrative chauffeur welcoming arriving travellers with suitcases"
                title="Airport Arrivals"
                text="Check your arrival terminal, collect your bags and complete border formalities before proceeding to the agreed meeting point. Obtain your provider’s contact details and written instructions in advance."
              />
              <ExperiencePanel
                image={departure}
                alt="Illustrative premium black Mercedes vehicle approaching an airport terminal"
                title="Airport Departures"
                text="Give the provider your flight, departure terminal and luggage details. Plan backwards from your airline’s check-in requirements, allowing for road conditions and time inside the terminal; no fixed arrival guarantee is offered here."
              />
            </div>
          </div>
        </section>

        <section id="pickup" className={`${section} bg-card`}>
          <div className={shell}>
            <SectionHeading
              center
              eyebrow="Agree the welcome in advance"
              title="Choose Your Frankfurt Airport Pickup"
              description="These are planning options, not confirmed Europe Airport Taxi services. The exact meeting location depends on your terminal and provider."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <ExperiencePanel
                image={pickup}
                alt="Illustrative black sedan at a kerbside airport pickup bay"
                title="Standard Airport Pickup"
                text="Agree the terminal, permitted pickup area and how to contact the driver. Do not assume the public taxi rank is the meeting point for a prearranged private car. Confirm how you will manage your luggage."
              />
              <ExperiencePanel
                image={chauffeur}
                alt="Illustrative meet and greet with a chauffeur holding a blank name board"
                title="Meet & Greet Service"
                text="Ask whether an arrivals-hall welcome and luggage assistance can be arranged. Agree the identification method and meeting location in writing. This website does not currently confirm a chauffeur or a meet-and-greet service."
              />
            </div>
            <div className="mt-6 grid gap-5 rounded-[1.75rem] bg-navy p-7 text-navy-foreground md:grid-cols-[0.7fr_1.3fr] sm:p-9">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-primary-bright">
                  Planned feature
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold">
                  Flight Monitoring & Arrival Support
                </h3>
              </div>
              <p className="text-base leading-7 text-navy-foreground/85">
                Flight monitoring is not operational on this website. Confirm delay handling,
                contact arrangements and any waiting charges with your provider. There is no
                published waiting-time policy or automatic flight-linked pickup confirmation here.
              </p>
            </div>
          </div>
        </section>

        <section id="routes" className={`${section} bg-background`}>
          <div className={shell}>
            <SectionHeading
              center
              eyebrow="Beyond the arrivals hall"
              title="Popular Destinations from Frankfurt Airport"
              description="Plan by your full address and purpose of travel. These destination references do not confirm private coverage, fares or driving times."
            />
            <div className="mt-10 grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {FRANKFURT_DESTINATIONS.map((route, i) => {
                const photo =
                  route.name === "Frankfurt Financial District"
                    ? skyline
                    : route.photoKey
                      ? photos[route.photoKey]
                      : undefined;
                return (
                  <article
                    key={route.name}
                    className={cn(
                      "flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-border",
                      photo ? "bg-card" : "bg-navy text-navy-foreground",
                    )}
                  >
                    {photo ? (
                      <div className="relative aspect-[16/11] shrink-0 overflow-hidden">
                        <img
                          src={photo.src}
                          alt={
                            route.name === "Frankfurt Financial District"
                              ? "Frankfurt financial district skyline viewed across the river Main"
                              : photo.alt
                          }
                          width={1200}
                          height={825}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                        <div
                          aria-hidden
                          className="absolute inset-0 bg-gradient-to-t from-overlay/90 to-transparent"
                        />
                        <h3 className="absolute bottom-5 left-6 right-6 font-display text-2xl font-bold text-navy-foreground">
                          {route.name}
                        </h3>
                        <PhotoCredit photo={photo} />
                      </div>
                    ) : (
                      <div className="relative flex aspect-[16/11] shrink-0 flex-col justify-between bg-navy p-6">
                        <div className="flex items-center justify-between text-primary-bright">
                          <MapPin aria-hidden className="h-7 w-7" />
                          <span className="text-xs font-bold tracking-widest">FRA / 0{i + 1}</span>
                        </div>
                        <h3 className="absolute bottom-5 left-6 right-6 font-display text-2xl font-bold">
                          {route.name}
                        </h3>
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-6">
                      <p
                        className={cn(
                          "text-sm leading-7",
                          photo ? "text-muted-foreground" : "text-navy-foreground/80",
                        )}
                      >
                        {route.text}
                      </p>
                      <div className="mt-auto min-h-14 pt-4">
                        {route.url && (
                          <a
                            href={route.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cn(
                              "inline-flex min-h-10 items-center text-sm font-semibold underline underline-offset-4",
                              photo ? "text-primary" : "text-primary-bright",
                            )}
                          >
                            Official destination guidance
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="fleet" className={`${section} bg-navy text-navy-foreground`}>
          <div className={shell}>
            <SectionHeading
              center
              light
              eyebrow="Space for your journey"
              title="Choose Your Frankfurt Airport Taxi"
              description="Illustrative vehicle categories, not a live Frankfurt fleet. Confirm the actual vehicle, luggage space and any child-seat requirements before arranging transport."
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {FLEET_VEHICLES.map((vehicle, i) => (
                <article
                  key={vehicle.name}
                  className="overflow-hidden rounded-[1.75rem] border border-navy-foreground/15 bg-navy-foreground/5 p-5"
                >
                  <img
                    src={vehicle.img}
                    alt={vehicle.alt}
                    width={960}
                    height={560}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[960/560] w-full object-contain"
                  />
                  <p className="text-xs font-bold uppercase tracking-widest text-primary-bright">
                    {vehicle.name}
                  </p>
                  <h3 className="mt-3 font-display text-xl font-bold">
                    {
                      [
                        "Mercedes-Benz E-Class or equivalent",
                        "BMW 5 Series or equivalent",
                        "Mercedes-Benz S-Class or equivalent",
                        "Mercedes-Benz V-Class or equivalent",
                        "Mercedes-Benz Sprinter or equivalent",
                      ][i]
                    }
                  </h3>
                  <div className="mt-5 space-y-3 text-sm text-navy-foreground/85">
                    <p className="flex items-start gap-2">
                      <Users aria-hidden className="h-4 w-4 shrink-0" />
                      {vehicle.passengers}
                    </p>
                    <p className="flex items-start gap-2">
                      <Luggage aria-hidden className="h-4 w-4 shrink-0" />
                      {vehicle.luggage}
                    </p>
                  </div>
                  <p className="mt-4 text-xs text-navy-foreground/65">
                    Illustrative vehicle — availability unconfirmed
                  </p>
                  <Button
                    asChild
                    variant="outline"
                    className="mt-5 rounded-full border-navy-foreground/30 bg-transparent text-navy-foreground hover:bg-navy-foreground/10 hover:text-navy-foreground"
                  >
                    <a href="#book">
                      Plan Your Journey <ArrowRight />
                    </a>
                  </Button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="benefits" className={`${section} bg-card`}>
          <div className={shell}>
            <SectionHeading
              center
              eyebrow="Designed around your itinerary"
              title="Why Choose Us for Your Frankfurt Airport Journey?"
              description="Use these priorities to plan a private journey that fits your party. Service details and availability still require confirmation from a provider."
            />
            <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {[
                [
                  "Private door-to-door transportation",
                  "Plan a direct itinerary to your actual address rather than a station alone.",
                ],
                [
                  "Comfortable vehicle selection",
                  "Compare passenger and luggage needs with the illustrative vehicle categories.",
                ],
                [
                  "Flexible pickup arrangements",
                  "Discuss your terminal, meeting instructions and contact method before travel.",
                ],
                [
                  "Business and executive travel",
                  "Prepare precise office, event entrance and hotel details for your schedule.",
                ],
                [
                  "Family and group transportation",
                  "Record suitcases, child-seat requirements and the total number of travellers.",
                ],
                [
                  "Airport-to-city and long-distance journeys",
                  "Prepare a complete route to Frankfurt or an onward destination, then confirm coverage.",
                ],
              ].map(([title, text], i) => {
                const Icon = benefitIcons[i] ?? MapPin;
                return (
                  <article key={title} className="border-t border-border pt-6">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-pale text-primary">
                      <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.75} />
                    </span>
                    <h3 className="mt-4 font-display text-xl font-bold text-navy">{title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
        <FrankfurtJourney />

        <section id="terminals" className={`${section} bg-card`}>
          <div className={shell}>
            <SectionHeading
              center
              eyebrow="Know your terminal"
              title="Frankfurt Airport Pickup & Terminal Information"
              description={a.terminals}
            />
            <div className="mt-10 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
              <PhotoFrame
                photo={hall ?? a.photo}
                caption="Frankfurt Airport — check your flight’s current terminal"
                ratio="aspect-[4/3]"
              />
              <div>
                <ol className="space-y-5">
                  {a.arrivals.map((text, i) => (
                    <li
                      key={text}
                      className="flex items-start gap-4 text-sm leading-7 text-muted-foreground"
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-pale font-bold text-primary">
                        {i + 1}
                      </span>
                      {text}
                    </li>
                  ))}
                </ol>
                <p className="mt-5 text-sm leading-7 text-muted-foreground">{a.accessibility}</p>
                <div className="mt-5">
                  <OfficialLink href="https://www.frankfurt-airport.com/en/flights-and-transfer/terminal-3.html">
                    Current Terminal 3 guidance
                  </OfficialLink>
                </div>
              </div>
            </div>
            <details className="mt-6 rounded-2xl border border-border p-6">
              <summary className="cursor-pointer font-display text-lg font-bold text-navy">
                Before you travel: terminal and station checks
              </summary>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
                {a.tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                Terminal and rail guidance rechecked against the official airport website on 26
                December 2026. Other guide references retain their original check date.
              </p>
            </details>
          </div>
        </section>

        <section id="compare" className={`${section} bg-background`}>
          <div className={shell}>
            <SectionHeading
              center
              eyebrow="A balanced view"
              title="Compare Frankfurt Airport Transportation"
              description="A direct car, local taxi, train or bus may suit different itineraries. Compare the whole journey, including terminal access, luggage and the last leg to your address."
            />
            <div className="mt-10">
              <ComparisonTable airport={a} />
            </div>
            <p className="mx-auto mt-5 max-w-3xl text-center text-sm leading-7 text-muted-foreground">
              Indicative road times exclude baggage collection and depend on traffic. Private fares
              and vehicle availability are not confirmed. Recheck operator tickets and timetables
              for your travel date.
            </p>
            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <details id="trains" className="rounded-2xl border border-border bg-card p-6">
                <summary className="cursor-pointer font-display text-xl font-bold text-navy">
                  Rail connections: two different stations
                </summary>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">{a.train.station}</p>
                {rail && (
                  <div className="mt-5">
                    <PhotoFrame photo={rail} ratio="aspect-[16/9]" />
                  </div>
                )}
                <ul className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
                  {a.train.paragraphs.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <div className="mt-4">
                  <OfficialLink href={a.train.url}>Official rail guidance</OfficialLink>
                </div>
              </details>
              <details id="taxis" className="rounded-2xl border border-border bg-card p-6">
                <summary className="cursor-pointer font-display text-xl font-bold text-navy">
                  Local taxis, buses and onward travel
                </summary>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">{a.cityGuide}</p>
                <ul className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
                  {a.taxi.paragraphs.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <div className="mt-4">
                  <OfficialLink href={a.taxi.url}>Official taxi guidance</OfficialLink>
                </div>
              </details>
            </div>
            <details className="mt-5 rounded-2xl border border-border bg-card p-6">
              <summary className="cursor-pointer font-display text-xl font-bold text-navy">
                Which option fits your trip?
              </summary>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {a.scenarios.map((item) => (
                  <div key={item.title}>
                    <h3 className="font-bold text-navy">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.text}</p>
                  </div>
                ))}
              </div>
            </details>
          </div>
        </section>

        <section id="faq" className={`${section} bg-card`}>
          <div className={shell}>
            <SectionHeading
              center
              eyebrow="Clear answers before you travel"
              title="Frequently Asked Questions About Frankfurt Airport Taxi Services"
              description="Practical guidance on meeting points, vehicles and the limitations of the current booking preview."
            />
            <div className="mx-auto mt-10 max-w-4xl">
              <FaqList faqs={faqs} />
            </div>
          </div>
        </section>
        <section className="border-t border-border bg-background py-10">
          <div className={shell}>
            <details className="rounded-2xl border border-border bg-card p-6">
              <summary className="cursor-pointer font-display text-xl font-bold text-navy">
                Official sources & verification
              </summary>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                Original airport guide checked {a.checked}. Terminal 3 and rail guidance rechecked
                26 December 2026. Sources are planning references, not live departures or private
                availability.
              </p>
              <ul className="mt-5 grid gap-5 sm:grid-cols-2">
                {a.sources.map((source) => (
                  <li key={source.url}>
                    <OfficialLink href={source.url}>{source.label}</OfficialLink>
                    <p className="mt-2 text-xs leading-6 text-muted-foreground">{source.scope}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-7 text-muted-foreground">
                Private pickup locations, fares, vehicle availability and 24/7 operation require
                confirmation before production launch. Photo licences remain on the footer-linked
                Photo credits page.
              </p>
            </details>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-navy py-20 text-navy-foreground md:py-28">
          <img
            src={skyline?.src ?? a.photo.src}
            alt={skyline?.alt ?? a.photo.alt}
            width={1200}
            height={800}
            loading="lazy"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_40%]"
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/70"
          />
          <PhotoCredit photo={skyline ?? a.photo} />
          <div className={`${shell} text-center`}>
            <p className="text-xs font-bold uppercase tracking-widest text-primary-bright">
              Make your next arrival simpler
            </p>
            <h2 className="mt-5 font-display text-4xl font-extrabold sm:text-5xl">
              Your Frankfurt Journey Starts Here
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-navy-foreground/90">
              Plan your private airport journey, choose a suitable vehicle and discover comfortable
              travel between Frankfurt Airport and your destination.
            </p>
            <Button asChild size="lg" className="mt-8 rounded-full">
              <a href="#book">
                Plan Your Journey <ArrowRight />
              </a>
            </Button>
            <p className="mt-5 text-xs leading-6 text-navy-foreground/75">
              Journey preview only — no booking or payment.
            </p>
          </div>
        </section>

        <section className="bg-card py-12">
          <div className={shell}>
            <SectionHeading
              center
              eyebrow="Keep exploring"
              title="More European Airport Guides"
              description="Explore the existing guides, each with its own airport-specific information and official sources."
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {AIRPORTS.filter((airport) => airport.slug !== a.slug).map((airport) => (
                <Link
                  key={airport.code}
                  to="/airports/$slug/"
                  params={{ slug: airport.slug }}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-border p-5 text-navy hover:border-primary"
                >
                  <span>
                    <span className="block text-xs font-bold text-primary">
                      {airport.code} · {airport.country}
                    </span>
                    <span className="mt-2 block font-display font-bold">
                      {airport.shortName} Airport transfers
                    </span>
                  </span>
                  <ArrowUpRight aria-hidden className="h-5 w-5 shrink-0 text-primary" />
                </Link>
              ))}
            </div>
            <div className="mt-7 text-center">
              <Button asChild variant="outline" className="rounded-full">
                <Link to="/airports/">
                  All airport guides <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter homepage={false} />
    </>
  );
}

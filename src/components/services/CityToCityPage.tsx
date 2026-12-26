import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CalendarDays,
  CarFront,
  MapPin,
  Minus,
  Navigation,
  Pause,
  Play,
  Plus,
  Route,
  UsersRound,
} from "lucide-react";
import { BookingForm } from "@/components/home/BookingForm";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/Closing";
import { Fleet } from "@/components/home/FleetCarousel";
import { Eyebrow } from "@/components/home/primitives";
import { PHOTOS, type Photo } from "@/components/home/photos";
import riverAerial from "@/assets/hero-slide-river-town-aerial.jpg";
import { CITY_HERO, CITY_ROUTES, CITY_FAQS } from "@/lib/cityToCity";
import { MAIN_SERVICES } from "@/lib/services";
import { ServicesJourney } from "./ServicesJourney";
import styles from "./ServicesPage.module.css";
import cityStyles from "./CityToCityPage.module.css";

const container = "mx-auto max-w-6xl px-4 sm:px-6";
const primary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-teal px-7 py-3 font-semibold text-primary-foreground shadow-soft";
const benefits = [
  [
    Navigation,
    "Private door-to-door travel",
    "Plan around your pickup address and final destination, not just stations or stops.",
  ],
  [
    CalendarDays,
    "Flexible journey planning",
    "Prepare your preferred date, departure time and return details for confirmation.",
  ],
  [
    CarFront,
    "Comfortable vehicle options",
    "Compare approved sedan, MPV and minibus categories against your needs.",
  ],
  [
    Briefcase,
    "Business and leisure travel",
    "Bring hotel, meeting and holiday plans together in a considered itinerary.",
  ],
  [
    UsersRound,
    "Family and group journeys",
    "Check passenger numbers and luggage together when choosing a category.",
  ],
  [
    MapPin,
    "Personalised itineraries",
    "Discuss access needs and requested stops before agreeing travel arrangements.",
  ],
] as const;

function Credit({ photo }: { photo: Photo | undefined }) {
  return photo ? (
    <span className="sr-only" data-photo-credit>
      Photo: {photo.credit} · {photo.license} · Wikimedia Commons. Full attribution on the Photo
      credits page.
    </span>
  ) : null;
}
function Heading({
  id,
  title,
  intro,
  eyebrow,
}: {
  id: string;
  title: string;
  intro?: string;
  eyebrow: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className="mt-4 text-3xl font-extrabold leading-tight text-navy sm:text-4xl md:text-5xl"
      >
        {title}
      </h2>
      {intro && <p className="mt-4 leading-7 text-muted-foreground">{intro}</p>}
    </div>
  );
}
function Hero() {
  const [paused, setPaused] = useState(false);
  return (
    <section
      aria-labelledby="city-title"
      className="relative isolate flex min-h-[43rem] items-center overflow-hidden bg-navy text-navy-foreground lg:min-h-[42rem]"
    >
      <img
        src={CITY_HERO}
        alt="Illustrative black private sedan travelling along a scenic European coastal road"
        width={1920}
        height={1080}
        fetchPriority="high"
        decoding="async"
        className={`${cityStyles["heroImage"]} absolute inset-0 -z-30 h-full w-full object-cover object-[68%_center]`}
        style={{ animationPlayState: paused ? "paused" : "running" }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-gradient-to-r from-navy/90 via-navy/65 to-navy/25"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/65 to-transparent"
      />
      <div className={`${container} w-full pb-24 pt-36 lg:py-36`}>
        <div className="max-w-2xl">
          <p
            className={`${styles["heroEyebrow"]} text-xs font-semibold uppercase tracking-[0.2em] text-primary-bright`}
          >
            EXPLORE EUROPE. TRAVEL YOUR WAY.
          </p>
          <h1
            id="city-title"
            className={`${styles["heroTitle"]} mt-5 text-4xl font-extrabold leading-[1.06] sm:text-5xl lg:text-6xl`}
          >
            Private City-to-City Transfers Across Europe
          </h1>
          <p
            className={`${styles["heroDescription"]} mt-6 max-w-xl leading-7 text-navy-foreground/85 sm:text-lg sm:leading-8`}
          >
            Travel between European cities in comfort with private door-to-door transportation,
            premium vehicle options and journeys planned around your travel requirements.
          </p>
          <div className={`${styles["heroActions"]} mt-8 flex flex-col gap-3 min-[420px]:flex-row`}>
            <a href="#book" className={primary}>
              Plan Your Journey <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <a
              href="#popular-routes"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-navy-foreground/40 bg-navy/20 px-7 py-3 font-semibold"
            >
              Explore Popular Routes
            </a>
          </div>
        </div>
      </div>
      <div className="absolute bottom-14 right-4 flex items-center gap-3 sm:right-6">
        <span className="rounded-full bg-navy/70 px-3 py-1 text-[11px]">Illustrative image</span>
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play hero motion" : "Pause hero motion"}
          className="grid h-11 w-11 place-items-center rounded-full border border-navy-foreground/40 bg-navy/70"
        >
          {paused ? (
            <Play className="h-4 w-4" aria-hidden />
          ) : (
            <Pause className="h-4 w-4" aria-hidden />
          )}
        </button>
      </div>
    </section>
  );
}
function Introduction() {
  return (
    <section aria-labelledby="city-intro-title" className="bg-card py-16 md:py-20">
      <div className={`${container} grid items-center gap-10 lg:grid-cols-2`}>
        <figure className="relative overflow-hidden rounded-3xl">
          <img
            src={riverAerial}
            alt="Illustrative aerial European town with a river, bridge and road"
            width={1600}
            height={900}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
          />
          <figcaption className="absolute bottom-4 left-4 rounded-full bg-navy/70 px-3 py-1 text-xs text-navy-foreground">
            Illustrative European scenery
          </figcaption>
        </figure>
        <div>
          <Eyebrow>Between cities. Around you.</Eyebrow>
          <h2
            id="city-intro-title"
            className="mt-4 text-3xl font-extrabold leading-tight text-navy sm:text-4xl"
          >
            Comfortable Private Travel Between European Cities
          </h2>
          <p className="mt-5 leading-7 text-muted-foreground">
            A city-to-city journey starts with the addresses that matter to you. Plan private
            door-to-door travel from a hotel, home or business destination to your next city, with a
            vehicle category suited to your passengers and luggage.
          </p>
          <p className="mt-4 leading-7 text-muted-foreground">
            Bring hotel-to-hotel travel, family holidays and business appointments into one
            itinerary. Prepare your preferred departure time, and confirm the route, practical
            pickup arrangements and vehicle availability before relying on a transfer.
          </p>
          <p className="mt-4 leading-7 text-muted-foreground">
            Trains and coaches can also suit intercity journeys. Compare the whole trip—including
            station access, connections, luggage and group requirements—rather than assuming a
            private vehicle is always faster, cheaper or better.
          </p>
          <a href="#book" className={`${primary} mt-7`}>
            Plan Your City-to-City Journey <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
function PopularRoutes() {
  return (
    <section
      id="popular-routes"
      aria-labelledby="city-routes-title"
      className="scroll-mt-28 bg-background py-16 md:py-20"
    >
      <div className={container}>
        <Heading
          id="city-routes-title"
          eyebrow="Ideas for your next journey"
          title="Explore Popular City-to-City Routes Across Europe"
          intro="These six itineraries are illustrative journey examples, not confirmed available routes. Check private-transfer availability separately and compare current rail options using the official sources below."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CITY_ROUTES.map((route) => (
            <article
              key={route.from}
              className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft"
            >
              <figure className="relative aspect-[16/10] overflow-hidden bg-pale">
                <img
                  src={route.photo?.src}
                  alt={route.photo?.alt}
                  width={1200}
                  height={750}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-navy/75 to-transparent"
                />
                <figcaption className="absolute inset-x-4 bottom-4 text-xs font-medium leading-5 text-navy-foreground">
                  {route.caption}
                </figcaption>
                <Credit photo={route.photo} />
              </figure>
              <div className="flex flex-1 flex-col p-6">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  <Route className="h-4 w-4" aria-hidden /> Illustrative journey
                </p>
                <h3 className="mt-3 text-xl font-extrabold text-navy">
                  {route.from} to {route.to}
                </h3>
                <p className="mt-3 flex-1 text-[15px] leading-6 text-muted-foreground">
                  {route.text}
                </p>
                <a
                  href={route.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-primary"
                >
                  {route.sourceName}
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <a
                  href="#book"
                  aria-label={`Plan ${route.from} to ${route.to}: go to the journey planner`}
                  className="mt-4 inline-flex min-h-11 items-center justify-between gap-2 border-t border-border pt-4 font-semibold text-primary"
                >
                  Plan This Journey <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-center text-sm leading-6 text-muted-foreground">
          Photos show departure cities except the Swiss regional image, which shows the Matterhorn,
          not Zurich or the proposed road route. Timetables, road conditions and local requirements
          can change.
        </p>
      </div>
    </section>
  );
}
function DoorToDoor() {
  const business = MAIN_SERVICES.find((service) => service.id === "business-travel");
  const family = MAIN_SERVICES.find((service) => service.id === "group-transportation");
  return (
    <section aria-labelledby="city-door-title" className="bg-pale/60 py-16 md:py-20">
      <div className={container}>
        <Heading
          id="city-door-title"
          eyebrow="One considered itinerary"
          title="From Your Pickup Address to Your Final Destination"
          intro="Combine the practical details of door-to-door transportation with the purpose of your journey, whether you are travelling for work, a holiday or time with family."
        />
        <ol className="my-10 grid gap-6 border-y border-primary/20 py-8 md:grid-cols-3">
          {(
            [
              [
                MapPin,
                "Your pickup address",
                "Prepare your hotel, home or office address and confirm where a vehicle can meet you.",
              ],
              [
                Route,
                "Your private journey",
                "Discuss your schedule, passengers, suitcases and any requested intermediate stops.",
              ],
              [
                Navigation,
                "Your final destination",
                "Check the full drop-off address and any access restrictions before finalising plans.",
              ],
            ] as const
          ).map(
            ([Icon, title, text]) =>
              typeof Icon !== "string" && (
                <li key={String(title)} className="flex gap-4">
                  <Icon className="mt-1 h-6 w-6 shrink-0 text-primary" aria-hidden />
                  <div>
                    <h3 className="font-display text-lg font-bold text-navy">{String(title)}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{String(text)}</p>
                  </div>
                </li>
              ),
          )}
        </ol>
        <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              service: business,
              title: "Business Travel",
              text: "Plan transportation between offices, hotels, conferences and exhibitions. Share appointment times and allow for road conditions; connected corporate accounts and guaranteed arrival times are not offered by the current planner.",
            },
            {
              service: family,
              title: "Leisure and Family Travel",
              text: "Bring holiday destinations, accommodation and family plans together. Compare passenger and luggage capacities, and discuss child-seat or accessibility requirements with the provider before confirming a vehicle.",
            },
          ].map((panel) => (
            <article key={panel.title} className="overflow-hidden rounded-3xl bg-card shadow-soft">
              <figure className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={panel.service?.image.src}
                  alt={panel.service?.image.alt}
                  width={1200}
                  height={675}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <figcaption className="absolute bottom-4 left-4 rounded-full bg-navy/70 px-3 py-1 text-xs text-navy-foreground">
                  Illustrative image
                </figcaption>
              </figure>
              <div className="p-6 sm:p-8">
                <h3 className="text-2xl font-extrabold text-navy">{panel.title}</h3>
                <p className="mt-3 leading-7 text-muted-foreground">{panel.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
function Benefits() {
  return (
    <section aria-labelledby="city-benefits-title" className="bg-background py-16 md:py-20">
      <div className={container}>
        <Heading
          id="city-benefits-title"
          eyebrow="Why choose us"
          title="Why Choose Private City-to-City Transportation?"
          intro="A useful way to plan around your itinerary—not a promise of confirmed availability. Choose the arrangements that fit your journey."
        />
        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(([Icon, title, text]) => (
            <article key={title} className="flex gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-pale text-primary">
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <div>
                <h3 className="text-lg font-bold text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
function Faq() {
  return (
    <section aria-labelledby="city-faq-title" className="bg-background py-16 md:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Heading
          id="city-faq-title"
          eyebrow="Your questions, answered"
          title="Frequently Asked Questions About City-to-City Transfers"
          intro="Practical answers about planning, vehicle suitability and the limitations of this website’s demo journey preview."
        />
        <div className={`${styles["faq"]} mt-10 space-y-4`}>
          {CITY_FAQS.map((faq, index) => (
            <details
              key={faq.q}
              name="city-faq"
              open={index === 0}
              className="rounded-2xl border border-border bg-card open:bg-pale/60"
            >
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 font-display font-bold text-navy marker:hidden sm:px-6 sm:text-lg">
                <span className="min-w-0">{faq.q}</span>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-pale text-primary">
                  <Plus className={`${styles["closedIcon"]} h-4 w-4`} aria-hidden />
                  <Minus className={`${styles["openIcon"]} h-4 w-4`} aria-hidden />
                </span>
              </summary>
              <div className="px-5 pb-6 leading-7 text-muted-foreground sm:px-6">
                <p>{faq.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
function Closing() {
  const photo = PHOTOS["dest-france"];
  return (
    <section aria-labelledby="city-cta-title" className="bg-card px-3 py-12 sm:px-6 md:py-16">
      <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2rem] px-6 py-16 text-center text-navy-foreground sm:px-12 md:py-20">
        <img
          src={photo.src}
          alt={photo.alt}
          width={1200}
          height={800}
          loading="lazy"
          className="absolute inset-0 -z-30 h-full w-full object-cover"
        />
        <Credit photo={photo} />
        <div
          aria-hidden
          className="absolute inset-0 -z-20 bg-gradient-to-r from-navy/95 via-navy/85 to-navy/70"
        />
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-bright">
          THE JOURNEY IS YOURS.
        </p>
        <h2
          id="city-cta-title"
          className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold sm:text-5xl"
        >
          Your Next European Destination Awaits
        </h2>
        <p className="mx-auto mt-5 max-w-2xl leading-7 text-navy-foreground/85">
          Plan your private journey between European cities and discover transportation suited to
          your destination, schedule and passenger requirements.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 min-[420px]:flex-row">
          <a href="#book" className={primary}>
            Plan Your Journey <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
          <a
            href="#contact"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-navy-foreground/40 px-7 py-3 font-semibold"
          >
            Contact Us
          </a>
        </div>
        <nav
          aria-label="Related transportation services"
          className="mt-10 border-t border-navy-foreground/25 pt-8"
        >
          <h3 className="text-lg font-bold">Explore Our Other Private Transportation Services</h3>
          <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2">
            <Link
              to="/airports/"
              className="inline-flex min-h-11 items-center text-sm underline underline-offset-4"
            >
              Airport Transfers
            </Link>
            {MAIN_SERVICES.filter(
              (service) => !["airport-transfers", "city-to-city-transfers"].includes(service.id),
            ).map((service) => (
              <Link
                key={service.id}
                to="/services/"
                hash={service.id}
                className="inline-flex min-h-11 items-center text-sm underline underline-offset-4"
              >
                {service.name}
              </Link>
            ))}
          </div>
        </nav>
        <p className="mt-6 text-xs text-navy-foreground/75">
          Explore destination guides in our{" "}
          <Link to="/countries/" className="underline underline-offset-4">
            countries directory
          </Link>
          . Guides do not confirm route availability.
        </p>
      </div>
    </section>
  );
}
export function CityToCityPage() {
  return (
    <>
      <SiteHeader homepage={false} />
      <main id="main-content" tabIndex={-1} className={cityStyles["page"]}>
        <Hero />
        <section aria-label="Journey planner" className="relative z-10 -mt-10 bg-background pb-8">
          <div className={container}>
            <BookingForm />
            <p className="mt-3 text-center text-xs leading-5 text-muted-foreground">
              Journey preview only. No enquiry is sent, no vehicle is reserved and no payment is
              taken.
            </p>
          </div>
        </section>
        <Introduction />
        <PopularRoutes />
        <DoorToDoor />
        <Fleet />
        <Benefits />
        <ServicesJourney title="Plan Your City-to-City Journey in Four Simple Steps" />
        <Faq />
        <Closing />
      </main>
      <SiteFooter homepage={false} />
    </>
  );
}

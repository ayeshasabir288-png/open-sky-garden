import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BriefcaseBusiness,
  CarFront,
  Check,
  Compass,
  Heart,
  Luggage,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  Route,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/Closing";
import { Eyebrow } from "@/components/home/primitives";
import { PHOTOS, type Photo } from "@/components/home/photos";
import { FLEET_SHOWCASES } from "@/lib/fleetPage";
import { GENERATED_SERVICE_IMAGES } from "@/lib/servicesPhotos";
import { ABOUT_HERO, ABOUT_GROUPS, ABOUT_FAQS, ABOUT_CLOSING } from "@/lib/aboutPage";
import styles from "./AboutPage.module.css";
const wrap = "mx-auto max-w-6xl px-4 sm:px-6";
const primary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-teal px-7 py-3 font-semibold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const outlined =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-current px-7 py-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
function Heading({
  id,
  label,
  title,
  intro,
  dark = false,
}: {
  id: string;
  label: string;
  title: string;
  intro: string;
  dark?: boolean;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <Eyebrow className={dark ? "text-primary-bright" : ""}>{label}</Eyebrow>
      <h2 id={id} className="mt-4 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p className={`mt-5 leading-7 ${dark ? "text-navy-foreground/80" : "text-muted-foreground"}`}>
        {intro}
      </p>
    </div>
  );
}
function Plan() {
  return (
    <Link to="/" hash="book" className={primary}>
      Plan Your Journey
      <ArrowRight className="h-4 w-4" aria-hidden />
    </Link>
  );
}
function Credit({ photo }: { photo: Photo }) {
  return (
    <span className="sr-only">
      Photo: {photo.credit}. {photo.license}. Source: {photo.source}. Full attribution on the Photo
      credits page.
    </span>
  );
}
function Illustration({
  image,
  className = "",
}: {
  image: { src: string; alt: string };
  className?: string;
}) {
  return (
    <figure className={`relative overflow-hidden rounded-3xl ${className}`}>
      <img
        src={image.src}
        alt={image.alt}
        width={1200}
        height={750}
        loading="lazy"
        className="aspect-[16/10] w-full object-cover"
      />
      <figcaption className="absolute bottom-4 left-4 rounded-full bg-navy/85 px-3 py-1.5 text-xs text-navy-foreground">
        Illustrative image — not actual staff or customers
      </figcaption>
    </figure>
  );
}
function Hero() {
  return (
    <section
      aria-labelledby="about-hero-title"
      className="relative overflow-hidden bg-navy pt-28 text-navy-foreground sm:pt-32"
    >
      <div className={`${wrap} grid items-center gap-10 pb-12 lg:grid-cols-[.9fr_1.1fr] lg:pb-16`}>
        <div className={styles["entrance"]}>
          <p className="text-xs font-semibold uppercase tracking-[.2em] text-primary-bright">
            YOUR JOURNEY. OUR COMMITMENT.
          </p>
          <h1
            id="about-hero-title"
            className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl"
          >
            About Europe Airport Taxi
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-navy-foreground/85">
            Discover our approach to comfortable private transportation, premium vehicle options and
            personalised travel experiences across Europe.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/services/" className={primary}>
              Explore Our Services
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link to="/" hash="book" className={outlined}>
              Plan Your Journey
            </Link>
          </div>
        </div>
        <figure className={`${styles["heroScene"]} relative rounded-[2rem]`}>
          <img
            src={ABOUT_HERO.src}
            alt={ABOUT_HERO.alt}
            width={1200}
            height={750}
            fetchPriority="high"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-navy/85 px-5 py-4 text-xs leading-5 text-navy-foreground/90">
            Illustrative scene — not a photograph of our employees, customers or fleet.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
function WhoWeAre() {
  return (
    <section aria-labelledby="about-who-title" className="bg-card py-16 md:py-20">
      <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2`}>
        <Illustration image={GENERATED_SERVICE_IMAGES.hourly} />
        <div>
          <Eyebrow>INTRODUCING EUROPE AIRPORT TAXI</Eyebrow>
          <h2 id="about-who-title" className="mt-4 text-3xl font-extrabold sm:text-4xl">
            Connecting People, Places and Journeys Across Europe
          </h2>
          <p className="mt-6 leading-7 text-muted-foreground">
            Europe Airport Taxi is a private transportation brand focused on the journeys that
            connect your travel plans: airport arrivals, city-to-city travel, chauffeur services,
            business transportation, family journeys and special occasions.
          </p>
          <p className="mt-4 leading-7 text-muted-foreground">
            Our approach starts with your destination and the people travelling. Passenger numbers,
            luggage dimensions and individual requirements help shape a suitable vehicle category
            and intended itinerary. Specific arrangements and local availability must be confirmed
            before travel.
          </p>
          <Link
            to="/services/"
            className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-primary"
          >
            Discover our transportation services
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
const values = [
  "Professionalism",
  "Customer care",
  "Clear communication",
  "Comfort",
  "Attention to detail",
  "Respect for individual travel requirements",
];
function Values() {
  return (
    <section aria-labelledby="about-values-title" className="bg-background py-16 md:py-20">
      <div className={wrap}>
        <Heading
          id="about-values-title"
          label="The principles behind our approach"
          title="Our Mission, Vision and Values"
          intro="These are the commitments and aspirations that shape our brand, rather than independently verified performance guarantees."
        />
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          <div className="border-t border-primary/25 pt-6">
            <Target className="h-9 w-9 text-primary" aria-hidden />
            <h3 className="mt-5 text-2xl font-bold">Our Mission</h3>
            <p className="mt-4 leading-7 text-muted-foreground">
              To make private transportation easier to plan, with comfortable vehicle options and
              journeys designed around individual travel requirements.
            </p>
          </div>
          <div className="border-t border-primary/25 pt-6">
            <Compass className="h-9 w-9 text-primary" aria-hidden />
            <h3 className="mt-5 text-2xl font-bold">Our Vision</h3>
            <p className="mt-4 leading-7 text-muted-foreground">
              To build a trusted European transportation brand that connects travellers with
              suitable private journey options across airports, cities and destinations.
            </p>
          </div>
          <div className="border-t border-primary/25 pt-6">
            <Heart className="h-9 w-9 text-primary" aria-hidden />
            <h3 className="mt-5 text-2xl font-bold">Our Values</h3>
            <ul className="mt-4 space-y-2 text-muted-foreground">
              {values.map((value) => (
                <li className="flex gap-2" key={value}>
                  <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {value}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
function Services() {
  return (
    <section aria-labelledby="about-services-title" className="bg-card py-16 md:py-20">
      <div className={wrap}>
        <Heading
          id="about-services-title"
          label="TRANSPORTATION FOR EVERY OCCASION"
          title="Private Travel Designed Around Your Needs"
          intro="Four ways to explore our eleven service options, organised around your plans rather than a one-size-fits-all journey."
        />
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {ABOUT_GROUPS.map((group) => (
            <article key={group.title} className="overflow-hidden rounded-3xl border border-border">
              <Illustration image={group.image} className="rounded-none" />
              <div className="p-6 sm:p-8">
                <h3 className="text-2xl font-bold">{group.title}</h3>
                <p className="mt-3 leading-7 text-muted-foreground">{group.text}</p>
                <ul className="mt-5 space-y-2">
                  {group.services.map((service) => (
                    <li key={service.id}>
                      <Link
                        to={
                          service.id === "airport-transfers"
                            ? "/airports/"
                            : service.id === "city-to-city-transfers"
                              ? "/services/city-to-city-transfers/"
                              : "/services/"
                        }
                        className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary"
                      >
                        {service.name}
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/services/" className={primary}>
            Explore All Services
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
const process = [
  [
    MapPin,
    "Understand Your Journey",
    "Start with your pickup, destination, timings and any personal travel requirements.",
  ],
  [
    CarFront,
    "Choose Suitable Transportation",
    "Compare seating, luggage guidance and vehicle categories for your party.",
  ],
  [
    MessageCircle,
    "Review Your Travel Arrangements",
    "Check meeting points and special requirements with the provider before relying on an arrangement.",
  ],
] as const;
function Experience() {
  return (
    <section aria-labelledby="about-experience-title" className="bg-background py-16 md:py-20">
      <div className={wrap}>
        <Heading
          id="about-experience-title"
          label="People at the centre of the journey"
          title="Putting Your Journey First"
          intro="Thoughtful planning brings together your addresses, the people travelling, luggage and the purpose of your trip—whether an appointment, a holiday or a celebration."
        />
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <Illustration image={GENERATED_SERVICE_IMAGES.wedding} />
          <ol className="space-y-8">
            {process.map(([Icon, title, text]) => (
              <li key={title} className="flex gap-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-pale text-primary">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <div>
                  <h3 className="text-xl font-bold">{title}</h3>
                  <p className="mt-2 leading-7 text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-6 text-muted-foreground">
          The journey planner currently creates an on-screen demo summary only. It does not send an
          enquiry, check availability, confirm a booking or take payment.
        </p>
        <div className="mt-6 text-center">
          <Plan />
        </div>
      </div>
    </section>
  );
}
const destinations = [
  {
    name: "Paris",
    photo: PHOTOS["dest-france"],
    slug: "paris-cdg-airport-transfer",
    label: "Charles de Gaulle Airport guide",
  },
  {
    name: "Amsterdam",
    photo: PHOTOS["dest-netherlands"],
    slug: "amsterdam-schiphol-airport-transfer",
    label: "Schiphol Airport guide",
  },
  {
    name: "Rome",
    photo: PHOTOS["dest-italy"],
    slug: "rome-fiumicino-airport-transfer",
    label: "Fiumicino Airport guide",
  },
];
function Destinations() {
  return (
    <section aria-labelledby="about-destinations-title" className="bg-card py-16 md:py-20">
      <div className={wrap}>
        <Heading
          id="about-destinations-title"
          label="DISCOVER EUROPE"
          title="Connecting Airports, Cities and Destinations"
          intro="Discover practical destination information and ideas for your itinerary. Our guides are travel resources, not confirmation of operational coverage or availability."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {destinations.map((d) => (
            <article key={d.name} className="overflow-hidden rounded-3xl border border-border">
              <img
                src={d.photo.src}
                alt={d.photo.alt}
                width={1200}
                height={800}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <Credit photo={d.photo} />
              <div className="p-6">
                <h3 className="text-2xl font-bold">{d.name}</h3>
                <Link
                  to="/airports/$slug/"
                  params={{ slug: d.slug }}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-primary"
                >
                  {d.label}
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/airports/" className={primary}>
            Explore Airport Guides
          </Link>
          <Link to="/countries/" className={outlined}>
            Explore European Countries
          </Link>
          <Link to="/services/city-to-city-transfers/" className={outlined}>
            City-to-City Travel
          </Link>
        </div>
      </div>
    </section>
  );
}
function Fleet() {
  return (
    <section
      aria-labelledby="about-fleet-title"
      className="bg-navy py-16 text-navy-foreground md:py-20"
    >
      <div className={wrap}>
        <Heading
          dark
          id="about-fleet-title"
          label="COMFORT FOR EVERY JOURNEY"
          title="Vehicles Suited to Your Travel Requirements"
          intro="Five established categories for individual travel and journeys together. Vehicle models are examples; suitability and local availability require confirmation."
        />
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FLEET_SHOWCASES.map((v) => (
            <li key={v.id} className="rounded-3xl border border-navy-foreground/15 px-6 pb-6">
              <img
                src={v.img}
                alt={v.alt}
                width={960}
                height={640}
                loading="lazy"
                className="aspect-[3/2] w-full object-contain"
              />
              <h3 className="text-xl font-bold">{v.category}</h3>
              <p className="mt-2 text-sm text-navy-foreground/80">{v.model}</p>
              <p className="mt-4 flex items-start gap-2 text-sm">
                <Users className="h-4 w-4 shrink-0 text-primary-bright" aria-hidden />
                {v.passengers}
              </p>
              <p className="mt-2 flex items-start gap-2 text-sm">
                <Luggage className="h-4 w-4 shrink-0 text-primary-bright" aria-hidden />
                {v.luggage}
              </p>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-7 max-w-3xl text-center text-sm leading-6 text-navy-foreground/75">
          Illustrative vehicles, not photographs of actual fleet operations. Luggage capacity
          depends on suitcase dimensions, passenger count and vehicle configuration.
        </p>
        <div className="mt-7 text-center">
          <Link to="/fleet/" className={primary}>
            Explore Our Fleet
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
const benefits = [
  [
    MapPin,
    "Private door-to-door transportation",
    "Consider the addresses that connect your itinerary, not just stations or terminals.",
  ],
  [
    CarFront,
    "Suitable vehicle options",
    "Compare categories around your party’s seating and travel requirements.",
  ],
  [
    Compass,
    "Personalised journey planning",
    "Prepare the details that matter to your intended itinerary.",
  ],
  [
    BriefcaseBusiness,
    "Business and leisure travel",
    "Plan around meetings, holidays and your onward destinations.",
  ],
  [
    Users,
    "Family and group transportation",
    "Account for everyone travelling and the luggage they bring.",
  ],
  [
    Sparkles,
    "Special-occasion journeys",
    "Think through pickup times, guest travel and return arrangements.",
  ],
  [
    Route,
    "European destination information",
    "Use existing guides as context, not an availability guarantee.",
  ],
  [
    Luggage,
    "Clear passenger and luggage guidance",
    "Use approved category figures, then confirm the actual configuration.",
  ],
] as const;
function Benefits() {
  return (
    <section aria-labelledby="about-benefits-title" className="bg-background py-16 md:py-20">
      <div className={wrap}>
        <Heading
          id="about-benefits-title"
          label="Why choose Europe Airport Taxi?"
          title="A Thoughtful Approach to Private Transportation"
          intro="Practical information and considered choices help you prepare a journey around your own requirements."
        />
        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(([Icon, title, text]) => (
            <div key={title}>
              <Icon className="h-7 w-7 text-primary" aria-hidden />
              <h3 className="mt-4 text-lg font-bold">{title}</h3>
              <p className="mt-3 leading-7 text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function Faq() {
  return (
    <section aria-labelledby="about-faq-title" className="bg-card py-16 md:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Heading
          id="about-faq-title"
          label="Your questions, answered"
          title="Frequently Asked Questions About Europe Airport Taxi"
          intro="Helpful answers about our service categories, destination resources and the current journey-planning experience."
        />
        <div className={`${styles["faq"]} mt-10 space-y-3`}>
          {ABOUT_FAQS.map((f, i) => (
            <details
              name="about-faq"
              key={f.q}
              open={i === 0}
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
      aria-labelledby="about-closing-title"
      className="relative isolate overflow-hidden bg-navy px-4 py-20 text-center text-navy-foreground sm:py-28"
    >
      <img
        src={ABOUT_CLOSING.src}
        alt={ABOUT_CLOSING.alt}
        width={1200}
        height={800}
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <Credit photo={ABOUT_CLOSING} />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/90 via-navy/85 to-navy/65"
        aria-hidden
      />
      <div className={wrap}>
        <p className="text-xs font-semibold uppercase tracking-[.2em] text-primary-bright">
          LET YOUR NEXT JOURNEY BEGIN
        </p>
        <h2
          id="about-closing-title"
          className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold sm:text-5xl"
        >
          Discover a More Personal Way to Travel
        </h2>
        <p className="mx-auto mt-5 max-w-2xl leading-7 text-navy-foreground/85">
          Explore our private transportation services, choose a suitable vehicle and plan your next
          journey across Europe.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Plan />
          <a href="#contact" className={outlined}>
            Contact Us
          </a>
        </div>
        <p className="mt-6 text-sm text-navy-foreground/80">
          Contact details have not yet been published; the contact area currently contains
          placeholders.
        </p>
        <Link
          to="/photo-credits/"
          className="mt-4 inline-flex min-h-11 items-center text-sm underline"
        >
          Photo credits and illustration details
        </Link>
      </div>
    </section>
  );
}
export function AboutPage() {
  return (
    <>
      <SiteHeader homepage={false} />
      <main id="main-content" className="text-navy">
        <Hero />
        <WhoWeAre />
        <Values />
        <Services />
        <Experience />
        <Destinations />
        <Fleet />
        <Benefits />
        <Faq />
        <Closing />
      </main>
      <SiteFooter homepage={false} />
    </>
  );
}

import { useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Check, ClipboardCheck } from "lucide-react";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/Closing";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Reveal } from "@/components/home/primitives";
import { hero, heroAlt } from "@/lib/casinoTaxi";
import { Planner } from "./Planner";
import { CasinoFleet } from "./CasinoFleet";
import { Comparison, Faq } from "./Details";
import { services, cities, benefits, steps, plan, checklist } from "./content";
import s from "./Casino.module.css";

function Scene({ image, alt, wide = false }: { image: string; alt: string; wide?: boolean }) {
  const path = "/images/casino/" + image;
  return (
    <img
      src={path + "-756.webp"}
      srcSet={path + "-378.webp 378w, " + path + "-756.webp 756w"}
      sizes={
        wide
          ? "(min-width:1024px) 580px, 100vw"
          : "(min-width:1024px) 355px, (min-width:640px) 50vw, 100vw"
      }
      alt={alt}
      width={756}
      height={504}
      loading="lazy"
      className="size-full object-cover"
    />
  );
}
function PlanLink() {
  return (
    <a className={s["button"]} href="#book">
      Plan Your Casino Taxi <ArrowRight size={17} aria-hidden />
    </a>
  );
}
function Hero() {
  return (
    <section className={s["hero"]}>
      <img
        src={hero}
        srcSet={"/images/casino/hero-960.webp 960w, " + hero + " 1920w"}
        sizes="100vw"
        alt={heroAlt}
        width={1920}
        height={750}
        fetchPriority="high"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <p className="text-xs font-bold tracking-[.14em] text-[#f3d498] sm:text-sm">
          PREMIUM TRANSPORTATION. PERSONALISED JOURNEYS.
        </p>
        <h1 className="mt-5 max-w-[16ch] text-[clamp(2.1rem,4.35vw,4.3rem)] font-bold leading-[1.06] tracking-tight text-balance">
          Casino Taxi Service Across Europe
        </h1>
        <p className="mt-5 max-w-lg text-xl font-medium text-[#f4dfb3] sm:text-2xl">
          Private Casino Transfers &amp; Luxury Chauffeur Transportation
        </p>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-white/95 sm:text-lg">
          Plan private transportation between your hotel, airport and chosen entertainment venue,
          with premium vehicle options and pre-arranged return journeys.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <PlanLink />
          <a
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#e4c992] bg-[#082f29]/60 px-4 py-2 font-semibold hover:bg-white/15"
            href="#fleet"
          >
            Explore Our Premium Fleet <ChevronDown size={17} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}

function Welcome() {
  return (
    <section className={s["wrap"] + " grid items-center gap-10 lg:grid-cols-2 lg:gap-16"}>
      <Reveal className="overflow-hidden rounded-3xl border border-[#cfaf70] p-2">
        <div className="overflow-hidden rounded-2xl">
          <Scene
            image="welcome"
            wide
            alt="A chauffeur welcoming two passengers beside a car at a stone entrance"
          />
        </div>
        <div className="flex items-center justify-between gap-3 p-4 text-sm font-semibold text-[#105044]">
          <span>Hotel or airport</span>
          <span className="h-px grow bg-[#c9a66a]" />
          <ArrowRight size={17} aria-hidden />
          <span>Venue entrance</span>
        </div>
      </Reveal>
      <Reveal className="space-y-5 leading-7 text-muted-foreground">
        <h2 className="text-3xl font-bold leading-tight text-navy sm:text-4xl">
          Private Casino Taxi Transfers for Comfortable Journeys
        </h2>
        <p>
          Our casino transfer service connects your hotel, airport or private address with the venue
          you choose. You can plan a single journey for yourself, a chauffeur pickup for two or a
          group transfer from several hotels.
        </p>
        <p>
          Start with the entrance you want to reach. A street address may lead to the front of a
          building while the vehicle drop-off is on another road. Share the entrance name with{" "}
          <a href="/" className={s["link"]}>
            Europe Airport Taxi
          </a>{" "}
          when requesting your quote.
        </p>
        <p>
          Compare premium cars and group vehicles using the passenger count and luggage for each
          leg. If you want a ride back, agree the collection point and return time before you
          travel.
        </p>
      </Reveal>
    </section>
  );
}
function Occasions() {
  return (
    <section className="bg-[#f8f6ef]">
      <div className={s["wrap"]}>
        <h2 className={s["title"]}>Private Casino Transportation Services</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, image, alt, text, href, link }, i) => (
            <Reveal
              key={title}
              delay={(i % 3) * 55}
              className="flex flex-col overflow-hidden rounded-3xl border bg-white shadow-sm"
            >
              <div className="aspect-[1.5] overflow-hidden">
                <Scene image={image} alt={alt} />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-3 flex-1 leading-7 text-muted-foreground">{text}</p>
                {href && (
                  <a
                    className="mt-5 inline-flex items-center gap-2 font-semibold text-primary"
                    href={href}
                  >
                    {link}
                    <ArrowRight size={16} aria-hidden />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Panorama({ evening = false }: { evening?: boolean }) {
  const base = "/images/casino/" + (evening ? "evening" : "sedan");
  return (
    <img
      width={1408}
      height={528}
      src={base + "-1408.webp"}
      srcSet={base + "-704.webp 704w, " + base + "-1408.webp 1408w"}
      sizes="100vw"
      loading="lazy"
      className={"size-full object-cover " + (evening ? "object-[78%_center]" : "object-center")}
      alt={
        evening
          ? "Black Mercedes outside an arched entrance with a green glass canopy at night"
          : "Black Mercedes S-Class at a palm-lined European hotel entrance"
      }
    />
  );
}
function Premium() {
  return (
    <section className="bg-[#073c34] text-white">
      <div className={s["wrap"]}>
        <h2 className={s["title"]}>Travel in Comfort with Premium Private Vehicles</h2>
        <Reveal className="overflow-hidden rounded-3xl">
          <Panorama />
        </Reveal>
        <div className="mt-9 grid gap-6 leading-7 text-white/90 md:grid-cols-2 md:gap-14">
          <p>
            For a quiet private journey, consider a luxury sedan. Tell us if you prefer extra rear
            legroom or need easy access at the kerb. For longer journeys, check the car’s luggage
            space as well as the passenger seats.
          </p>
          <p>
            Ask your hotel where professional chauffeurs can collect passengers and check the
            approach at the other end. If you need a stop to collect a companion, include it in your
            request. Agree any waiting charges and confirm the return ride separately.
          </p>
        </div>
      </div>
    </section>
  );
}
function Timeline() {
  return (
    <section id="timeline" className="scroll-mt-24 bg-[#faf8f1]">
      <div className={s["wrap"]}>
        <h2 className={s["title"]}>Plan Your Outbound and Return Transportation</h2>
        <p className="mx-auto -mt-4 mb-12 max-w-xl text-center text-muted-foreground">
          Illustrative itinerary only. Your route, pickup times and vehicle require separate
          confirmation.
        </p>
        <ol className={s["line"]}>
          {plan.map(({ icon: Icon, time, title, text }, i) => (
            <li key={time}>
              <Reveal delay={i * 55}>
                <Icon aria-hidden />
                <p className="text-xs font-bold uppercase tracking-widest text-[#755526]">
                  {i < 3 ? "Saturday" : "Sunday · next day"}
                </p>
                <time className="my-2 block text-3xl font-bold tabular-nums text-[#075245]">
                  {time}
                </time>
                <h3 className="text-lg font-bold leading-snug">{title}</h3>
                <p className="mt-2 leading-6 text-muted-foreground">{text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
function Guests() {
  return (
    <section
      id="guests"
      className={s["wrap"] + " grid items-center gap-10 lg:grid-cols-2 lg:gap-16"}
    >
      <Reveal className="space-y-5 leading-7 text-muted-foreground">
        <h2 className="text-3xl leading-tight font-bold text-navy sm:text-4xl">
          Private Casino Transfers for Individuals and Groups
        </h2>
        <p>
          A solo traveller with a cabin bag and a group arriving with full-size suitcases have
          different needs. For a group, list how many people and bags will board at each hotel.
          Choose a shared collection point where practical.
        </p>
        <p>
          A minivan may keep everyone together on the way out. If more people join for the return,
          compare a minibus with two cars. Ask whether a larger vehicle can reach the entrance and
          turn around.
        </p>
        <p>
          Use our{" "}
          <a className={s["link"]} href="/services/family-group-transfers/">
            Family &amp; Group Transfers
          </a>{" "}
          guide to check seating and luggage considerations. Agree the order of hotel drop-offs with
          the provider before setting out.
        </p>
      </Reveal>
      <Reveal className="overflow-hidden rounded-3xl">
        <Scene
          wide
          image="guests"
          alt="Black Mercedes V-Class by a limestone building with emerald awnings"
        />
      </Reveal>
    </section>
  );
}
function Checklist() {
  return (
    <section className="bg-[#073c34] text-white">
      <div className={s["wrap"] + " grid gap-10 lg:grid-cols-[2fr_3fr]"}>
        <div>
          <ClipboardCheck className="mb-5 size-10 text-[#f1d49e]" aria-hidden />
          <h2 className="text-3xl font-bold sm:text-4xl">
            How to Arrange Your Casino Taxi Transfer
          </h2>
          <p className="mt-5 leading-7">
            Keep your arrival and return instructions together. Confirm every arrangement in advance
            with the transport provider, especially if the return starts at a different entrance.
          </p>
          <p className="mt-5 leading-7">
            For a separate evening with several venues, see our{" "}
            <a
              href="/services/night-party-taxi-service/"
              className="font-semibold text-[#ffe3ab] underline"
            >
              Night Party Taxi Service
            </a>
            .
          </p>
        </div>
        <ul className="divide-y divide-white/20">
          {checklist.map((t) => (
            <li key={t} className="flex items-start gap-3 py-3">
              <Check aria-hidden className="shrink-0 text-[#f1d49e]" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
function Places() {
  return (
    <section className="bg-[#edf9f6]">
      <div className={s["wrap"]}>
        <h2 className={s["title"]}>Plan Private Casino Transportation Across Europe</h2>
        <p className="mx-auto -mt-4 mb-10 max-w-2xl text-center text-muted-foreground">
          Use these city examples to plan your route. Check local service and vehicle availability
          for your dates. For journeys beyond the city, see{" "}
          <a className={s["link"]} href="/services/city-to-city-transfers/">
            city-to-city transfers
          </a>
          .
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cities.map(({ city, slug, alt, src, text }) => (
            <article key={city} className={s["city"]}>
              <img
                src={src}
                alt={alt}
                loading="lazy"
                width={840}
                height={504}
                className="absolute inset-0 -z-20 size-full object-cover"
              />
              <h3 className="mt-28 text-2xl font-bold">{city}</h3>
              <p className="my-3 leading-relaxed">{text}</p>
              <a
                href={"/airports/" + slug + "-airport-transfer/"}
                className="inline-flex items-center gap-1 text-sm font-bold text-primary-bright"
              >
                {city} airport guide <ArrowUpRight aria-hidden size={16} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
function Benefits() {
  return (
    <section className={s["wrap"]}>
      <h2 className={s["title"]}>Why Choose Our Casino Taxi Service?</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map(({ title, text, icon: Icon }) => (
          <Reveal key={title} className="rounded-3xl border bg-white p-7 shadow-sm">
            <Icon
              aria-hidden
              className="mb-5 size-14 rounded-full bg-[#fff9ed] ring-1 ring-[#d8b36a] p-3 text-primary"
            />
            <h3 className="text-xl font-bold">{title}</h3>
            <p className="mt-3 leading-7 text-muted-foreground">{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
function Closing() {
  return (
    <section className="relative isolate bg-navy text-white">
      <div className="absolute inset-0 -z-20">
        <Panorama evening />
      </div>
      <div className="absolute inset-0 -z-10 bg-navy/75 lg:bg-linear-to-r lg:from-navy lg:via-navy/95 lg:to-transparent lg:bg-transparent" />
      <div className={s["wrap"]}>
        <h2 className="max-w-lg text-4xl font-bold tracking-tight sm:text-5xl">
          Your Private Journey, Planned Around You
        </h2>
        <p className="my-6 max-w-md text-lg">
          Plan your private casino taxi transfer with premium vehicle options, convenient collection
          points and pre-arranged return transportation.
        </p>
        <PlanLink />
      </div>
      <a
        href="/photo-credits/#casino-taxi-service-title"
        className="absolute right-4 bottom-3 rounded-full bg-navy/75 px-3 py-2 text-xs text-white underline underline-offset-4"
      >
        Photo credits
      </a>
    </section>
  );
}
export function CasinoPage() {
  const [vehicle, choose] = useState("Any suitable vehicle");
  return (
    <>
      <SiteHeader homepage={false} />
      <main id="main-content" tabIndex={-1} className={s["page"]}>
        <Hero />
        <Planner vehicle={vehicle} choose={choose} />
        <Welcome />
        <Occasions />
        <Premium />
        <Timeline />
        <Guests />
        <Places />
        <CasinoFleet choose={choose} />
        <Benefits />
        <Checklist />
        <div className="bg-[#edf9f6]">
          <Comparison />
        </div>
        <HowItWorks heading="How It Works" steps={steps} />
        <Faq />
        <nav
          aria-label="Further journey planning"
          className="mx-auto flex max-w-4xl flex-wrap justify-center gap-x-7 gap-y-4 px-5 pb-14 font-semibold text-primary"
        >
          <a href="/services/">All services</a>
          <a href="/about/">About us</a>
          <a href="/contact/">Contact us</a>
          <a href="/book-now/">Book Now planner</a>
        </nav>
        <Closing />
      </main>
      <SiteFooter homepage={false} />
    </>
  );
}

import { useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Check, Moon, ClipboardCheck } from "lucide-react";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/Closing";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Reveal } from "@/components/home/primitives";
import { hero, heroAlt } from "@/lib/nightParty";
import { Planner } from "./Planner";
import { NightFleet } from "./NightFleet";
import { Comparison, Faq } from "./Details";
import { services, cities, benefits, steps, plan, checklist } from "./content";
import s from "./Night.module.css";

function Scene({ image, alt, wide = false }: { image: string; alt: string; wide?: boolean }) {
  const path = "/images/night/" + image;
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
      Plan Your Night Party Taxi <ArrowRight size={17} aria-hidden />
    </a>
  );
}
function Hero() {
  return (
    <section className={s["hero"]}>
      <img
        src={hero}
        srcSet={"/images/night/hero-960.webp 960w, " + hero + " 1920w"}
        sizes="100vw"
        alt={heroAlt}
        width={1920}
        height={750}
        fetchPriority="high"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <p className="text-xs font-bold tracking-[.14em] text-primary-bright sm:text-sm">
          ENJOY YOUR NIGHT. PLAN YOUR JOURNEY.
        </p>
        <h1 className="mt-5 max-w-[16ch] text-[clamp(2.1rem,4.35vw,4.3rem)] font-bold leading-[1.06] tracking-tight text-balance">
          Night Party Taxi Service Across Europe
        </h1>
        <p className="mt-5 max-w-lg text-xl font-medium text-[#b4caff] sm:text-2xl">
          Private Nightlife, Event &amp; Group Transportation
        </p>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-white/95 sm:text-lg">
          Plan private transportation for your evening celebrations, nightclub visits, concerts and
          special events, with premium vehicle options and pre-arranged return journeys.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <PlanLink />
          <a
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#a9baff] bg-indigo-500/15 px-4 py-2 font-semibold hover:bg-white/15"
            href="#fleet"
          >
            Explore Our Party Vehicles <ChevronDown size={17} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}

function Welcome() {
  return (
    <section className={s["wrap"] + " grid items-center gap-10 lg:grid-cols-2 lg:gap-16"}>
      <Reveal className="space-y-5 leading-7 text-muted-foreground">
        <Moon aria-hidden className="text-indigo-600" />
        <h2 className="text-3xl font-bold leading-tight text-navy sm:text-4xl">
          Private Taxi Transportation for Your Night Out
        </h2>
        <p>
          A private night party taxi service connects your hotel, dinner reservation, evening event
          and final stop. Choose a car for two or compare larger vehicles if friends are joining
          along the way.
        </p>
        <p>
          Start with the time you need to be inside the venue. A restaurant may have a door on the
          street, while a concert entrance could be a walk from the nearest drop-off. Include that
          walk when you set your hotel pickup time.
        </p>
        <p>
          Give{" "}
          <a href="/" className={s["link"]}>
            Europe Airport Taxi
          </a>{" "}
          the order of your stops and the number of people on each leg. For nightclub
          transportation, arrange the ride back before you leave and confirm where the driver can
          collect you.
        </p>
      </Reveal>
      <Reveal className="relative">
        <div className="overflow-hidden rounded-3xl shadow-xl shadow-indigo-900/15">
          <Scene
            image="welcome"
            wide
            alt="Chauffeur greeting a couple by an open car door outside an illuminated evening venue"
          />
        </div>
        <a
          className="absolute -bottom-5 left-4 inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white"
          href="#timeline"
        >
          <Moon size={17} aria-hidden className="text-primary-bright" />
          See a night out, step by step
        </a>
      </Reveal>
    </section>
  );
}
function Occasions() {
  return (
    <section className="bg-[#f1f5ff]">
      <div className={s["wrap"]}>
        <h2 className={s["title"]}>Private Party Transfers for Every Night Out</h2>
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
  const base = "/images/night/" + (evening ? "evening" : "sedan");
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
          ? "Friends meeting a chauffeur outside a violet-lit venue at night"
          : "Black Mercedes S-Class reflected in wet paving outside a floodlit opera house"
      }
    />
  );
}
function Evening() {
  return (
    <section className="bg-[#071329] text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-5 py-14 md:grid-cols-2 md:gap-14">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Enjoy Your Evening with Private Transportation
        </h2>
        <div className="space-y-4 leading-7 text-white/85">
          <p>
            Prefer a quiet car between dinner and the show? Request a luxury sedan and give one
            person in your group responsibility for coordinating pickups. Agree the meeting point at
            each venue, including the last one.
          </p>
          <p>
            If dinner runs late or you want another stop, contact the provider before changing
            plans. Check whether the vehicle can wait, what it would cost and whether the return
            time still works. For several stops, compare{" "}
            <a
              className="font-bold text-primary-bright underline"
              href="/services/hourly-chauffeur/"
            >
              hourly chauffeur hire
            </a>
            .
          </p>
        </div>
      </div>
      <Reveal className="mx-auto max-w-[1920px]">
        <Panorama />
      </Reveal>
    </section>
  );
}
function Timeline() {
  return (
    <section id="timeline" className={s["timeline"]}>
      <div className={s["wrap"]}>
        <h2 className={s["title"]}>Plan Your Night from Pickup to Return</h2>
        <p className="mx-auto -mt-4 mb-10 max-w-xl text-center text-white/85">
          This example shows one possible night out. Times are illustrative and all journeys require
          advance confirmation.
        </p>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {plan.map(({ icon: Icon, time, title, text }, i) => (
            <li key={time}>
              <Reveal delay={(i % 3) * 70} className={s["stop"] ?? ""}>
                <div className="flex items-center justify-between gap-3">
                  <Icon aria-hidden size={25} />
                  <span className="text-xs font-semibold tracking-widest uppercase">
                    {i < 4 ? "Saturday" : "Sunday · next day"}
                  </span>
                </div>
                <time className="mt-6 block text-4xl font-bold text-white tabular-nums">
                  {time}
                </time>
                <h3 className="mt-3 text-lg font-bold text-white">{title}</h3>
                <p className="mt-2 leading-6 text-white/80">{text}</p>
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
      <Reveal className="overflow-hidden rounded-3xl">
        <Scene
          wide
          image="guests"
          alt="Black Mercedes Sprinter minibus under a concert hall canopy at night"
        />
      </Reveal>
      <Reveal className="space-y-5 leading-7 text-muted-foreground">
        <h2 className="text-3xl leading-tight font-bold text-navy sm:text-4xl">
          Keep Your Group Travelling Together
        </h2>
        <p>
          For group party transportation, count everyone travelling from each hotel. If six friends
          leave together and three more join after dinner, plan the return for nine. A minivan that
          works earlier in the evening may be too small for the ride back.
        </p>
        <p>
          Compare one shared pickup with separate hotel collections. Ask whether a minibus can reach
          the venue and where everyone should meet if the main entrance is closed to traffic.
        </p>
        <p>
          Check seats, luggage and equipment against the{" "}
          <a className={s["link"]} href="/services/family-group-transfers/">
            Family &amp; Group Transfers
          </a>{" "}
          guide. If some friends plan to leave early, arrange their departure separately.
        </p>
      </Reveal>
    </section>
  );
}
function Checklist() {
  return (
    <section className="bg-[#eef9f7]">
      <div className={s["wrap"] + " grid gap-10 lg:grid-cols-[2fr_3fr]"}>
        <div>
          <ClipboardCheck className="mb-5 size-10 text-primary" aria-hidden />
          <h2 className="text-3xl font-bold sm:text-4xl">
            How to Plan Your Night Out Transportation
          </h2>
          <p className="mt-5 leading-7">
            Arrange your ride back before the event. If you drink alcohol, do not drive. Share the
            confirmed return details with your group before you set off.
          </p>
          <p className="mt-4 leading-7">
            Confirm all arrangements in advance, including any separate pickup for friends leaving
            early.
          </p>
        </div>
        <ul className="divide-y divide-teal-900/15">
          {checklist.map((t) => (
            <li key={t} className="flex items-start gap-3 py-3">
              <Check aria-hidden className="shrink-0 text-primary" />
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
        <h2 className={s["title"]}>Plan Your Night Out Across Europe</h2>
        <p className="mx-auto -mt-4 mb-10 max-w-2xl text-center text-muted-foreground">
          Flying in for an event? Start with our{" "}
          <a href="/airports/" className={s["link"]}>
            airport guides
          </a>
          . These ideas are for planning. Check evening service and return availability for your
          route and date.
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
      <h2 className={s["title"]}>Why Choose Our Night Party Taxi Service?</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map(({ title, text, icon: Icon }) => (
          <Reveal key={title} className="rounded-3xl border bg-white p-7 shadow-sm">
            <Icon aria-hidden className="mb-5 size-14 rounded-full bg-[#eef2ff] p-3 text-primary" />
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
          Make Your Night Out a Journey to Remember
        </h2>
        <p className="my-6 max-w-md text-lg">
          Plan your private party taxi, group transportation and return journey with vehicle options
          suited to your evening plans.
        </p>
        <PlanLink />
      </div>
      <a
        href="/photo-credits/#night-party-taxi-service-title"
        className="absolute right-4 bottom-3 rounded-full bg-navy/75 px-3 py-2 text-xs text-white underline underline-offset-4"
      >
        Photo credits
      </a>
    </section>
  );
}
export function NightPage() {
  const [vehicle, choose] = useState("Any suitable vehicle");
  return (
    <>
      <SiteHeader homepage={false} />
      <main id="main-content" tabIndex={-1} className={s["page"]}>
        <Hero />
        <Planner vehicle={vehicle} choose={choose} />
        <Welcome />
        <Occasions />
        <Evening />
        <Timeline />
        <Guests />
        <Places />
        <NightFleet choose={choose} />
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

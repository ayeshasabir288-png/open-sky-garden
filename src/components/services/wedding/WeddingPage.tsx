import { useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Check, Heart, ClipboardCheck } from "lucide-react";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/Closing";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Reveal } from "@/components/home/primitives";
import { hero, heroAlt } from "@/lib/weddingTaxi";
import { Planner } from "./Planner";
import { WeddingFleet } from "./WeddingFleet";
import { Comparison, Faq } from "./Details";
import { services, cities, benefits, steps, plan, checklist } from "./content";
import s from "./Wedding.module.css";

function Scene({ image, alt, wide = false }: { image: string; alt: string; wide?: boolean }) {
  const path = "/images/wedding/" + image;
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
      Plan Your Wedding Taxi <ArrowRight size={17} aria-hidden />
    </a>
  );
}
function Hero() {
  return (
    <section className={s["hero"]}>
      <img
        src={hero}
        srcSet={"/images/wedding/hero-960.webp 960w, " + hero + " 1920w"}
        sizes="100vw"
        alt={heroAlt}
        width={1920}
        height={750}
        fetchPriority="high"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <p className="text-xs font-bold tracking-[.14em] text-[#f6d7a7] sm:text-sm">
          YOUR SPECIAL DAY. AN EXCEPTIONAL JOURNEY.
        </p>
        <h1 className="mt-5 max-w-[16ch] text-[clamp(2.1rem,4.35vw,4.3rem)] font-bold leading-[1.06] tracking-tight text-balance">
          Wedding Taxi Service Across Europe
        </h1>
        <p className="mt-5 max-w-lg text-xl font-medium text-[#ffe3b8] italic sm:text-2xl">
          Elegant Wedding Cars &amp; Private Guest Transfers
        </p>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-white/95 sm:text-lg">
          Plan elegant wedding taxi transportation for your special day, from bridal party arrivals
          to wedding guest transfers and journeys between ceremony and reception venues.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <PlanLink />
          <a
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/60 px-4 py-2 font-semibold hover:bg-white/15"
            href="#fleet"
          >
            Explore Our Wedding Vehicles <ChevronDown size={17} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}

function Welcome() {
  return (
    <section className={s["wrap"] + " grid items-center gap-12 lg:grid-cols-2 lg:gap-20"}>
      <Reveal className="rounded-t-[6rem] rounded-b-3xl border border-[#ceb184] p-2">
        <div className="overflow-hidden rounded-t-[5.6rem] rounded-b-2xl">
          <Scene
            image="welcome"
            wide
            alt="Chauffeur opening a black Mercedes passenger door for a bride holding white roses"
          />
        </div>
      </Reveal>
      <Reveal className="space-y-5 leading-7 text-muted-foreground">
        <Heart aria-hidden className="text-[#98713e]" />
        <h2 className="text-3xl font-bold leading-tight text-navy sm:text-4xl">
          Elegant Wedding Taxi Services for Your Special Day
        </h2>
        <p>
          A private wedding taxi service connects the places where your day unfolds. You might leave
          from separate hotels, meet at the ceremony and share your first quiet journey as newlyweds
          on the way to dinner.
        </p>
        <p>
          Start with the moment you want to walk down the aisle. Work backwards with your wedding
          planner to set the groom’s arrival, the bridal pickup and the last guest drop-off. If you
          want to arrive unseen, ask the venue for a second entrance.
        </p>
        <p>
          For a destination wedding, give{" "}
          <a href="/" className={s["link"]}>
            Europe Airport Taxi
          </a>{" "}
          your flight and hotel plans alongside the wedding schedule. Ask for separate timings for
          luxury wedding cars and guest transfers, then confirm the complete itinerary in advance.
        </p>
      </Reveal>
    </section>
  );
}
function Occasions() {
  return (
    <section className="bg-[#faf6ee]">
      <div className={s["wrap"]}>
        <h2 className={s["title"]}>Wedding Transportation for Every Part of Your Celebration</h2>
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
  const base = "/images/wedding/" + (evening ? "evening" : "sedan");
  return (
    <img
      width={1408}
      height={528}
      src={base + "-1408.webp"}
      srcSet={base + "-704.webp 704w, " + base + "-1408.webp 1408w"}
      sizes="100vw"
      loading="lazy"
      className={"size-full object-cover " + (evening ? "object-[82%_center]" : "rounded-3xl")}
      alt={
        evening
          ? "Newlyweds beside a black Mercedes in a courtyard lit by strings of lights"
          : "Black Mercedes S-Class outside a villa decorated with white roses"
      }
    />
  );
}
function Bridal() {
  return (
    <section className="bg-navy text-white">
      <div className={s["wrap"]}>
        <h2 className={s["title"]}>Arrive in Style with Our Luxury Wedding Cars</h2>
        <Reveal>
          <Panorama />
        </Reveal>
        <div className="mt-10 grid gap-6 leading-7 text-white/90 md:grid-cols-2 md:gap-14">
          <p>
            For wedding car hire, picture the moment you step out. A Mercedes S-Class is one option
            for a couple who would like a spacious rear seat. Tell us how many people will ride with
            the bride and whether a wide skirt or long train needs extra room.
          </p>
          <p>
            Ask your wedding planner to check where the car can pause for photographs without
            blocking the entrance. Agree the arrival time and share any ribbon or floral ideas in
            advance. Confirm the vehicle, permission to decorate it and any additional costs in
            writing.
          </p>
        </div>
      </div>
    </section>
  );
}
function Timeline() {
  return (
    <section className="bg-[#fffaf2]">
      <div className={s["wrap"]}>
        <h2 className={s["title"]}>Plan Every Moment of Your Wedding Journey</h2>
        <p className="mb-12 text-center">
          Illustrative itinerary only. Your times and journeys need separate confirmation.
        </p>
        <ol className={s["path"]}>
          {plan.map(({ icon: Icon, time, title, text }, i) => (
            <li key={time}>
              <Icon aria-hidden />
              <Reveal delay={(i % 2) * 80}>
                <time className="text-2xl font-bold text-primary">{time}</time>
                <h3 className="mt-1 text-xl font-bold">{title}</h3>
                <p className="mt-2 leading-7 text-muted-foreground">{text}</p>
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
          Comfortable Wedding Taxi Transfers for Your Guests
        </h2>
        <p>
          For wedding guest transfers, make a passenger list for each hotel. A minivan may suit one
          family, while a minibus can bring several groups together. Check access to narrow
          entrances and ask the venue where a larger vehicle can turn.
        </p>
        <p>
          For international guests, start with our{" "}
          <a className={s["link"]} href="/airports/">
            airport guides
          </a>
          . Allow time to collect luggage and check in. For families, confirm child-seat requests
          and pushchair space using the{" "}
          <a className={s["link"]} href="/services/family-group-transfers/">
            Family &amp; Group Transfers
          </a>{" "}
          guide.
        </p>
        <p>
          Count everyone again for the return. A guest staying overnight at the venue might need a
          seat on the way out but no ride back.
        </p>
      </Reveal>
      <Reveal className="overflow-hidden rounded-3xl rounded-tr-[6rem]">
        <Scene
          wide
          image="guests"
          alt="Black Mercedes V-Class parked by a flower arch at a stone villa"
        />
      </Reveal>
    </section>
  );
}
function Checklist() {
  return (
    <section className="bg-[#fff9ef]">
      <div className={s["wrap"] + " grid gap-10 lg:grid-cols-[2fr_3fr]"}>
        <div>
          <ClipboardCheck className="mb-5 size-10 text-primary" aria-hidden />
          <h2 className="text-3xl font-bold sm:text-4xl">
            How to Plan Your Wedding Taxi Transportation
          </h2>
          <p className="mt-5 leading-7">
            Keep one copy of the itinerary for your venue, your planner and the person coordinating
            guest departures. Confirm each arrangement with the provider in advance.
          </p>
        </div>
        <ul className="divide-y divide-[#e7d7bc]">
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
        <h2 className={s["title"]}>Destination Wedding Taxi Services Across Europe</h2>
        <p className="mx-auto -mt-4 mb-10 max-w-2xl text-center text-muted-foreground">
          Use these airport guides to plan possible routes. Check local coverage, dates and vehicle
          access for your chosen venue before booking.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cities.map(({ city, country, slug, alt, src, text }) => (
            <article key={city} className={s["city"]}>
              <img
                src={src}
                alt={alt}
                loading="lazy"
                width={840}
                height={504}
                className="absolute inset-0 -z-20 size-full object-cover"
              />
              <h3 className="mt-16 text-2xl font-bold">{country}</h3>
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
      <h2 className={s["title"]}>Why Choose Our Wedding Taxi Service?</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map(({ title, text, icon: Icon }) => (
          <Reveal key={title} className="rounded-3xl border bg-white p-7 shadow-sm">
            <Icon aria-hidden className="mb-5 size-14 rounded-full bg-[#fcf2e3] p-3 text-primary" />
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
          Make Your Wedding Journey as Special as Your Day
        </h2>
        <p className="my-6 max-w-md text-lg">
          Plan your wedding taxi service with elegant vehicle options for your bridal party, wedding
          guests and every important moment of your celebration.
        </p>
        <PlanLink />
      </div>
      <a
        href="/photo-credits/#wedding-taxi-service-title"
        className="absolute right-4 bottom-3 rounded-full bg-navy/75 px-3 py-2 text-xs text-white underline underline-offset-4"
      >
        Photo credits
      </a>
    </section>
  );
}
export function WeddingPage() {
  const [vehicle, choose] = useState("Any suitable vehicle");
  return (
    <>
      <SiteHeader homepage={false} />
      <main id="main-content" tabIndex={-1} className={s["page"]}>
        <Hero />
        <Planner vehicle={vehicle} choose={choose} />
        <Welcome />
        <Occasions />
        <Bridal />
        <Timeline />
        <Guests />
        <Places />
        <WeddingFleet choose={choose} />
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

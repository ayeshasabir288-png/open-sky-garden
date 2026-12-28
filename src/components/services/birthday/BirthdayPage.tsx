import { useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Check, ClipboardCheck } from "lucide-react";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/Closing";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Reveal } from "@/components/home/primitives";
import { hero, heroAlt } from "@/lib/birthdayTaxi";
import { Planner } from "./Planner";
import { BirthdayFleet } from "./BirthdayFleet";
import { Comparison, Faq } from "./Details";
import { services, cities, benefits, steps, plan, checklist } from "./content";
import s from "./Birthday.module.css";

function Scene({ image, alt, wide = false }: { image: string; alt: string; wide?: boolean }) {
  const path = "/images/birthday/" + image;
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
      Plan Your Birthday Taxi <ArrowRight size={17} aria-hidden />
    </a>
  );
}
function Hero() {
  return (
    <section className={s["hero"]}>
      <img
        src={hero}
        srcSet={"/images/birthday/hero-960.webp 960w, " + hero + " 1920w"}
        sizes="100vw"
        alt={heroAlt}
        width={1920}
        height={750}
        fetchPriority="high"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <p className="text-xs font-bold tracking-[.14em] text-[#f3d498] sm:text-sm">
          YOUR CELEBRATION. YOUR SPECIAL JOURNEY.
        </p>
        <h1 className="mt-5 max-w-[16ch] text-[clamp(2.1rem,4.35vw,4.3rem)] font-bold leading-[1.06] tracking-tight text-balance">
          Birthday Taxi Service Across Europe
        </h1>
        <p className="mt-5 max-w-lg text-xl font-medium text-[#f4dfb3] sm:text-2xl">
          Private Birthday Transfers &amp; Luxury Celebration Transportation
        </p>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-white/95 sm:text-lg">
          Make your birthday journey part of the celebration with private taxi transfers, premium
          cars and spacious vehicles for family, friends and special occasions.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <PlanLink />
          <a
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#e4c992] bg-navy/60 px-4 py-2 font-semibold hover:bg-white/15"
            href="#fleet"
          >
            Explore Our Celebration Vehicles <ChevronDown size={17} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}

function Welcome() {
  return (
    <section className={s["wrap"] + " grid items-center gap-10 lg:grid-cols-2 lg:gap-16"}>
      <Reveal className="overflow-hidden rounded-t-[9rem] rounded-b-3xl border border-[#cfaf70] p-2 bg-[#fff3ec] lg:-rotate-2">
        <div className="overflow-hidden rounded-2xl">
          <Scene
            image="welcome"
            wide
            alt="Chauffeur greeting two women with a wrapped birthday gift beside a black V-Class"
          />
        </div>
      </Reveal>
      <Reveal className="space-y-5 leading-7 text-muted-foreground">
        <h2 className="text-3xl font-bold leading-tight text-navy sm:text-4xl">
          Private Birthday Taxi Services for Every Celebration
        </h2>
        <p>
          A birthday taxi service is a private ride to your celebration, home afterwards or both.
          With{" "}
          <a href="/" className={s["link"]}>
            Europe Airport Taxi
          </a>
          , you can plan a quiet restaurant arrival for two, a minivan for a children’s party or a
          milestone lunch with the whole family.
        </p>
        <p>
          Start with the moment everyone needs to be there. For an adult birthday dinner that might
          be the table reservation. For a surprise party, allow guests time to put away coats and
          gather before the last car arrives.
        </p>
        <p>
          Choose a premium vehicle around the people and things travelling together. A group that
          fits comfortably on the way out may need extra space for gifts on a pre-arranged return.
        </p>
      </Reveal>
    </section>
  );
}
function Occasions() {
  return (
    <section className="bg-[#fff6f1]">
      <div className={s["wrap"]}>
        <h2 className={s["title"]}>Birthday Taxi Transfers for Every Special Occasion</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, image, alt, text, href, link }, i) => (
            <Reveal key={title} delay={(i % 3) * 55} className={s["occasion"] ?? ""}>
              <div className="aspect-[1.5] overflow-hidden lg:aspect-auto lg:min-h-56">
                <Scene image={image} alt={alt} />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span aria-hidden className="text-[#a24335] font-bold text-sm tracking-[.2em] mb-2">
                  0{i + 1}
                </span>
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
  const base = "/images/birthday/" + (evening ? "evening" : "sedan");
  return (
    <img
      width={756}
      height={504}
      src={base + "-756.webp"}
      srcSet={base + "-378.webp 378w, " + base + "-756.webp 756w"}
      sizes="100vw"
      loading="lazy"
      className={"size-full object-cover " + (evening ? "object-[78%_center]" : "object-center")}
      alt={
        evening
          ? "Guests with presents beside a black sedan at a birthday reception under string lights"
          : "Black Mercedes S-Class beside a pink villa decorated with birthday balloons"
      }
    />
  );
}
function Premium() {
  return (
    <section className="bg-navy text-white">
      <div className={s["wrap"] + " grid items-center lg:grid-cols-[5fr_4fr] gap-10"}>
        <Reveal className="overflow-hidden rounded-3xl lg:rounded-tr-[10rem]">
          <Panorama />
        </Reveal>
        <div className="space-y-5 leading-7">
          <p className="font-semibold tracking-widest uppercase text-[#ffbcaa] text-xs">
            The guest of honour
          </p>
          <h2 className="text-3xl font-bold sm:text-4xl">
            Make Your Birthday Journey Extra Special
          </h2>
          <p>
            For a surprise, give the driver a contact who can step away from the table. Agree where
            the car should wait out of sight and who will signal when it’s time to pull up.
          </p>
          <p>
            A Mercedes S-Class is one option for a comfortable private ride. Check the restaurant
            driveway and allow time for a photograph where stopping is permitted. If a birthday and
            a wedding share a weekend, keep the{" "}
            <a className="text-[#ffe3ab] underline" href="/services/wedding-taxi-service/">
              wedding transfers
            </a>{" "}
            on a separate schedule.
          </p>
          <p>
            Request decorations or other extras in advance. Confirm what’s allowed, who supplies it
            and any cost before making plans.
          </p>
        </div>
      </div>
    </section>
  );
}
function Timeline() {
  return (
    <section id="timeline" className="scroll-mt-24 bg-[#fff5ef]">
      <div className={s["wrap"]}>
        <h2 className={s["title"]}>Plan Every Moment of Your Birthday Celebration</h2>
        <p className="mx-auto -mt-4 mb-12 max-w-xl text-center text-muted-foreground">
          Illustrative itinerary only. This example is not a confirmed birthday package.
        </p>
        <ol className={s["line"]}>
          {plan.map(({ icon: Icon, time, title, text }, i) => (
            <li key={time}>
              <Reveal delay={i * 55}>
                <Icon aria-hidden />
                <p className="text-xs font-bold uppercase tracking-widest text-[#755526]">
                  {i < 5 ? "Saturday" : "Sunday · next day"}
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
          Comfortable Birthday Transfers for Families and Children
        </h2>
        <p>
          Count every adult, child and baby, including anyone joining after the first stop. For
          private birthday party transfers, tell the provider how many infant seats, child seats or
          boosters you need on each leg.
        </p>
        <p>
          Requirements vary by jurisdiction. Confirm the appropriate restraints for each child and
          vehicle, who supplies and fits them, availability and any charges. See{" "}
          <a className={s["link"]} href="/services/family-group-transfers/">
            Family &amp; Group Transfers
          </a>{" "}
          for more planning help.
        </p>
        <p>
          Measure the folded pushchair and cake box. Allow space for decorations and gifts without
          using passenger seats. Ask one adult at each pickup to check who’s joining and what needs
          to go in the boot.
        </p>
      </Reveal>
      <Reveal className="overflow-hidden rounded-3xl">
        <Scene
          wide
          image="guests"
          alt="Family carrying birthday presents past a black Mercedes V-Class at a garden venue"
        />
      </Reveal>
    </section>
  );
}
function Checklist() {
  return (
    <section className="bg-navy text-white">
      <div className={s["wrap"] + " grid gap-10 lg:grid-cols-[2fr_3fr]"}>
        <div>
          <ClipboardCheck className="mb-5 size-10 text-[#f1d49e]" aria-hidden />
          <h2 className="text-3xl font-bold sm:text-4xl">
            How to Arrange Your Birthday Taxi Service
          </h2>
          <p className="mt-5 leading-7">
            For birthday taxi hire, keep a short list of what you’ve agreed. Check special
            arrangements with the provider in advance, including who can authorise a change on the
            day.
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
        <h2 className={s["title"]}>Plan Your Birthday Transportation Across Europe</h2>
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
      <h2 className={s["title"]}>Why Choose Our Birthday Taxi Service?</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map(({ title, text, icon: Icon }) => (
          <Reveal key={title} className="rounded-3xl border bg-white p-7 shadow-sm">
            <Icon
              aria-hidden
              className="mb-5 size-14 rounded-full bg-[#ffede5] ring-1 ring-[#d8b36a] p-3 text-primary"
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
          Make Your Birthday Journey Part of the Celebration
        </h2>
        <p className="my-6 max-w-md text-lg">
          Plan your private birthday taxi service with premium vehicles for family, friends and
          every important moment of your special day.
        </p>
        <PlanLink />
      </div>
      <a
        href="/photo-credits/#birthday-taxi-service-title"
        className="absolute right-4 bottom-3 rounded-full bg-navy/75 px-3 py-2 text-xs text-white underline underline-offset-4"
      >
        Photo credits
      </a>
    </section>
  );
}
export function BirthdayPage() {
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
        <BirthdayFleet choose={choose} />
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

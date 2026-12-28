import { useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/Closing";
import { Fleet } from "@/components/home/FleetCarousel";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Reveal } from "@/components/home/primitives";
import { hero, heroAlt } from "@/lib/businessChauffeur";
import { Planner } from "./Planner";
import { Comparison, Faq } from "./Details";
import { services, cities, benefits, steps, labels, schedule } from "./content";
import s from "./Business.module.css";

function Photo({ name, alt, wide = false }: { name: string; alt: string; wide?: boolean }) {
  const path = "/images/business/" + name;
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
function Plan() {
  return (
    <a className={s["button"]} href="#book">
      Plan Your Business Journey <ArrowRight size={17} aria-hidden />
    </a>
  );
}
function Hero() {
  return (
    <section className={s["hero"]}>
      <img
        src={hero}
        srcSet={"/images/business/hero-960.webp 960w, " + hero + " 1920w"}
        sizes="100vw"
        alt={heroAlt}
        width={1920}
        height={750}
        fetchPriority="high"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <p className="text-xs font-bold tracking-[.14em] text-primary-bright sm:text-sm">
          PROFESSIONAL TRAVEL. EXECUTIVE COMFORT.
        </p>
        <h1 className="mt-5 max-w-[17ch] text-[clamp(2.15rem,4.1vw,4.1rem)] font-bold leading-[1.06] tracking-tight">
          Business &amp; Executive Chauffeur Service{" "}
          <span className="whitespace-nowrap">in Europe</span>
        </h1>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-white/90 sm:text-lg">
          Plan professional chauffeur-driven transportation for business meetings, corporate events,
          executive guests and international business travel with premium vehicle options.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Plan />
          <a
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/60 px-5 font-semibold hover:bg-white/15"
            href="#fleet"
          >
            Explore Executive Vehicles <ChevronDown size={17} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
function Introduction() {
  return (
    <section className={s["wrap"] + " grid items-center gap-10 lg:grid-cols-2 lg:gap-16"}>
      <Reveal className="overflow-hidden rounded-3xl lg:h-[425px]">
        <Photo
          name="welcome"
          alt="Chauffeur greeting an executive outside a glass office entrance"
          wide
        />
      </Reveal>
      <Reveal className="space-y-5 leading-7 text-muted-foreground">
        <h2 className="text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl">
          Professional Chauffeur Services for Business Travellers
        </h2>
        <p>
          A business chauffeur service gives travellers a private vehicle and driver for a planned
          work journey. Start with the point your guest needs to reach, whether that’s a visitor
          desk, an exhibition hall or a boardroom across town.
        </p>
        <p>
          For corporate airport transfers, coordinate the flight, hotel and first meeting in one
          itinerary. For a visiting team, include the conference schedule, office pickups and any
          equipment travelling with them.
        </p>
        <p>
          Ask{" "}
          <a className={s["link"]} href="/">
            Europe Airport Taxi
          </a>{" "}
          to review the route, vehicle category, waiting arrangements and charges in advance. For
          personal trips, explore our{" "}
          <a className={s["link"]} href="/services/private-chauffeur/">
            Private Chauffeur Service
          </a>
          .
        </p>
      </Reveal>
    </section>
  );
}
function Occasions() {
  return (
    <section className="bg-[#effaf8]">
      <div className={s["wrap"]}>
        <h2 className={s["title"]}>Executive Transportation for Every Business Requirement</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, image, alt, text, href, link }, i) => (
            <Reveal
              key={title}
              delay={(i % 3) * 60}
              className="flex flex-col overflow-hidden rounded-3xl border bg-white shadow-sm"
            >
              <div className="aspect-[1.5] overflow-hidden">
                <Photo name={image} alt={alt} />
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
function Experience() {
  return (
    <section className="bg-navy text-white">
      <div className={s["wrap"] + " grid items-center gap-10 lg:grid-cols-2"}>
        <Reveal className="space-y-5 leading-7 text-white/85">
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            Make Every Business Journey More Productive
          </h2>
          <p>
            The drive between appointments can be a useful pause. Review the next agenda, compare
            notes with a colleague or simply take a break before the next conversation.
          </p>
          <p>
            Choose a seating layout that leaves room for your party and a boot that fits cases and
            presentation materials. A private car keeps the passenger seats for your group, though a
            sensitive call may be better left for the meeting room.
          </p>
          <p>
            Download documents before leaving. If you need a particular feature to work comfortably,
            check it when you{" "}
            <a href="/fleet/" className="font-semibold text-primary-bright underline">
              compare vehicles
            </a>
            .
          </p>
        </Reveal>
        <Reveal className="overflow-hidden rounded-3xl">
          <Photo
            name="cabin"
            wide
            alt="Executive reviewing a document and laptop in a leather rear passenger seat"
          />
        </Reveal>
      </div>
    </section>
  );
}
function Roadshow() {
  return (
    <section className={s["wrap"] + " grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-20"}>
      <div className="self-start lg:sticky lg:top-32">
        <p className="mb-4 text-sm font-bold tracking-widest text-primary">SAMPLE ROADSHOW</p>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Plan Your Business Schedule with Confidence
        </h2>
        <p className="my-6 leading-7 text-muted-foreground">
          This illustrative itinerary is not a confirmed package. Choose one person to approve
          changes and allow time between meetings for traffic and building access.
        </p>
        <a className={s["link"]} href="/services/hourly-chauffeur/">
          Explore hourly arrangements <ArrowUpRight size={16} className="inline" aria-hidden />
        </a>
      </div>
      <ol className={s["agenda"]}>
        {schedule.map(({ icon: Icon, time, title, note }, i) => (
          <li key={time}>
            <Reveal delay={i * 50} className="flex items-start gap-4 sm:gap-6">
              <span className="relative grid size-12 shrink-0 place-items-center rounded-full border border-primary/25 bg-white text-primary">
                <Icon aria-hidden size={21} />
              </span>
              <div className="flex-1 sm:flex sm:gap-6">
                <time className="text-xl font-bold tabular-nums text-primary">{time}</time>
                <div>
                  <h3 className="text-lg font-bold">{title}</h3>
                  <p className="mt-1 text-muted-foreground">{note}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
function Managers() {
  return (
    <section className="bg-navy text-white">
      <div className={s["wrap"] + " grid items-start gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16"}>
        <div>
          <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Transportation Planning for Companies and Travel Managers
          </h2>
          <p className="my-6 leading-7 text-white/80">
            For a visiting executive, prepare a short travel brief that the passenger and the local
            host can both use. Keep a copy of the final quote with the company’s travel records.
          </p>
          <a
            href="/contact/"
            className="font-bold text-primary-bright underline underline-offset-4"
          >
            Discuss your requirements
          </a>
        </div>
        <ol className="space-y-7">
          {[
            [
              "Coordinate the passenger list",
              "Group guests by hotel and flight. For multiple pickup locations, identify who boards at each stop and check space for bags and exhibit cases.",
            ],
            [
              "Check the conference schedule",
              "Work back from registration and speaker call times. Share the exact entrance and name the person who can approve a new collection time.",
            ],
            [
              "Agree on the commercial details",
              "Request a written quote covering the route, waiting and changes. Ask which payment methods are accepted and whether the invoice can include your company details or purchase order reference.",
            ],
          ].map(([title, text], i) => (
            <li key={title} className="flex gap-5 border-t border-white/20 pt-5">
              <span className="text-xl font-bold text-primary-bright" aria-hidden>
                0{i + 1}
              </span>
              <div>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-2 leading-7 text-white/80">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
function Destinations() {
  return (
    <section className={s["wrap"]}>
      <h2 className={s["title"]}>Plan Executive Travel Across Europe&apos;s Business Centres</h2>
      <p className="mx-auto -mt-4 mb-10 max-w-2xl text-center text-muted-foreground">
        Use these six business districts and venues as planning examples. Local service and vehicle
        availability require confirmation. The links cover airport transfers.
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cities.map(({ city, slug, alt, src, text }) => (
          <Reveal key={city} className="overflow-hidden rounded-3xl border bg-white">
            <div className="relative aspect-[1.8]">
              <img
                src={src}
                alt={alt}
                loading="lazy"
                width={840}
                height={504}
                className="absolute inset-0 size-full object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold">{city}</h3>
              <p className="my-3 leading-relaxed text-muted-foreground">{text}</p>
              <a
                href={"/airports/" + slug + "-airport-transfer/"}
                className="inline-flex items-center gap-1 text-sm font-bold text-primary"
              >
                {city} airport transfer <ArrowUpRight aria-hidden size={16} />
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
function Benefits() {
  return (
    <section className="bg-[#effaf8]">
      <div className={s["wrap"]}>
        <h2 className={s["title"]}>Why Choose Our Business Chauffeur Service?</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(({ title, text, icon: Icon }) => (
            <Reveal key={title} className="rounded-3xl border bg-white p-7">
              <Icon aria-hidden className="mb-5 size-8 text-primary" />
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-3 leading-7 text-muted-foreground">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
function Closing() {
  return (
    <section className="relative isolate bg-navy text-white">
      <div className="absolute inset-y-0 right-0 -z-20 w-full lg:w-3/5">
        <Photo
          name="evening"
          wide
          alt="Black executive sedan outside a curved glass office building at dusk"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-navy/80 lg:bg-linear-to-r lg:from-navy lg:via-navy/95 lg:to-transparent lg:bg-transparent" />
      <div className={s["wrap"]}>
        <h2 className="max-w-lg text-4xl font-bold tracking-tight sm:text-5xl">
          Your Business Journey Starts Here
        </h2>
        <p className="my-6 max-w-md text-lg">
          Plan executive transportation around your meetings, corporate events and international
          travel requirements.
        </p>
        <Plan />
      </div>
      <a
        href="/photo-credits/#business-executive-transfers-title"
        className="absolute right-4 bottom-3 rounded-full bg-navy/75 px-3 py-2 text-xs text-white underline underline-offset-4"
      >
        Photo credits
      </a>
    </section>
  );
}
export function BusinessPage() {
  const [vehicle, choose] = useState("Any suitable vehicle");
  return (
    <>
      <SiteHeader homepage={false} />
      <main id="main-content" tabIndex={-1} className={s["page"]}>
        <Hero />
        <Planner vehicle={vehicle} choose={choose} />
        <Introduction />
        <Occasions />
        <Experience />
        <Roadshow />
        <Destinations />
        <div
          onClick={(e) => {
            if (e.target instanceof Element) {
              const category = e.target
                .closest('a[href="#book"]')
                ?.closest("[data-fleet-card]")
                ?.querySelector("h3")?.textContent;
              if (category) choose(category);
            }
          }}
        >
          <Fleet
            heading="Premium Vehicles for Business and Executive Travel"
            categoryLabels={labels}
            caption="Consider Standard Sedan for solo trips, Executive Sedan for senior executives and Luxury VIP for corporate guests. Compare Premium MPV for small teams and Premium Minibus for larger groups of delegates. Models are examples. Vehicle links set a preview preference only."
          />
        </div>
        <Benefits />
        <Managers />
        <Comparison />
        <HowItWorks heading="How It Works" steps={steps} />
        <Faq />
        <nav
          aria-label="Further journey planning"
          className="mx-auto flex max-w-4xl flex-wrap justify-center gap-x-7 gap-y-4 px-5 pb-14 font-semibold text-primary"
        >
          <a href="/services/">All services</a>
          <a href="/about/">About us</a>
          <a href="/book-now/">Book Now planner</a>
        </nav>
        <Closing />
      </main>
      <SiteFooter homepage={false} />
    </>
  );
}

import { useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/Closing";
import { Fleet } from "@/components/home/FleetCarousel";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Reveal } from "@/components/home/primitives";
import { hero, heroAlt } from "@/lib/hourly";
import { Planner } from "./Planner";
import { labels } from "./content";
import { Comparison } from "./Details";
import { Faq } from "./Faq";
import { occasions, cities, benefits, schedule, steps } from "./content";
import styles from "./Hourly.module.css";

function PlanLink() {
  return (
    <a className={styles["button"]} href="#book">
      Plan Your Hourly Taxi <ArrowRight aria-hidden size={18} />
    </a>
  );
}
function Hero() {
  return (
    <section className={styles["hero"]}>
      <img
        src={hero}
        srcSet={"/images/hourly/hero-960.webp 960w, " + hero + " 1920w"}
        sizes="100vw"
        width={1920}
        height={750}
        fetchPriority="high"
        alt={heroAlt}
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <p className="text-xs font-bold tracking-[.16em] text-primary-bright sm:text-sm">
          YOUR TAXI. YOUR TIME. YOUR SCHEDULE.
        </p>
        <h1 className="mt-5 max-w-[15ch] text-[clamp(2.1rem,4.6vw,4.4rem)] font-bold leading-[1.06] tracking-tight">
          Private Hourly Taxi Service Across Europe
        </h1>
        <p className="mt-5 max-w-lg text-xl font-semibold leading-snug sm:text-2xl">
          Flexible Taxi Hire by the Hour with a Professional Driver
        </p>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-white/90 sm:text-lg">
          Plan a private taxi around your schedule, whether you need transportation for business
          meetings, sightseeing, shopping or multiple destinations throughout the day.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <PlanLink />
          <a
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/60 px-6 font-semibold hover:bg-white/15"
            href="#fleet"
          >
            Explore Our Fleet <ChevronDown size={18} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
function Introduction() {
  return (
    <section className={styles["wrap"] + " grid items-center gap-9 lg:grid-cols-2 lg:gap-16"}>
      <img
        src="/images/hourly/schedule-1080.webp"
        srcSet="/images/hourly/schedule-540.webp 540w, /images/hourly/schedule-1080.webp 1080w"
        sizes="(min-width:1024px) 520px, 100vw"
        alt="Chauffeur and traveller reviewing the day’s appointments beside the car"
        width={1080}
        height={1080}
        loading="lazy"
        className="w-full rounded-3xl object-cover max-lg:max-h-96"
      />
      <Reveal className="space-y-5 leading-7 text-muted-foreground">
        <h2 className="text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl">
          Flexible Hourly Taxi Hire for Your Travel Plans
        </h2>
        <p>
          With hourly taxi hire, you arrange a private taxi with a driver for an agreed period. You
          might leave your bags at a hotel, meet a client and then travel on to the station. Include
          the time you spend inside each building as well as the drive.
        </p>
        <p>
          Start with the appointment you cannot move. Work backwards to your pickup time, then add
          the other stops, including time inside each venue. For a leisure day, decide where you
          would like to explore on foot and where to rejoin the car.
        </p>
        <p>
          If you need a private driver by the hour, ask when the hire starts and where it ends. An
          hourly chauffeur service can suit a day with several stops. For a personalised arrival or
          a particular vehicle, compare our{" "}
          <a className={styles["link"]} href="/services/private-chauffeur/">
            Private Chauffeur Service
          </a>
          .
        </p>
      </Reveal>
    </section>
  );
}
const occasionLinks: Record<string, { label: string; href: string }> = {
  business: { label: "Business & Executive Taxi", href: "/services/business-executive-taxi/" },
  family: { label: "Family & Group Taxi", href: "/services/family-group-taxi/" },
  wedding: { label: "Wedding Taxi Service", href: "/services/wedding-taxi-service/" },
};
function Cards({ destinations = false }: { destinations?: boolean }) {
  return (
    <section className={destinations ? "" : "bg-[#effbf8]"}>
      <div className={styles["wrap"]}>
        <h2 className={styles["title"]}>
          {destinations
            ? "Plan Your Hourly Taxi Journey Across Europe"
            : "Private Hourly Taxi Services for Every Journey"}
        </h2>
        {destinations && (
          <p className="mx-auto -mt-4 mb-9 max-w-2xl text-center text-muted-foreground">
            Use these city examples to plan your day. Hourly service, local access and vehicle
            availability require confirmation in each city. Use the airport guides to check where to
            meet if your day starts with a flight.
          </p>
        )}
        <div className={styles["grid"]}>
          {(destinations ? cities : occasions).map(([title, text, key, source, alt], i) => (
            <Reveal key={title} delay={(i % 3) * 65} className={styles["card"] ?? ""}>
              <img
                src={destinations ? source : "/images/hourly/" + key + "-840.webp"}
                srcSet={
                  destinations
                    ? undefined
                    : "/images/hourly/" +
                      key +
                      "-420.webp 420w, /images/hourly/" +
                      key +
                      "-840.webp 840w"
                }
                sizes={
                  destinations
                    ? undefined
                    : "(min-width:1024px) 355px, (min-width:640px) 50vw, 100vw"
                }
                alt={destinations ? alt : source}
                width={840}
                height={560}
                loading="lazy"
                className="aspect-[1.65] w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-6">
                <h3>{title}</h3>
                <p className="flex-1">{text}</p>
                {!destinations && key && occasionLinks[key] && (
                  <a
                    className={styles["link"] + " mt-4 inline-flex items-center gap-1"}
                    href={occasionLinks[key].href}
                  >
                    {occasionLinks[key].label}
                    <ArrowUpRight size={17} aria-hidden />
                  </a>
                )}
                {destinations && (
                  <a
                    className="mt-5 inline-flex items-center gap-2 font-semibold text-primary"
                    href={"/airports/" + key + "-airport-transfer/"}
                  >
                    {title} airport taxi guide <ArrowUpRight size={17} aria-hidden />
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
function Timeline() {
  return (
    <section className="bg-navy text-white">
      <div className={styles["wrap"]}>
        <h2 className={styles["title"]}>How Does Taxi Hire by the Hour Work?</h2>
        <p className="-mt-4 mb-12 text-center text-white/80">
          Example only. From hotel pickup at 09:00 to drop-off at 16:00, the itinerary spans seven
          hours. Ask how waiting and parking are charged before agreeing the hire.
        </p>
        <ol className={styles["timeline"]}>
          {schedule.map(({ title, time, icon: Icon, note }, i) => (
            <li key={time}>
              <Reveal delay={i * 85}>
                <span>
                  <Icon aria-hidden />
                </span>
                <time>{time}</time>
                <h3>{title}</h3>
                <p>{note}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
export function HourlyPage() {
  const [vehicle, choose] = useState("Any suitable vehicle");
  return (
    <>
      <SiteHeader homepage={false} />
      <main id="main-content" tabIndex={-1} className={styles["page"]}>
        <Hero />
        <Planner vehicle={vehicle} choose={choose} />
        <Introduction />
        <Cards />
        <Timeline />
        <Cards destinations />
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
            heading="Choose the Right Vehicle for Your Hourly Taxi"
            categoryLabels={labels}
            caption="Compare a saloon for two with an MPV or minibus for a group. Count passengers, suitcases and any equipment picked up during the day. Selecting a category only updates your preview."
          />
        </div>
        <section className="bg-[#effbf8]">
          <div className={styles["wrap"]}>
            <h2 className={styles["title"]}>Why Choose Our Hourly Taxi Service?</h2>
            <div className={styles["grid"]}>
              {benefits.map(({ icon: Icon, title, text }) => (
                <Reveal key={title} className={styles["card"] + " p-7"}>
                  <Icon
                    className="mb-5 size-12 rounded-2xl bg-[#e4faf6] p-3 text-primary"
                    aria-hidden
                  />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <Comparison />
        <HowItWorks heading="How to Arrange Your Hourly Taxi" steps={steps} />
        <Faq />
        <section className="relative isolate bg-navy px-5 py-24 text-center text-white">
          <img
            loading="lazy"
            src="/images/heathrow-lhr/westminster.webp"
            srcSet="/images/heathrow-lhr/westminster-800.webp 800w, /images/heathrow-lhr/westminster.webp 1600w"
            sizes="100vw"
            width={1600}
            height={800}
            alt="Westminster Bridge and Big Ben illuminated at night"
            className="absolute inset-0 -z-10 size-full object-cover opacity-35"
          />
          <h2 className={styles["title"]}>Your Schedule, Your Private Taxi</h2>
          <p className="mx-auto -mt-4 mb-8 max-w-xl text-lg">
            Compare our{" "}
            <a href="/fleet/" className="underline">
              fleet
            </a>{" "}
            and use{" "}
            <a href="/book-now/" className="underline">
              Book Now
            </a>{" "}
            for a single trip. For hourly hire,{" "}
            <a href="/contact/" className="underline">
              contact us
            </a>{" "}
            with your start time, stops and preferred finish.
          </p>
          <PlanLink />
          <a
            href="/photo-credits/#hourly-taxi-service-title"
            className="absolute bottom-3 right-4 px-2 py-2 text-xs text-white/85 underline underline-offset-4 hover:text-white sm:right-6"
          >
            Photo credits
          </a>
        </section>
      </main>
      <SiteFooter homepage={false} />
    </>
  );
}

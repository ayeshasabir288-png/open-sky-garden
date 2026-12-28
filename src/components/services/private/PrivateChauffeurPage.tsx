import { useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/Closing";
import { Fleet } from "@/components/home/FleetCarousel";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Reveal } from "@/components/home/primitives";
import { hero, heroAlt } from "@/lib/privateChauffeur";
import { Planner } from "./Planner";
import { Comparison, Faq } from "./Details";
import { services, cities, benefits, steps, labels } from "./content";
import s from "./Private.module.css";

function Photo({ name, alt, wide = false }: { name: string; alt: string; wide?: boolean }) {
  const path = "/images/private/" + name;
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
      Plan Your Private Journey <ArrowRight size={17} aria-hidden />
    </a>
  );
}
function Hero() {
  return (
    <section className={s["hero"]}>
      <img
        src={hero}
        srcSet={"/images/private/hero-960.webp 960w, " + hero + " 1920w"}
        sizes="100vw"
        alt={heroAlt}
        width={1920}
        height={750}
        fetchPriority="high"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <p className="text-xs font-bold tracking-[.14em] text-primary-bright sm:text-sm">
          EXCEPTIONAL JOURNEYS. PERSONAL SERVICE.
        </p>
        <h1 className="mt-5 max-w-[15ch] text-[clamp(2.15rem,4.55vw,4.4rem)] font-bold leading-[1.06] tracking-tight">
          Private Chauffeur Service Across Europe
        </h1>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-white/90 sm:text-lg">
          Plan private chauffeur-driven journeys for business, leisure and special occasions, with
          premium vehicle options and transportation arrangements tailored to your itinerary.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Plan />
          <a
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/60 px-5 font-semibold hover:bg-white/15"
            href="#fleet"
          >
            Explore Our Fleet <ChevronDown size={17} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
function Introduction() {
  return (
    <section className={s["wrap"] + " grid items-center gap-10 lg:grid-cols-2 lg:gap-16"}>
      <Reveal className="space-y-5 leading-7 text-muted-foreground">
        <h2 className="text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl">
          Premium Private Chauffeur Services for Every Journey
        </h2>
        <p>
          A private chauffeur service pairs your party with a driver and a vehicle for a journey you
          arrange in advance. You decide where to meet, who will travel and when you need to arrive.
        </p>
        <p>
          For a business guest flying in, that might mean meeting at arrivals and going straight to
          a conference centre. For a weekend away, it might mean hotel transportation for two,
          followed by a separate evening pickup for a celebration.
        </p>
        <p>
          Tell{" "}
          <a className={s["link"]} href="/">
            Europe Airport Taxi
          </a>{" "}
          about your passengers, bags and preferred vehicle category. Confirm the route, pickup
          instructions and full cost before you travel.
        </p>
        <a className={s["link"]} href="/about/">
          About us <ArrowUpRight className="inline" size={16} aria-hidden />
        </a>
      </Reveal>
      <Reveal className="overflow-hidden rounded-3xl rounded-tr-[6rem] lg:h-[460px]">
        <Photo
          name="welcome"
          alt="Chauffeur welcoming a guest beside an open car door at a European hotel"
          wide
        />
      </Reveal>
    </section>
  );
}
function Occasions() {
  return (
    <section className="bg-[#effaf8]">
      <div className={s["wrap"]}>
        <h2 className={s["title"]}>Private Chauffeur Services Tailored to Your Needs</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, image, alt, text, href, link }, i) => (
            <Reveal
              key={title}
              delay={(i % 3) * 60}
              className="flex flex-col overflow-hidden rounded-3xl border bg-white shadow-sm"
            >
              <div className="aspect-[1.6] overflow-hidden">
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
    <section className="grid bg-navy text-white lg:grid-cols-2">
      <div className="relative min-h-64 sm:min-h-96">
        <div className="absolute inset-0">
          <Photo
            name="cabin"
            wide
            alt="Sunlight on stitched leather rear passenger seats and a central armrest"
          />
        </div>
      </div>
      <Reveal className="max-w-2xl space-y-6 px-6 py-14 leading-7 text-white/85 sm:p-16 lg:py-24">
        <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
          More Than a Journey — A Personal Travel Experience
        </h2>
        <p>
          Think about how you want to spend the drive. After a flight, you might prefer a quiet ride
          to the hotel. Between meetings, you may want to review notes with a colleague. A private
          vehicle keeps the passenger space for your party.
        </p>
        <p>
          Comfort depends on what travels with you. Two people with golf bags might need more boot
          space than three colleagues carrying overnight cases. Check seating, access and luggage
          capacity together.
        </p>
        <p>
          For a personal itinerary, mention any planned breaks or requests for easier boarding.
          Confirm essential features in advance, as interiors vary by vehicle.
        </p>
        <a
          href="/fleet/"
          className="inline-flex items-center gap-2 font-semibold text-primary-bright"
        >
          Compare fleet capacity <ArrowRight aria-hidden size={17} />
        </a>
      </Reveal>
    </section>
  );
}
function Destinations() {
  return (
    <section className={s["wrap"]}>
      <h2 className={s["title"]}>Plan Private Chauffeur Journeys Across Europe</h2>
      <p className="mx-auto -mt-4 mb-10 max-w-2xl text-center text-muted-foreground">
        These ideas illustrate journeys in six cities. Confirm local chauffeur coverage and vehicle
        availability for your dates. Each link opens the airport transfer guide.
      </p>
      <div className="grid gap-6 lg:grid-cols-2">
        {cities.map(({ city, slug, alt, src, text }) => (
          <Reveal
            key={city}
            className="grid overflow-hidden rounded-3xl border bg-white sm:grid-cols-[38%_1fr]"
          >
            <div className="relative min-h-44">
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
        <h2 className={s["title"]}>Why Choose Our Private Chauffeur Service?</h2>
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
          alt="Black saloon outside an illuminated European opera house at dusk"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-navy/80 lg:bg-linear-to-r lg:from-navy lg:via-navy/95 lg:to-transparent lg:bg-transparent" />
      <div className={s["wrap"]}>
        <h2 className="max-w-lg text-4xl font-bold tracking-tight sm:text-5xl">
          Your Journey Deserves a Personal Touch
        </h2>
        <p className="my-6 max-w-md text-lg">
          Plan your private chauffeur journey around your destination, schedule and passenger
          requirements.
        </p>
        <Plan />
      </div>
      <a
        href="/photo-credits/#private-chauffeur-title"
        className="absolute right-4 bottom-3 rounded-full bg-navy/75 px-3 py-2 text-xs text-white underline underline-offset-4"
      >
        Photo credits
      </a>
    </section>
  );
}
export function PrivateChauffeurPage() {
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
            heading="Discover Our Premium Chauffeur Vehicles"
            categoryLabels={labels}
            caption="A sedan can suit individuals, executives and couples. Compare MPVs and minibuses for families and groups. Models are examples. Selecting a vehicle sets a preview preference only."
          />
        </div>
        <Benefits />
        <Comparison />
        <HowItWorks heading="How It Works" steps={steps} />
        <Faq />
        <nav
          aria-label="Further journey planning"
          className="mx-auto flex max-w-4xl flex-wrap justify-center gap-x-7 gap-y-4 px-5 pb-14 font-semibold text-primary"
        >
          <a href="/services/">All services</a>
          <a href="/contact/">Contact us</a>
          <a href="/book-now/">Book Now planner</a>
        </nav>
        <Closing />
      </main>
      <SiteFooter homepage={false} />
    </>
  );
}

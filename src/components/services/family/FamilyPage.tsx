import { useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Check } from "lucide-react";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/Closing";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Reveal } from "@/components/home/primitives";
import { hero, heroAlt } from "@/lib/familyTransfers";
import { Planner } from "./Planner";
import { SpaceGuide } from "./SpaceGuide";
import { Comparison, Faq } from "./Details";
import { services, cities, benefits, steps, plan } from "./content";
import s from "./Family.module.css";

function Scene({ image, alt, wide = false }: { image: string; alt: string; wide?: boolean }) {
  const path = "/images/family/" + image;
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
      Plan Your Group Journey <ArrowRight size={17} aria-hidden />
    </a>
  );
}
function Hero() {
  return (
    <section className={s["hero"]}>
      <img
        src={hero}
        srcSet={"/images/family/hero-960.webp 960w, " + hero + " 1920w"}
        sizes="100vw"
        alt={heroAlt}
        width={1920}
        height={750}
        fetchPriority="high"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <p className="text-xs font-bold tracking-[.14em] text-primary-bright sm:text-sm">
          TRAVEL TOGETHER. ARRIVE IN COMFORT.
        </p>
        <h1 className="mt-5 max-w-[16ch] text-[clamp(2.1rem,4.35vw,4.3rem)] font-bold leading-[1.06] tracking-tight text-balance">
          Private Family &amp; Group Transfers Across Europe
        </h1>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-white/95 sm:text-lg">
          Plan private transportation for families, friends and larger groups, with spacious vehicle
          options for airport transfers, holidays and special occasions.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <PlanLink />
          <a
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/60 px-5 font-semibold hover:bg-white/15"
            href="#fleet"
          >
            Explore Our Spacious Fleet <ChevronDown size={17} aria-hidden />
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
        <h2 className="text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl">
          Comfortable Private Transportation for Families and Groups
        </h2>
        <p>
          Private family and group transfers bring your party from one agreed pickup point to your
          hotel, holiday home or next destination. You arrange the ride for the people travelling
          with you.
        </p>
        <p>
          Four passengers with cabin bags and four passengers with two child seats, a double
          pushchair and large suitcases have very different needs. Count the seats first, then list
          what has to fit behind them.
        </p>
        <p>
          For a holiday with friends or a family airport pickup, ask{" "}
          <a href="/" className={s["link"]}>
            Europe Airport Taxi
          </a>{" "}
          to check the vehicle layout, luggage space and pickup instructions in advance. A larger
          minivan or minibus may help everyone travel together.
        </p>
      </Reveal>
      <Reveal className="relative">
        <div className="overflow-hidden rounded-3xl rounded-tl-[5rem]">
          <Scene
            image="welcome"
            alt="Chauffeur helping a parent and daughter with a suitcase beside a black Mercedes V-Class"
            wide
          />
        </div>
        <a
          href="#space"
          className="absolute right-3 -bottom-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-primary shadow-lg"
        >
          Compare vehicle sizes <ChevronDown aria-hidden size={16} />
        </a>
      </Reveal>
    </section>
  );
}

function Occasions() {
  return (
    <section className="bg-[#edf9f6]">
      <div className={s["wrap"]}>
        <h2 className={s["title"]}>Private Group Transfers for Every Occasion</h2>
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

function Children() {
  return (
    <section className="bg-navy text-white">
      <div className={s["wrap"] + " grid items-center gap-10 lg:grid-cols-2 lg:gap-14"}>
        <Reveal>
          <div className="overflow-hidden rounded-3xl">
            <Scene
              image="children"
              alt="Parent folding a pushchair beside a child with a teddy bear and travel bags"
              wide
            />
          </div>
          <p className="mt-5 text-sm leading-6 text-white/80">
            Child restraint rules vary by country and journey. Check the local requirements for your
            route and confirm the arrangement with the provider before booking.
          </p>
        </Reveal>
        <Reveal>
          <h2 className="mb-7 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Planning Airport Transfers with Children
          </h2>
          {[
            [
              "Describe each child’s needs",
              "For airport transfers with child seats, provide each child’s age, height and weight. Ask which infant car seat, child seat or booster would suit each traveller and the proposed vehicle.",
            ],
            [
              "Check the whole seating plan",
              "Confirm the number and type of seats available, whether they fit together and any charges. If bringing your own seat, check compatibility in advance.",
            ],
            [
              "Leave space for the journey",
              "Measure the pushchair when folded and list any carrycot or travel cot separately. For longer trips, discuss breaks for feeding, changing and stretching before you set off.",
            ],
          ].map(([title, copy]) => (
            <div key={title} className="mt-6 flex items-start gap-4">
              <Check
                aria-hidden
                className="mt-1 shrink-0 rounded-full bg-primary-bright p-1 text-navy"
              />
              <div>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-1 leading-7 text-white/85">{copy}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Organise() {
  return (
    <section className={s["wrap"]}>
      <h2 className={s["title"]}>Keep Your Group Journey Organised</h2>
      <ol className={s["path"]}>
        {plan.map(({ icon: Icon, title, text }, i) => (
          <li key={title}>
            <Reveal delay={(i % 3) * 70} className="flex gap-4">
              <Icon
                aria-hidden
                className="size-14 shrink-0 rounded-2xl bg-[#dcf6ef] p-3.5 text-primary"
              />
              <div>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-2 leading-7 text-muted-foreground">{text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Places() {
  return (
    <section className="bg-[#edf9f6]">
      <div className={s["wrap"]}>
        <h2 className={s["title"]}>Plan Family and Group Journeys Across Europe</h2>
        <p className="mx-auto -mt-4 mb-10 max-w-2xl text-center text-muted-foreground">
          Planning a trip through one of these airports? Explore the arrival guides below and
          confirm local vehicle and child-seat availability for your dates.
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
              <h3 className="mt-16 text-2xl font-bold">{city}</h3>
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
      <h2 className={s["title"]}>Why Choose Our Family and Group Transfers?</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map(({ title, text, icon: Icon }) => (
          <Reveal key={title} className="rounded-3xl border bg-white p-7 shadow-sm">
            <Icon aria-hidden className="mb-5 size-8 text-primary" />
            <h3 className="text-xl font-bold">{title}</h3>
            <p className="mt-3 leading-7 text-muted-foreground">{text}</p>
          </Reveal>
        ))}
      </div>
      <p className="mt-8 text-center">
        Planning a trip with colleagues? See{" "}
        <a href="/services/business-executive-transfers/" className={s["link"]}>
          business and executive transfers
        </a>
        .
      </p>
    </section>
  );
}
function Closing() {
  return (
    <section className="relative isolate bg-navy text-white">
      <div className="absolute inset-y-0 right-0 -z-20 w-full lg:w-3/5">
        <Scene
          image="evening"
          wide
          alt="Family arriving at a flower-covered resort entrance beside a black minivan at dusk"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-navy/75 lg:bg-linear-to-r lg:from-navy lg:via-navy/95 lg:to-transparent lg:bg-transparent" />
      <div className={s["wrap"]}>
        <h2 className="max-w-lg text-4xl font-bold tracking-tight sm:text-5xl">
          Better Journeys Begin Together
        </h2>
        <p className="my-6 max-w-md text-lg">
          Plan your next family holiday, group airport transfer or private journey with vehicle
          options suited to your passengers and luggage.
        </p>
        <PlanLink />
      </div>
      <a
        href="/photo-credits/#family-group-transfers-title"
        className="absolute right-4 bottom-3 rounded-full bg-navy/75 px-3 py-2 text-xs text-white underline underline-offset-4"
      >
        Photo credits
      </a>
    </section>
  );
}
export function FamilyPage() {
  const [vehicle, choose] = useState("Any suitable vehicle");
  return (
    <>
      <SiteHeader homepage={false} />
      <main id="main-content" tabIndex={-1} className={s["page"]}>
        <Hero />
        <Planner vehicle={vehicle} choose={choose} />
        <Welcome />
        <Occasions />
        <Children />
        <div id="space" className="scroll-mt-20">
          <SpaceGuide choose={choose} />
        </div>
        <Organise />
        <Places />
        <Benefits />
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

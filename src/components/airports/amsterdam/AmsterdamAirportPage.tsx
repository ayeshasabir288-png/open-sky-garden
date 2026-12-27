import {
  ArrowRight,
  PlaneLanding,
  PlaneTakeoff,
  CircleCheck,
  MapPin,
  Contact,
  MessageCircle,
  DoorOpen,
  CarFront,
  CalendarCheck,
  BriefcaseBusiness,
  Users,
  Route,
  ClipboardCheck,
} from "lucide-react";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/Closing";
import { BookingForm } from "@/components/home/BookingForm";
import { Fleet } from "@/components/home/FleetCarousel";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Reveal } from "@/components/home/primitives";
import {
  Accordion,
  AccordionItem,
  AccordionContent,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { RelatedAirports } from "../AirportParts";
import type { Airport } from "@/lib/airports";
import { comparison, destinations, amsterdamFaqs } from "@/lib/airports/amsterdamLanding";
import { amsterdamHero, amsterdamImageAlt } from "@/lib/airports/amsterdamSeo";
import s from "../paris/Paris.module.css";
import styles from "./Amsterdam.module.css";

const img = (name: string) => "/images/amsterdam-ams/" + name + ".webp";
const columns = ["Consideration", "Private transfer", "Official airport taxi", "Train", "Bus"];
const steps = [
  {
    icon: MapPin,
    title: "Plan Your Journey",
    text: "Preview your route, local travel date, time and passenger count.",
  },
  {
    icon: CarFront,
    title: "Choose Your Vehicle",
    text: "Compare the fleet and note which category fits your party and luggage.",
  },
  {
    icon: ClipboardCheck,
    title: "Confirm Your Arrangements",
    text: "Contact the provider separately to confirm the fare, vehicle and pickup point.",
  },
  {
    icon: Route,
    title: "Travel in Comfort",
    text: "Keep your confirmation handy and meet your driver at the agreed spot.",
  },
];
const benefits = [
  [
    DoorOpen,
    "Private Airport Journeys",
    "Plan a direct ride to your address without changing trains or moving bags between platforms.",
  ],
  [
    CarFront,
    "Premium Vehicle Options",
    "Compare a sedan for two with a roomier MPV when you’re travelling with extra cases.",
  ],
  [
    BriefcaseBusiness,
    "Business Travel",
    "Plan a Schiphol pickup around your meeting at the RAI or an office in the Zuidas district.",
  ],
  [
    Users,
    "Family and Group Travel",
    "Count every traveller, including infants, and check space for child seats and folding pushchairs.",
  ],
  [
    CalendarCheck,
    "Flexible Journey Planning",
    "Preview both legs of your trip and check a different pickup address for your return.",
  ],
  [
    Route,
    "Convenient Onward Transfers",
    "Continue from the airport to another Dutch city without taking your bags through Amsterdam first.",
  ],
] as const;
const options = [
  [
    MapPin,
    "Standard Airport Pickup",
    "Ask for the exact collection point, walking directions from your arrival hall and a way to identify your car.",
  ],
  [
    Contact,
    "Meet & Greet",
    "Prefer someone to meet you inside? Check whether a driver can wait with a name board and agree what it should say.",
  ],
  [
    MessageCircle,
    "Arrival Support",
    "Save the provider’s number and agree who to call if bags are delayed. Confirm any help with heavy luggage in advance.",
  ],
] as const;

function Actions() {
  return (
    <div className={s["actions"]}>
      <a href="#book">
        Plan Your Journey <ArrowRight size={17} />
      </a>
      <a href="#fleet">Explore Our Fleet</a>
    </div>
  );
}

export function AmsterdamAirportPage({ airport }: { airport: Airport }) {
  return (
    <>
      <SiteHeader homepage={false} />
      <main id="main-content" tabIndex={-1} className={s["page"]}>
        <section className={[s["hero"], styles["arrival"]].join(" ")}>
          <img
            className={s["backdrop"]}
            width={1920}
            height={800}
            src={amsterdamHero}
            srcSet={img("executive-960") + " 960w, " + amsterdamHero + " 1920w"}
            sizes="(max-width: 767px) 150vw, 100vw"
            fetchPriority="high"
            alt={amsterdamImageAlt}
          />
          <div className={s["shell"]}>
            <div className="motion-safe:animate-rise">
              <p className={s["kicker"]}>Arrive in Amsterdam. Travel in comfort.</p>
              <h1>Amsterdam Airport Taxi &amp; Chauffeur Service</h1>
              <p className={s["lead"]}>
                Plan comfortable private transportation from Amsterdam Schiphol Airport (AMS) to
                your hotel, business destination or onward journey across the Netherlands.
              </p>
              <Actions />
            </div>
          </div>
        </section>
        <div className={s["planner"]}>
          <BookingForm />
          <p>
            This planner and the{" "}
            <a className="underline" href="/book-now/">
              Book Now page
            </a>{" "}
            only preview your journey. Neither sends an enquiry, takes payment or reserves a car.
          </p>
        </div>

        <div className={s["shell"]}>
          <Reveal className={s["split"] ?? ""}>
            <img
              src={img("hotel")}
              width={1040}
              height={1040}
              style={{ objectPosition: "22% 25%" }}
              alt="Illustration of a chauffeur opening a black Mercedes rear door for a guest outside an Amsterdam hotel"
              loading="lazy"
            />
            <div>
              <p className={s["kicker"]}>Private transfers</p>
              <h2>Private Airport Taxi Services in Amsterdam</h2>
              <p>
                For a private ride from Schiphol to your hotel, start with the address where you
                want to step out. A canal-side hotel may have a separate entrance for cars. For an
                early departure, agree a pickup spot where the driver can find you with your bags.
              </p>
              <p>
                <a href="/">Europe Airport Taxi</a> helps you compare{" "}
                <a href="/services/">chauffeur and transfer services</a> for your party. Travelling
                beyond the capital? Use our{" "}
                <a href="/services/city-to-city-transfers/">city-to-city guide</a> to plan a direct
                journey across the Netherlands.
              </p>
              <ul>
                {[
                  "Schiphol pickups and departures",
                  "City centre and hotel transfers",
                  "Business and executive travel",
                  "Family and group transport",
                  "Long-distance private journeys",
                  "Premium sedans, MPVs and minibuses",
                ].map((t) => (
                  <li key={t}>
                    <CircleCheck size={19} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <section aria-label="Arrivals and departures" className={s["panels"]}>
            {(
              [
                [
                  PlaneLanding,
                  "Airport Arrivals",
                  img("welcome"),
                  "Illustration of a chauffeur greeting two travellers with luggage inside an airport arrivals hall",
                  "After baggage reclaim and customs, check your arrival hall before heading into Schiphol Plaza. Confirm the meeting point, luggage space and driver contact details before you fly.",
                ],
                [
                  PlaneTakeoff,
                  "Airport Departures",
                  img("departure"),
                  "Illustration of a chauffeur unloading a suitcase from a Mercedes outside an airport departures entrance",
                  "For a hotel, home or office pickup, confirm the departure hall and work back from your airline’s check-in and bag drop deadlines. Leave time for traffic on the way to Schiphol.",
                ],
              ] as const
            ).map(([Icon, title, src, alt, text]) => (
              <article key={title}>
                <img loading="lazy" src={src} width={1080} height={810} alt={alt} />
                <div>
                  <Icon size={28} aria-hidden />
                  <h2>{title}</h2>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </section>
          <section className={[s["pickup"], styles["options"]].join(" ")}>
            <h2>Airport Pickup Options</h2>
            <div>
              {options.map(([Icon, title, text]) => (
                <div key={title}>
                  <Icon />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className={s["places"]}>
          <div className={s["shell"]}>
            <p className={s["kicker"]}>Beyond the terminal</p>
            <h2>Popular Destinations from Amsterdam Schiphol Airport</h2>
            <div className={s["grid"]}>
              {destinations.map(([id, title, text, alt]) => (
                <Reveal key={id}>
                  <article>
                    <img
                      loading="lazy"
                      src={img(id)}
                      srcSet={
                        id === "centre"
                          ? undefined
                          : img(id + "-420") + " 420w, " + img(id) + " 840w"
                      }
                      sizes="(max-width: 640px) 90vw, (max-width: 960px) 45vw, 360px"
                      width={id === "centre" ? 500 : 840}
                      height={id === "centre" ? 300 : 504}
                      alt={alt}
                    />
                    <h3>{title}</h3>
                    <p>{text}</p>
                    <a href="#book" aria-label={"Plan Your Journey to " + title}>
                      Plan Your Journey <ArrowRight size={16} />
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
            <p className="mt-5 text-center text-sm">
              <a className="underline" href="/photo-credits/">
                Photography credits and licences
              </a>
            </p>
          </div>
        </section>
        <Fleet
          heading="Our Premium Fleet"
          caption="For Amsterdam airport transfers, check seats and suitcase space together. Compare a sedan for a business trip with an MPV or minibus for a larger party. Models are examples. Book This Vehicle opens the planner without reserving a car."
          categoryLabels={{ MPV: "Premium MPV", Minibus: "Premium Minibus" }}
        />
        <div className={s["fleetLink"]}>
          <a href="/fleet/">
            Explore Full Fleet <ArrowRight size={17} />
          </a>
        </div>
        <section className={s["benefits"]}>
          <div className={s["shell"]}>
            <h2>Why Choose Europe Airport Taxi?</h2>
            <ul>
              {benefits.map(([Icon, title, text]) => (
                <li key={title}>
                  <Icon size={28} aria-hidden />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <HowItWorks heading="How It Works" steps={steps} />
        <div className={s["shell"]}>
          <Reveal className={s["split"] ?? ""}>
            <img
              src={img("airport")}
              width={1000}
              height={750}
              alt="Schiphol runways and terminal seen from above at dawn"
              loading="lazy"
            />
            <div>
              <p className={s["kicker"]}>At the airport</p>
              <h2>Amsterdam Schiphol Airport Pickup and Terminal Information</h2>
              <p>
                <strong>Find your hall.</strong> Amsterdam Airport Schiphol (AMS) has one terminal
                with multiple arrival and departure halls. Check the screens for your baggage belt
                and{" "}
                <a href="https://www.schiphol.nl/en/blog/all-about-your-arrival-at-schiphol/">
                  arrival hall
                </a>
                . For your return, check{" "}
                <a href="https://www.schiphol.nl/en/departures/">departures</a> for the right
                check-in area.
              </p>
              <p>
                <strong>Meet your driver.</strong> Schiphol Plaza connects arrivals with ground
                transport. The{" "}
                <a href="https://www.schiphol.nl/en/from-to-schiphol/taxi/">official taxi rank</a>{" "}
                is in front of the Plaza. For a pre-arranged private pickup, follow your provider’s
                instructions. The rank and app pickup area are separate.
              </p>
              <p>
                <strong>Taking the train?</strong> The airport railway station is below the Plaza.
                Check NS railway services to Amsterdam Centraal and consider the walk to your hotel
                with luggage.
              </p>
              <p>
                <strong>Accessible travel.</strong> Request{" "}
                <a href="https://www.schiphol.nl/en/assistance/request/">
                  airport assistance through your airline
                </a>
                . Separately, tell the car provider how many people are travelling and whether you
                need step-free access, wheelchair space or room for a folded mobility aid.
              </p>
            </div>
          </Reveal>
        </div>
        <section className={s["compare"]}>
          <div className={s["shell"]}>
            <h2>Private Airport Taxi vs Public Transport</h2>
            <div role="region" tabIndex={0} aria-label="Compare transport options">
              <table>
                <thead>
                  <tr>
                    {columns.map((h) => (
                      <th scope="col" key={h}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparison.map(([topic, ...cells]) => (
                    <tr key={topic}>
                      <th scope="row">{topic}</th>
                      {cells.map((c, i) => (
                        <td data-label={columns[i + 1]} key={c}>
                          {c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              Compare the entire trip, including the last stretch to your door. Check{" "}
              <a href="https://www.ns.nl/en/travel/destinations/schiphol">NS train connections</a>{" "}
              or{" "}
              <a href="https://www.schiphol.nl/en/from-to-schiphol/by-public-transport/bus/">
                bus services from Schiphol Plaza
              </a>{" "}
              for your travel date.
            </p>
          </div>
        </section>
        <section className={s["faq"]} id="faq">
          <h2>Frequently Asked Questions About Amsterdam Airport Taxi Services</h2>
          <Accordion
            type="single"
            collapsible
            className="[&_[role=region][data-state=closed]]:hidden"
          >
            {amsterdamFaqs.map(({ q, a }) => (
              <AccordionItem key={q} value={q}>
                <AccordionTrigger className="text-left text-base font-bold">{q}</AccordionTrigger>
                <AccordionContent forceMount className="text-base leading-7 text-muted-foreground">
                  {a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <p className="mt-5 text-sm leading-6 text-muted-foreground">
            Learn{" "}
            <a className="underline" href="/about/">
              about Europe Airport Taxi
            </a>{" "}
            and review the{" "}
            <a className="underline" href="/contact/">
              enquiry checklist
            </a>{" "}
            before contacting a provider. For another trip, browse our{" "}
            <a className="underline" href="/countries/">
              country guides
            </a>{" "}
            and{" "}
            <a className="underline" href="/airports/">
              airport guides
            </a>
            .
          </p>
        </section>
        <section className={s["cta"]}>
          <img
            className={s["backdrop"]}
            loading="lazy"
            src={img("canal")}
            width={1280}
            height={640}
            alt="Amsterdam canal framed by trees and historic houses"
          />
          <div className={s["shell"]}>
            <h2>Your Amsterdam Journey Starts Here</h2>
            <p className={s["lead"]}>
              Plan your private journey from Schiphol Airport to Amsterdam and destinations across
              the Netherlands.
            </p>
            <a
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-4 font-bold text-navy"
              href="#book"
            >
              Plan Your Journey <ArrowRight size={17} />
            </a>
          </div>
        </section>
        <RelatedAirports limit={5} airport={airport} />
      </main>
      <SiteFooter homepage={false} />
    </>
  );
}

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
  Ship,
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
import { comparison, destinations, heathrowFaqs } from "@/lib/airports/heathrowLanding";
import { heathrowHero, heathrowImageAlt } from "@/lib/airports/heathrowSeo";
import s from "../paris/Paris.module.css";
import styles from "./Heathrow.module.css";

const img = (name: string) => "/images/heathrow-lhr/" + name + ".webp";
const columns = [
  "Consideration",
  "Private transfer",
  "Official airport taxi",
  "Heathrow Express",
  "Elizabeth line",
  "London Underground",
  "Coach or bus",
];
const steps = [
  {
    icon: MapPin,
    title: "Plan Your Journey",
    text: "Preview your LHR pickup, destination, local date and time.",
  },
  {
    icon: CarFront,
    title: "Choose Your Vehicle",
    text: "Compare seat and suitcase limits, including bags for the rest of your trip.",
  },
  {
    icon: ClipboardCheck,
    title: "Confirm Your Arrangements",
    text: "Agree the price, meeting point and vehicle separately with the provider.",
  },
  {
    icon: Route,
    title: "Travel in Comfort",
    text: "Keep your confirmation to hand and check the car details before setting off.",
  },
];
const benefits = [
  [
    DoorOpen,
    "Private Airport Journeys",
    "Give your hotel entrance or home address and plan a direct journey from Heathrow with your own party.",
  ],
  [
    CarFront,
    "Premium Vehicle Options",
    "Compare an executive sedan for a City meeting with an MPV for several passengers carrying large cases.",
  ],
  [
    BriefcaseBusiness,
    "Business and Executive Travel",
    "For a Canary Wharf meeting, arrange the drop-off at visitor reception and allow time to clear building security.",
  ],
  [
    Users,
    "Family and Group Travel",
    "Share the number of adults and children, plus pushchairs and bags, before deciding whether one vehicle will fit everyone.",
  ],
  [
    PlaneTakeoff,
    "Airport-to-Airport Transfers",
    "Connect Heathrow and Gatwick with a pickup plan that allows for baggage reclaim and a second check-in.",
  ],
  [
    Ship,
    "Cruise Port and Long-Distance Transfers",
    "Coordinate Southampton embarkation or an onward journey across the UK with the stops your party needs.",
  ],
] as const;
const options = [
  [
    MapPin,
    "Standard Airport Pickup",
    "Get the terminal, car park, level and designated collection area in writing. Never wait on the terminal drop-off forecourt.",
  ],
  [
    Contact,
    "Meet & Greet",
    "Ask whether you can meet in the public arrivals hall. Agree a landmark, the name to display and the walk to the parked car.",
  ],
  [
    MessageCircle,
    "Arrival Support",
    "Save a contact number before take-off. Ask what to do if your bags are delayed or you need help reaching the vehicle.",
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

export function HeathrowAirportPage({ airport }: { airport: Airport }) {
  return (
    <>
      <SiteHeader homepage={false} />
      <main id="main-content" tabIndex={-1} className={[s["page"], styles["heathrow"]].join(" ")}>
        <section className={[s["hero"], styles["arrival"]].join(" ")}>
          <img
            className={s["backdrop"]}
            width={1920}
            height={800}
            src={heathrowHero}
            srcSet={img("transfer-960") + " 960w, " + heathrowHero + " 1920w"}
            sizes="(max-width: 767px) 150vw, 100vw"
            fetchPriority="high"
            alt={heathrowImageAlt}
          />
          <div className={s["shell"]}>
            <div className="motion-safe:animate-rise">
              <p className={s["kicker"]}>Arrive in London. Travel in comfort.</p>
              <h1>Heathrow Airport Taxi &amp; Chauffeur Service</h1>
              <p className={s["lead"]}>
                Plan comfortable private transportation from London Heathrow Airport (LHR) to your
                hotel, business destination, cruise port or onward journey across the United
                Kingdom.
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
              style={{ objectPosition: "50% 27%" }}
              alt="Illustration of a chauffeur opening a black Mercedes rear door for a guest outside a London hotel"
              loading="lazy"
            />
            <div>
              <p className={s["kicker"]}>Private transfers</p>
              <h2>Private Airport Taxi Services at London Heathrow</h2>
              <p>
                A Heathrow Airport taxi can take you straight to your London hotel, office or cruise
                terminal. When you have a suitcase in each hand, the difference between a station
                nearby and the right hotel entrance matters.
              </p>
              <p>
                Use <a href="/">Europe Airport Taxi</a> to compare{" "}
                <a href="/services/">private transfer and chauffeur services</a>. For long-distance
                journeys across the United Kingdom, plan your{" "}
                <a href="/services/city-to-city-transfers/">city-to-city transfer</a> around the
                next appointment, sailing or overnight stay.
              </p>
              <ul>
                {[
                  "Heathrow pickups and departures",
                  "Central London hotel transfers",
                  "Business and executive journeys",
                  "Family and group transport",
                  "Airport connections and cruise ports",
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
                  "Agree your arrivals terminal and meeting point, then confirm passengers and bags. Save the driver’s number so you can report delays or flight changes.",
                ],
                [
                  PlaneTakeoff,
                  "Airport Departures",
                  img("departure"),
                  "Illustration of a chauffeur assisting passengers with luggage beside a Mercedes outside an airport departures entrance",
                  "Choose a car that fits your bags for hotel, home or office pickup. Check the departure terminal and allow for London traffic and airline check-in deadlines.",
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
            <p className={s["kicker"]}>London and beyond</p>
            <h2>Popular Destinations from Heathrow Airport</h2>
            <div className={s["grid"]}>
              {destinations.map(([id, title, text, alt]) => (
                <Reveal key={id}>
                  <article>
                    <img
                      loading="lazy"
                      src={img(id)}
                      srcSet={img(id + "-420") + " 420w, " + img(id) + " 840w"}
                      sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 360px"
                      width={840}
                      height={504}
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
              <a className="underline" href="/photo-credits/#lhr-destinations-title">
                Photography credits and licences
              </a>
            </p>
          </div>
        </section>
        <Fleet
          heading="Our Premium Fleet"
          caption="Planning private Heathrow airport transfers? Start with the number of people and cases travelling together. Compare executive and luxury options for business travel, or MPVs and minibuses for families and groups. Check seats and luggage together. Models are examples. Book This Vehicle opens the planner without reserving a car."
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
              alt="Passengers beneath the curved roof of Heathrow Terminal 5"
              loading="lazy"
            />
            <div>
              <p className={s["kicker"]}>At the airport</p>
              <h2>Heathrow Airport Pickup and Terminal Information</h2>
              <p>
                London Heathrow Airport (LHR) is in Greater London, England. Check your flight
                against{" "}
                <a href="https://www.heathrow.com/at-the-airport/terminal-guides">
                  Heathrow’s four passenger terminals
                </a>{" "}
                before arranging either leg.
              </p>
              <dl className={styles["terminals"]}>
                <dt>Terminal 2 &amp; Terminal 3</dt>
                <dd>
                  These terminals share rail stations, but have separate arrivals halls. Name the
                  correct building for pickup and follow your airline’s departure signs on the way
                  back.
                </dd>
                <dt>Terminal 4 &amp; Terminal 5</dt>
                <dd>
                  Each has its own stations and road approach. Give the terminal number with the
                  flight details. For departures, check the destination on the train or the driver’s
                  route before leaving.
                </dd>
              </dl>
              <p>
                <strong>Collecting passengers.</strong> Follow the agreed{" "}
                <a href="https://www.heathrow.com/transport-and-directions/heathrow-parking/passenger-pick-up">
                  pickup instructions
                </a>{" "}
                for Terminal Parking. The free Park &amp; Ride pickup concession excludes private
                hire. Charged{" "}
                <a href="https://www.heathrow.com/transport-and-directions/terminal-drop-off-charge">
                  terminal forecourts
                </a>{" "}
                are for drop-offs only.
              </p>
              <p>
                For a{" "}
                <a href="https://www.heathrow.com/transport-and-directions/by-taxi-or-mini-cab">
                  London black cab
                </a>
                , follow signs to the official rank. For a pre-booked chauffeur, meet your named
                contact instead.
              </p>
              <p>
                Request{" "}
                <a href="https://www.heathrow.com/at-the-airport/assistance-and-accessibility">
                  airport assistance
                </a>{" "}
                through your airline in advance. Separately confirm vehicle access and space for
                mobility equipment.
              </p>
            </div>
          </Reveal>
        </div>
        <section className={[s["compare"], styles["transport"]].join(" ")}>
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
                        <td data-label={columns[i + 1]} key={columns[i + 1]}>
                          {c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              <a href="https://www.heathrow.com/transport-and-directions/by-rail-or-train/heathrow-express">
                Heathrow Express
              </a>{" "}
              links Terminal 5 and Heathrow Central (Terminals 2 and 3) with London Paddington. From
              Terminal 4, take the connecting train to Heathrow Central first.
            </p>
            <p>
              The{" "}
              <a href="https://www.heathrow.com/transport-and-directions/by-rail-or-train/elizabeth-line">
                Elizabeth line
              </a>{" "}
              also serves Paddington and continues across London. For South Kensington, consider the{" "}
              <a href="https://www.heathrow.com/transport-and-directions/by-rail-or-train/london-underground">
                Piccadilly line
              </a>
              . Check Transport for London for service changes before setting out.
            </p>
            <p>
              The{" "}
              <a href="https://www.heathrow.com/transport-and-directions/by-coach-or-bus/local-buses">
                Central Bus Station
              </a>{" "}
              is near Terminals 2 and 3. Some services call at Terminals 4 and 5. For an onward
              coach to another airport, check the departure stop and baggage allowance on your
              ticket.
            </p>
          </div>
        </section>
        <section className={s["faq"]} id="faq">
          <h2>Frequently Asked Questions About Heathrow Airport Taxi Services</h2>
          <Accordion
            type="single"
            collapsible
            className="[&_[role=region][data-state=closed]]:hidden"
          >
            {heathrowFaqs.map(({ q, a }) => (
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
            src={img("westminster")}
            srcSet={img("westminster-800") + " 800w, " + img("westminster") + " 1600w"}
            sizes="100vw"
            width={1600}
            height={800}
            alt="Westminster Bridge and Big Ben above the River Thames at night"
          />
          <div className={s["shell"]}>
            <h2>Your London Journey Starts Here</h2>
            <p className={s["lead"]}>
              Plan your private journey from Heathrow Airport to London, cruise ports and
              destinations across the United Kingdom.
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

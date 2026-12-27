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
import { comparison, destinations, romeFaqs } from "@/lib/airports/romeLanding";
import { romeHero, romeImageAlt } from "@/lib/airports/romeSeo";
import s from "../paris/Paris.module.css";
import styles from "./Rome.module.css";

const img = (name: string) => "/images/rome-fco/" + name + ".webp";
const columns = [
  "Consideration",
  "Private transfer",
  "Official airport taxi",
  "Leonardo Express",
  "FL1 regional train",
  "Airport bus",
];
const steps = [
  {
    icon: MapPin,
    title: "Plan Your Journey",
    text: "Preview your FCO pickup, destination, local date and time.",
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
    "Choose a direct ride from arrivals to your Rome address without moving cases between trains.",
  ],
  [
    CarFront,
    "Premium Vehicle Options",
    "Compare a sedan for a hotel stay with a larger vehicle for a cruise party and its luggage.",
  ],
  [
    BriefcaseBusiness,
    "Business and Executive Travel",
    "Give the visitor entrance for an office in EUR or the meeting point for a conference in Rome.",
  ],
  [
    Users,
    "Family and Group Travel",
    "Keep your party together by checking seating, pushchairs and extra bags against one vehicle’s capacity.",
  ],
  [
    Ship,
    "Cruise Port Transportation",
    "Plan around your ship’s boarding window and check the permitted drop-off with the cruise line.",
  ],
  [
    Route,
    "Long-Distance Private Transfers",
    "Continue beyond Lazio without returning to central Rome. Discuss comfort stops for the journey north or south.",
  ],
] as const;
const options = [
  [
    MapPin,
    "Standard Airport Pickup",
    "Ask for the collection point, walking directions from your terminal and a way to recognise the car.",
  ],
  [
    Contact,
    "Meet & Greet",
    "Prefer to meet inside arrivals? Ask whether a driver can wait with a name board and agree what it should say.",
  ],
  [
    MessageCircle,
    "Arrival Support",
    "Check whom to call if baggage reclaim takes longer than expected. Arrange any help with heavy cases in advance.",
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

export function RomeAirportPage({ airport }: { airport: Airport }) {
  return (
    <>
      <SiteHeader homepage={false} />
      <main id="main-content" tabIndex={-1} className={[s["page"], styles["rome"]].join(" ")}>
        <section className={[s["hero"], styles["arrival"]].join(" ")}>
          <img
            className={s["backdrop"]}
            width={1920}
            height={800}
            src={romeHero}
            srcSet={img("transfer-960") + " 960w, " + romeHero + " 1920w"}
            sizes="(max-width: 767px) 150vw, 100vw"
            fetchPriority="high"
            alt={romeImageAlt}
          />
          <div className={s["shell"]}>
            <div className="motion-safe:animate-rise">
              <p className={s["kicker"]}>Arrive in Rome. Travel in comfort.</p>
              <h1>Rome Airport Taxi &amp; Chauffeur Service</h1>
              <p className={s["lead"]}>
                Plan comfortable private transportation from Rome Fiumicino Airport (FCO) to your
                hotel, business destination, cruise port or onward journey across Italy.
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
              alt="Illustration of a chauffeur opening a black Mercedes rear door for a guest outside a Rome hotel"
              loading="lazy"
            />
            <div>
              <p className={s["kicker"]}>Private transfers</p>
              <h2>Private Airport Taxi Services in Rome</h2>
              <p>
                A Rome Airport taxi can take you from arrivals to a hotel, meeting or cruise
                connection. Start with the address where you need to step out. For a historic-centre
                hotel, ask reception for a street entrance the driver can reach with your luggage.
              </p>
              <p>
                Use <a href="/">Europe Airport Taxi</a> to compare{" "}
                <a href="/services/">chauffeur and transfer services</a> for your party. Continuing
                across Italy? Our <a href="/services/city-to-city-transfers/">city-to-city guide</a>{" "}
                helps you plan onward travel without a change in Rome.
              </p>
              <ul>
                {[
                  "Fiumicino pickups and departures",
                  "City centre hotels and Vatican City visits",
                  "Business and executive journeys",
                  "Family and group transport",
                  "Civitavecchia Cruise Port connections",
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
                  "Confirm your terminal, meeting point, passenger count and bags before flying. Save the driver’s number and report delays or changes before leaving arrivals.",
                ],
                [
                  PlaneTakeoff,
                  "Airport Departures",
                  img("departure"),
                  "Illustration of a chauffeur assisting passengers with luggage beside a Mercedes outside an airport departures entrance",
                  "For pickup at a hotel, home or office, choose a car that fits your cases. Check the departure terminal and allow for traffic before your airline’s check-in deadline.",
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
            <p className={s["kicker"]}>From the capital to the coast</p>
            <h2>Popular Destinations from Rome Fiumicino Airport</h2>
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
              <a className="underline" href="/photo-credits/">
                Photography credits and licences
              </a>
            </p>
          </div>
        </section>
        <Fleet
          heading="Our Premium Fleet"
          caption="For private Fiumicino airport transfers, a sedan suits solo travellers and couples. Compare executive and luxury options for business travel, or MPVs and minibuses for families and groups. Check seats and luggage together. Models are examples. Book This Vehicle opens the planner without reserving a car."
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
              alt="Covered walkway beside the terminal at Rome Fiumicino Airport"
              loading="lazy"
            />
            <div>
              <p className={s["kicker"]}>At the airport</p>
              <h2>Rome Fiumicino Airport Pickup and Terminal Information</h2>
              <p>
                <strong>Terminal 1 or Terminal 3?</strong> At Leonardo da Vinci–Fiumicino Airport
                (FCO), check your flight on the Aeroporti di Roma screens. Follow Arrivals after
                baggage reclaim and customs. For a return trip, use the Departures area for your
                airline.
              </p>
              <p>
                <strong>Private pickup or taxi rank?</strong> Use the meeting details supplied by
                your chauffeur. For an official taxi, follow signs at{" "}
                <a href="https://060608.comune.roma.it/mobilita/in-aereo/aeroporto-di-fiumicino-leonardo-da-vinci-collegamenti-e-servizi-5316">
                  T1 or T3 arrivals
                </a>
                . Look for a white car with a TAXI roof sign and licence number.
              </p>
              <p>
                <strong>Accessible travel.</strong> Request{" "}
                <a href="https://europa.eu/youreurope/citizens/travel/transport-disability/reduced-mobility/index_en.htm">
                  airport assistance
                </a>{" "}
                through your airline. Separately, confirm space for mobility equipment and any
                boarding help you need in the car.
              </p>
              <p>
                <strong>Flying from Rome Ciampino Airport?</strong> Ciampino (CIA) is a different
                airport. Allow for baggage collection, a road transfer and check-in for your next
                flight.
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
              <a href="https://www.trenitalia.com/en/services/connections-to-and-from-rome-fiumicino-airport.html">
                Trenitalia
              </a>{" "}
              runs the non-stop Leonardo Express to Rome Termini (Roma Termini) and the FL1 regional
              train to stations including Tiburtina. Compare the walk from your hotel with{" "}
              <a href="https://www.terravision.eu/airport_transfer/bus-fiumicino-airport-rome/">
                airport bus stops
              </a>{" "}
              before choosing a route.
            </p>
            <p>
              <a href="https://romamobilita.it/muoversi-a-roma/taxi/">
                Rome’s regulated taxi fares
              </a>{" "}
              include a fixed fare for qualifying journeys within the Aurelian Walls. Check the
              exact address and the licensing municipality. A private chauffeur quotes separately
              for the agreed journey.
            </p>
          </div>
        </section>
        <section className={s["faq"]} id="faq">
          <h2>Frequently Asked Questions About Rome Airport Taxi Services</h2>
          <Accordion
            type="single"
            collapsible
            className="[&_[role=region][data-state=closed]]:hidden"
          >
            {romeFaqs.map(({ q, a }) => (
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
            src={img("sunset")}
            srcSet={img("sunset-800") + " 800w, " + img("sunset") + " 1600w"}
            sizes="100vw"
            width={1600}
            height={800}
            alt="Golden sunset on the arches of the Colosseum in Rome"
          />
          <div className={s["shell"]}>
            <h2>Your Rome Journey Starts Here</h2>
            <p className={s["lead"]}>
              Plan your private journey from Fiumicino Airport to Rome, cruise ports and
              destinations across Italy.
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

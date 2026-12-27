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
import { comparison, destinations, barcelonaFaqs } from "@/lib/airports/barcelonaLanding";
import { barcelonaHero, barcelonaImageAlt } from "@/lib/airports/barcelonaSeo";
import s from "../paris/Paris.module.css";
import styles from "./Barcelona.module.css";

const img = (name: string) => "/images/barcelona-bcn/" + name + ".webp";
const columns = [
  "Consideration",
  "Private transfer",
  "Official airport taxi",
  "Train",
  "Metro",
  "Airport bus",
];
const steps = [
  {
    icon: MapPin,
    title: "Plan Your Journey",
    text: "Enter your terminal, destination and local travel details to preview the route.",
  },
  {
    icon: CarFront,
    title: "Choose Your Vehicle",
    text: "Match the seats and boot space to your party, including cruise cases or beach gear.",
  },
  {
    icon: ClipboardCheck,
    title: "Confirm Your Arrangements",
    text: "Contact the provider separately to agree the fare, pickup point and vehicle.",
  },
  {
    icon: Route,
    title: "Travel in Comfort",
    text: "Keep your confirmation handy and meet the driver at the agreed location.",
  },
];
const benefits = [
  [
    DoorOpen,
    "Private Airport Journeys",
    "Go straight from El Prat to your hotel without carrying bags through a station change.",
  ],
  [
    CarFront,
    "Premium Vehicle Options",
    "Compare an executive sedan for a client pickup with a spacious MPV for a resort stay.",
  ],
  [
    BriefcaseBusiness,
    "Business and Executive Travel",
    "Give the pavilion and entrance for an event at Fira Gran Via so you arrive near registration.",
  ],
  [
    Users,
    "Family and Group Travel",
    "Plan space for the whole family, including child seats, a folding pushchair and cabin bags.",
  ],
  [
    Ship,
    "Cruise Port Transportation",
    "Match your pickup to the boarding window and check the terminal on your cruise documents.",
  ],
  [
    Route,
    "Convenient Coastal Transfers",
    "Plan a direct ride to your villa or resort and agree a stop for the keys if reception is elsewhere.",
  ],
] as const;
const options = [
  [
    MapPin,
    "Standard Airport Pickup",
    "Confirm your terminal and ask for walking directions from arrivals to the collection point. Check how you’ll recognise the vehicle.",
  ],
  [
    Contact,
    "Meet & Greet",
    "If you’d like a welcome inside the terminal, ask whether the driver can carry a name board and where to look for it.",
  ],
  [
    MessageCircle,
    "Arrival Support",
    "Agree how to reach the driver if luggage is delayed. For help with extra cases or mobility equipment, describe what you need before flying.",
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

export function BarcelonaAirportPage({ airport }: { airport: Airport }) {
  return (
    <>
      <SiteHeader homepage={false} />
      <main id="main-content" tabIndex={-1} className={s["page"]}>
        <section className={[s["hero"], styles["arrival"]].join(" ")}>
          <img
            className={s["backdrop"]}
            width={1920}
            height={800}
            src={barcelonaHero}
            srcSet={img("transfer-960") + " 960w, " + barcelonaHero + " 1920w"}
            sizes="(max-width: 767px) 150vw, 100vw"
            fetchPriority="high"
            alt={barcelonaImageAlt}
          />
          <div className={s["shell"]}>
            <div className="motion-safe:animate-rise">
              <p className={s["kicker"]}>Arrive in Barcelona. Travel in comfort.</p>
              <h1>Barcelona Airport Taxi &amp; Chauffeur Service</h1>
              <p className={s["lead"]}>
                Plan comfortable private transportation from Barcelona-El Prat Airport (BCN) to your
                hotel, business destination or onward journey along the Mediterranean coast.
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
              alt="Illustration of a chauffeur opening a black Mercedes rear door for a guest outside a Barcelona hotel"
              loading="lazy"
            />
            <div>
              <p className={s["kicker"]}>Private transfers</p>
              <h2>Private Airport Taxi Services in Barcelona</h2>
              <p>
                Planning a Barcelona airport to hotel transfer? Give the street entrance as well as
                the hotel name. If you’re sailing from Barcelona Cruise Port, use the ship’s
                assigned terminal and check the boarding deadline before choosing a pickup time.
              </p>
              <p>
                <a href="/">Europe Airport Taxi</a> helps you compare{" "}
                <a href="/services/">private chauffeur services</a> for city stays, conferences and
                family holidays. For a longer journey across Catalonia, use our{" "}
                <a href="/services/city-to-city-transfers/">city-to-city transfer guide</a> to plan
                stops and luggage space.
              </p>
              <ul>
                {[
                  "El Prat pickups and departures",
                  "City centre hotels and apartments",
                  "Business and executive travel",
                  "Families and larger groups",
                  "Cruise terminals and coastal resorts",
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
                  "Check your arrival terminal and agree a meeting point after baggage reclaim. Share passenger numbers, luggage and accessibility needs. Save the driver’s contact details before flying.",
                ],
                [
                  PlaneTakeoff,
                  "Airport Departures",
                  img("departure"),
                  "Illustration of a chauffeur assisting passengers with luggage beside a Mercedes van outside an airport departures entrance",
                  "For a hotel or home pickup, check whether your flight leaves from T1 or T2. Allow for traffic and time to reach the check-in desk before your airline’s deadline.",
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
            <h2>Popular Destinations from Barcelona-El Prat Airport</h2>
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
          caption="For private Barcelona airport transfers, compare both seats and luggage capacity. Check bulky items separately, especially when travelling with cruise luggage or a pushchair. Models are examples. Book This Vehicle opens the planner without reserving a car."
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
              alt="Exterior of Terminal 1 at Barcelona-El Prat Airport"
              loading="lazy"
            />
            <div>
              <p className={s["kicker"]}>At the airport</p>
              <h2>Barcelona Airport Pickup and Terminal Information</h2>
              <p>
                <strong>Check your flight.</strong> Josep Tarradellas Barcelona-El Prat Airport
                (BCN) serves Barcelona, Spain. Terminal 1 and Terminal 2 are separate. At T2, check
                whether your instructions specify T2A, T2B or T2C. Aena runs a{" "}
                <a href="https://www.aena.es/en/josep-tarradellas-barcelona-el-prat/airport-services/free-transport-between-terminals.html">
                  free inter-terminal shuttle
                </a>
                .
              </p>
              <p>
                <strong>Find your ride.</strong> For a pre-arranged transfer, follow your provider’s
                meeting instructions. Aena lists{" "}
                <a href="https://www.aena.es/en/josep-tarradellas-barcelona-el-prat/getting-there/taxi.html">
                  official black and yellow taxis
                </a>{" "}
                outside arrivals at T1 on the ground floor and opposite T2A, T2B and T2C.
              </p>
              <p>
                <strong>Changing to rail?</strong> Follow signs at T2 for the{" "}
                <a href="https://www.aena.es/en/josep-tarradellas-barcelona-el-prat/getting-there/trains.html">
                  Renfe R2 Nord train
                </a>{" "}
                to Barcelona Sants. From T1, allow time for the shuttle. Barcelona Metro line L9 Sud
                serves both terminals and connects to other lines for the centre.
              </p>
              <p>
                <strong>Accessibility.</strong> Arrange{" "}
                <a href="https://airportcities.aena.es/en/web/josep-tarradellas-barcelona-el-prat/airport-services/barrier-free-assistance-service">
                  Aena’s Barrier Free assistance
                </a>{" "}
                for the airport. Confirm vehicle access and space for mobility aids separately with
                your driver.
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
              For Plaça de Catalunya, check{" "}
              <a href="https://aerobusbarcelona.es/en/faqs/">Aerobús stops</a> on A1 for T1 or A2
              for T2. For the metro, check{" "}
              <a href="https://www.tmb.cat/en/visit-barcelona/public-transport/metro-airport">
                TMB’s airport ticket rules
              </a>{" "}
              before travelling. Compare the walk from your stop to the hotel as well as any
              changes.
            </p>
          </div>
        </section>
        <section className={s["faq"]} id="faq">
          <h2>Frequently Asked Questions About Barcelona Airport Taxi Services</h2>
          <Accordion
            type="single"
            collapsible
            className="[&_[role=region][data-state=closed]]:hidden"
          >
            {barcelonaFaqs.map(({ q, a }) => (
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
            src={img("skyline")}
            srcSet={img("skyline-800") + " 800w, " + img("skyline") + " 1600w"}
            sizes="100vw"
            width={1600}
            height={800}
            alt="Evening light over Barcelona’s harbour, skyline and hills"
          />
          <div className={s["shell"]}>
            <h2>Your Barcelona Journey Starts Here</h2>
            <p className={s["lead"]}>
              Plan your private journey from Barcelona-El Prat Airport to the city, coastal resorts
              and destinations across Catalonia.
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

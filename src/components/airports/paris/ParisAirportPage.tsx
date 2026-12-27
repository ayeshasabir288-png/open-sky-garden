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
import { comparison, destinations, parisFaqs } from "@/lib/airports/parisLanding";
import { parisHero, parisImageAlt } from "@/lib/airports/parisSeo";
import { GALLERY } from "@/lib/airports/gallery";
import chauffeur from "@/assets/arrival/arrival-meet-and-greet.webp";
import s from "./Paris.module.css";

const img = (name: string) => "/images/paris-cdg/" + name + ".webp";
const columns = ["Consideration", "Private taxi or chauffeur", "Train · RER B", "Bus"];
const steps = [
  {
    icon: MapPin,
    title: "Enter Your Pickup Location",
    text: "Start with your CDG terminal or your address in Paris.",
  },
  {
    icon: Route,
    title: "Choose Your Destination",
    text: "Add your destination, date, time and passenger count.",
  },
  {
    icon: CarFront,
    title: "Select Your Vehicle",
    text: "Compare seats and suitcase space in the fleet above. Your choice is for planning only.",
  },
  {
    icon: ClipboardCheck,
    title: "Review Your Journey",
    text: "Use Search Transfer to preview your route and travel details.",
  },
];
const benefits = [
  [
    DoorOpen,
    "Door-to-Door Transportation",
    "Plan private transportation between your airport terminal and final destination.",
  ],
  [
    CarFront,
    "Premium Vehicle Options",
    "Explore comfortable sedans, executive vehicles, spacious MPVs and minibuses.",
  ],
  [
    CalendarCheck,
    "Personalised Pickup Arrangements",
    "Plan your collection around your terminal, luggage and travel requirements.",
  ],
  [
    BriefcaseBusiness,
    "Business & Executive Travel",
    "Choose transportation suited to business appointments, conferences and corporate journeys.",
  ],
  [
    Users,
    "Family & Group Travel",
    "Compare passenger and luggage capacities to find a suitable vehicle for your group.",
  ],
  [
    Route,
    "Flexible Airport Journeys",
    "Plan airport-to-hotel, city centre and onward journeys around your individual requirements.",
  ],
] as const;
const options = [
  [
    MapPin,
    "Standard Airport Pickup",
    "For a CDG airport taxi booked in advance, ask where to wait after baggage reclaim and how to identify the car.",
  ],
  [Contact, "Meet & Greet", "Ask whether a driver can meet you in arrivals with a name board."],
  [
    MessageCircle,
    "Arrival Support",
    "Keep the provider’s contact number handy in case you cannot find the agreed meeting point.",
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

export function ParisAirportPage({ airport }: { airport: Airport }) {
  const hall = GALLERY["CDG"]?.[0] ?? airport.photo;
  return (
    <>
      <SiteHeader homepage={false} />
      <main id="main-content" tabIndex={-1} className={s["page"]}>
        <section className={s["hero"]}>
          <img
            className={s["backdrop"]}
            src={parisHero}
            srcSet={img("arrival-960") + " 960w, " + parisHero + " 1920w"}
            sizes="(max-width: 767px) 150vw, 100vw"
            fetchPriority="high"
            alt={parisImageAlt}
          />
          <div className={s["shell"]}>
            <div className="motion-safe:animate-rise">
              <p className={s["kicker"]}>Arrive in Paris. Travel in comfort.</p>
              <h1>Paris Airport Taxi &amp; Chauffeur Service</h1>
              <p className={s["lead"]}>
                Plan comfortable private transportation from Paris Charles de Gaulle Airport (CDG)
                to your hotel, business destination, Disneyland Paris or another agreed destination.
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
              src={img("seine")}
              alt="The Eiffel Tower and the River Seine in Paris"
              loading="lazy"
            />
            <div>
              <p className={s["kicker"]}>Private transfers</p>
              <h2>Private Airport Taxi Services in Paris</h2>
              <p>
                <a href="/">Europe Airport Taxi</a> helps you plan a private Paris airport taxi from
                CDG to your hotel, meeting or onward destination. For a return trip, start with your
                airline’s check-in deadline and agree a pickup time at your address.
              </p>
              <p>
                Compare our <a href="/services/">transport services</a> for business trips, family
                holidays and group travel. Going beyond Paris? Check the{" "}
                <a href="/services/city-to-city-transfers/">city-to-city transfer guide</a> before
                choosing a vehicle.
              </p>
              <ul>
                {[
                  "Airport pickups and departures",
                  "Hotel transfers and Paris city centre journeys",
                  "Business and executive transportation",
                  "Family and group travel",
                  "Journeys to Disneyland Paris",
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
                  chauffeur,
                  "Confirm your terminal, meeting point and driver contact details. Share your passenger and luggage counts, then report any flight delay or terminal change.",
                ],
                [
                  PlaneTakeoff,
                  "Airport Departures",
                  img("departures"),
                  "Choose a car that fits your bags. For pickup at a hotel, home or office, allow for traffic and check your terminal and airline’s bag drop deadline.",
                ],
              ] as const
            ).map(([Icon, title, src, text]) => (
              <article key={title}>
                <img loading="lazy" src={src} alt="" />
                <div>
                  <Icon size={28} aria-hidden />
                  <h2>{title}</h2>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </section>
          <section className={s["pickup"]}>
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
            <h2>Popular Destinations from Paris Charles de Gaulle Airport</h2>
            <div className={s["grid"]}>
              {destinations.map(([id, title, text, alt]) => (
                <Reveal key={id}>
                  <article>
                    <img loading="lazy" src={img(id)} alt={alt} />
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
              The airport pickup scene is AI-generated. The arrivals and departures images are
              illustrations.{" "}
              <a className="underline" href="/photo-credits/">
                Photography credits and licences
              </a>
            </p>
          </div>
        </section>
        <Fleet
          heading="Our Premium Fleet"
          caption="For Paris airport transfers, a sedan suits solo travellers, couples or business passengers with up to two suitcases. For families, groups or extra bags, compare MPVs and minibuses. Models are examples. Book This Vehicle opens the planner without reserving a car."
          categoryLabels={{ MPV: "Premium MPV", Minibus: "Premium Minibus" }}
        />
        <div className={s["fleetLink"]}>
          <a href="/fleet/">
            Explore Full Fleet <ArrowRight size={17} />
          </a>
        </div>
        <section className={s["benefits"]}>
          <div className={s["shell"]}>
            <h2>Why Choose Us for Your Paris Airport Journey?</h2>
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
        <HowItWorks heading="Plan Your Paris Airport Journey in Four Simple Steps" steps={steps} />
        <div className={s["shell"]}>
          <Reveal className={s["split"] ?? ""}>
            <img src={hall.src} alt={hall.alt} loading="lazy" />
            <div>
              <p className={s["kicker"]}>At the airport</p>
              <h2>Charles de Gaulle Airport Pickup &amp; Terminal Information</h2>
              <p>
                <strong>Terminal 1.</strong> Follow arrivals signs after reclaim and use the meeting
                point confirmed for your flight.
              </p>
              <p>
                <strong>Terminal 2.</strong> Include the letter on your flight details, such as 2E
                or 2F. The halls have different access routes.
              </p>
              <p>
                <strong>Terminal 3.</strong> Follow the signs for Roissypôle for access to CDGVAL
                and the RER B.
              </p>
              <p>
                The free CDGVAL connects Terminal 1, Roissypôle for Terminal 3 and Terminal 2. Paris
                Aéroport plans to switch to terminal numbers 1 to 7 on{" "}
                <a href="https://www.extime.com/fr/paris/les-terminaux-de-paris-cdg-changent-de-nom">
                  16 March 2027
                </a>
                . Recheck the name on your flight before agreeing a meeting point.
              </p>
              <div className={s["links"]}>
                <a href={airport.website}>Paris Aéroport</a>
                <a href={airport.sources.find((x) => x.scope.includes("CDGVAL"))?.url}>
                  Airport guide (PDF)
                </a>
              </div>
            </div>
          </Reveal>
        </div>
        <section className={s["compare"]}>
          <div className={s["shell"]}>
            <h2>Paris Airport Taxi, Train or Bus — Which Suits Your Journey?</h2>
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
              For a local taxi, follow signs to the official rank. For a train to Gare du Nord,
              check{" "}
              <a href="https://www.sncf-connect.com/ile-de-france/rer/ligne-rer-b">
                SNCF’s RER B route
              </a>
              . Compare the full trip to your address with{" "}
              <a href="https://www.iledefrance-mobilites.fr/">Île-de-France Mobilités</a>.
            </p>
          </div>
        </section>
        <section className={s["faq"]} id="faq">
          <h2>Frequently Asked Questions About Paris Airport Taxi Services</h2>
          <Accordion
            type="single"
            collapsible
            className="[&_[role=region][data-state=closed]]:hidden"
          >
            {parisFaqs.map(({ q, a }) => (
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
          <img className={s["backdrop"]} loading="lazy" src={img("skyline")} alt="" />
          <div className={s["shell"]}>
            <p className={s["kicker"]}>Your Paris journey starts here</p>
            <h2>Arrive in Paris and Travel Your Way</h2>
            <p className={s["lead"]}>
              Choose a suitable vehicle and plan private transportation between Charles de Gaulle
              Airport and your next destination.
            </p>
            <Actions />
          </div>
        </section>
        <RelatedAirports airport={airport} />
      </main>
      <SiteFooter homepage={false} />
    </>
  );
}

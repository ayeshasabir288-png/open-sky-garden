import { useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import cta from "@/assets/cta-panorama.jpg";
import { Eyebrow, Logo, Reveal } from "./primitives";
import { NAV } from "./SiteHeader";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { AIRPORTS } from "@/lib/airports";

type FaqLink = { text: string; label: string } & (
  { to: "/countries/" | "/airports/" } | { hash: string }
);

/**
 * `a` is the full plain-text answer (also used for the page's FAQ structured data).
 * `links` turn exact phrases inside that answer into links to existing pages or sections.
 */
export const FAQS: { q: string; a: string; links?: FaqLink[] }[] = [
  {
    q: "How do I arrange a private airport transfer?",
    a: "Enter your pickup location, destination, travel date, time and passenger count in our journey planner. Online booking confirmation is not yet available.",
    links: [{ text: "journey planner", hash: "book", label: "Go to the journey planner form" }],
  },
  {
    q: "Does Europe Airport Taxi operate 24/7?",
    a: "Our transfer service is designed for day and night travel, subject to local vehicle availability and advance booking requirements.",
  },
  {
    q: "Which European countries do you cover?",
    a: "Explore our Countries and Airports directories. Service availability is confirmed for your specific location and journey.",
    links: [
      { text: "Countries", to: "/countries/", label: "Open the Countries directory" },
      { text: "Airports", to: "/airports/", label: "Open the Airports directory" },
    ],
  },
  {
    q: "How is my airport transfer price calculated?",
    a: "Our planned pricing system will calculate fares based on distance, travel time, vehicle category and applicable local charges.",
  },
  {
    q: "What is the difference between Standard Pickup and Meet & Greet?",
    a: "Standard Pickup uses an agreed airport meeting point. Meet & Greet allows you to meet your chauffeur inside the terminal with a name sign, where available.",
    links: [
      {
        text: "Meet & Greet",
        hash: "airport-pickup",
        label: "See the airport pickup options: Meet & Greet and Standard Pickup",
      },
    ],
  },
  {
    q: "What happens if my flight is delayed?",
    a: "Contact our team if your arrival time changes. Automatic flight monitoring is planned for our future booking system.",
  },
  {
    q: "What information is needed for airport pickup?",
    a: "Provide your arrival airport, flight number, arrival date and time, destination, passenger count and luggage requirements.",
  },
  {
    q: "Which vehicle should I choose for my passengers and luggage?",
    a: "Our sedans accommodate up to 3 passengers and 2 suitcases. MPVs accommodate up to 7 passengers and 6 suitcases. Minibuses accommodate 8–16 passengers, depending on configuration.",
    links: [
      {
        text: "sedans",
        hash: "fleet",
        label: "See sedans and other vehicles in the fleet section",
      },
    ],
  },
  {
    q: "Can I arrange a return or city-to-city transfer?",
    a: "Yes. We offer private city-to-city and return journey options, subject to route and vehicle availability.",
  },
  {
    q: "Which payment methods will be available?",
    a: "Our planned booking platform will support online card payments, payments to drivers, payment links and corporate invoicing.",
  },
  {
    q: "Can I arrange business or group transportation?",
    a: "Yes. Our service options include executive transfers, corporate travel, family transportation and larger group journeys.",
    links: [
      {
        text: "corporate travel",
        hash: "business",
        label: "See the Business & Corporate Travel section",
      },
    ],
  },
  {
    q: "Can I cancel or change my transfer?",
    a: "Cancellation and amendment conditions will depend on the country, vehicle category and service selected. Applicable terms will be provided before booking confirmation.",
  },
];

const FAQ_LINK =
  "font-semibold text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** Renders the answer text, turning the first occurrence of each link phrase into a link. */
function FaqAnswer({ a, links = [] }: { a: string; links?: FaqLink[] }) {
  const parts: ReactNode[] = [];
  let rest = a;
  for (const l of links) {
    const at = rest.indexOf(l.text);
    if (at < 0) continue;
    parts.push(rest.slice(0, at));
    parts.push(
      "to" in l ? (
        <Link key={l.text} to={l.to} aria-label={l.label} className={FAQ_LINK}>
          {l.text}
        </Link>
      ) : (
        <a key={l.text} href={`#${l.hash}`} aria-label={l.label} className={FAQ_LINK}>
          {l.text}
        </a>
      ),
    );
    rest = rest.slice(at + l.text.length);
  }
  parts.push(rest);
  return <p>{parts}</p>;
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = FAQS.length - 1;
    const next =
      e.key === "ArrowDown"
        ? (i + 1) % FAQS.length
        : e.key === "ArrowUp"
          ? (i + last) % FAQS.length
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    document.getElementById(`${base}-b${next}`)?.focus();
  };
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-pale py-16 md:py-20">
      {/* Without scripts every answer stays readable. */}
      <noscript>
        <style>{`.faq-panel{grid-template-rows:1fr!important;visibility:visible!important}`}</style>
      </noscript>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <Eyebrow>Your questions, answered</Eyebrow>
          <h2
            id="faq-title"
            className="mt-4 text-[2rem] font-extrabold leading-[1.12] text-navy sm:text-4xl md:text-5xl"
          >
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
          <p className="mt-5 leading-7 text-muted-foreground">
            Everything you need to know about planning your private transfer with Europe Airport
            Taxi.
          </p>
        </Reveal>
        <div className="faq-list mx-auto mt-10 max-w-[60rem] divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} className="faq-row">
                <div
                  className={cn(
                    "px-5 transition-colors duration-200 hover:bg-pale/60 sm:px-7",
                    isOpen && "bg-pale/40",
                  )}
                >
                  <h3>
                    <button
                      type="button"
                      id={`${base}-b${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`${base}-p${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      onKeyDown={(e) => onKey(e, i)}
                      className={cn(
                        "flex min-h-14 w-full items-center justify-between gap-4 py-5 text-left font-display text-base font-bold transition-colors duration-200 hover:text-primary focus-visible:outline-2 focus-visible:outline-ring sm:text-lg",
                        isOpen ? "text-primary" : "text-navy",
                      )}
                    >
                      <span className="min-w-0 [overflow-wrap:anywhere]">{f.q}</span>
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-pale text-primary ring-1 ring-primary/15">
                        <svg
                          viewBox="0 0 24 24"
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          aria-hidden
                        >
                          <path d="M5 12h14" />
                          <path
                            d="M12 5v14"
                            className={cn(
                              "origin-center transition-[rotate,opacity] duration-300 ease-out",
                              isOpen && "rotate-90 opacity-0",
                            )}
                          />
                        </svg>
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`${base}-p${i}`}
                    role="region"
                    aria-labelledby={`${base}-b${i}`}
                    data-open={isOpen}
                    className="faq-panel"
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div className="pb-6 pr-10 leading-relaxed text-muted-foreground sm:pr-12">
                        <FaqAnswer a={f.a} {...(f.links ? { links: f.links } : {})} />
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="px-3 py-12 sm:px-6 md:py-16">
      <Reveal>
        <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2rem] px-6 py-16 text-center sm:px-12 md:py-20">
          <img
            src={cta}
            alt=""
            width={1920}
            height={832}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-teal opacity-85 mix-blend-multiply" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-overlay/50 to-transparent" />
          <h2
            id="cta-title"
            className="mx-auto max-w-2xl text-4xl font-extrabold text-primary-foreground sm:text-5xl md:text-6xl"
          >
            Your Next Journey Starts Here
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-primary-foreground/85">
            Plan your airport transfer in a few simple steps.
          </p>
          <a
            href="#book"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-card px-7 py-4 font-semibold text-primary shadow-float transition-transform hover:-translate-y-0.5"
          >
            Plan Your Transfer <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </Reveal>
    </section>
  );
}

export function SiteFooter({ homepage = true }: { homepage?: boolean }) {
  return (
    <footer id="contact" className="bg-navy text-navy-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1fr]">
        <div>
          <Logo inverted />
          <p className="mt-5 max-w-xs text-sm leading-6 text-navy-foreground/75">
            Airport taxi and private transfer planning for travellers moving between European
            airports, cities and destinations.
          </p>
        </div>
        <nav aria-label="Footer">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-primary-bright">
            Navigate
          </h3>
          <ul className="mt-4 grid gap-2 text-sm text-navy-foreground/75">
            {NAV.map((n) => (
              <li key={n.href}>
                {n.label === "Airports" ? (
                  <Link to="/airports/" className="hover:text-primary-bright">
                    {n.label}
                  </Link>
                ) : n.label === "Countries" ? (
                  <Link to="/countries/" className="hover:text-primary-bright">
                    {n.label}
                  </Link>
                ) : n.label === "About" || n.label === "Contact" ? (
                  <Link
                    to={n.label === "Contact" ? "/contact/" : "/about/"}
                    className="hover:text-primary-bright"
                  >
                    {n.label}
                  </Link>
                ) : n.label === "Fleet" ? (
                  <Link to="/fleet/" className="hover:text-primary-bright">
                    {n.label}
                  </Link>
                ) : n.label === "Services" ? (
                  <Link to="/services/" className="hover:text-primary-bright">
                    {n.label}
                  </Link>
                ) : (
                  <a href={homepage ? n.href : `/${n.href}`} className="hover:text-primary-bright">
                    {n.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-primary-bright">
            Airports
          </h3>
          <ul className="mt-4 grid gap-2 text-sm text-navy-foreground/75">
            <li>
              <Link to="/airports/" className="hover:text-primary-bright">
                All airport guides
              </Link>
            </li>
            {AIRPORTS.map((a) => (
              <li key={a.code}>
                <Link
                  to="/airports/$slug/"
                  params={{ slug: a.slug }}
                  className="hover:text-primary-bright"
                >
                  {a.shortName} ({a.code}) transfers
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-primary-bright">
            Contact
          </h3>
          <ul className="mt-4 grid gap-3 text-sm text-navy-foreground/75">
            <li className="flex gap-2">
              <Mail className="h-4 w-4 text-primary-bright" /> [Email address – to be added]
            </li>
            <li className="flex gap-2">
              <Phone className="h-4 w-4 text-primary-bright" /> [Phone number – to be added]
            </li>
            <li className="flex gap-2">
              <MapPin className="h-4 w-4 text-primary-bright" /> [Business address – to be added]
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-navy-foreground/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-navy-foreground/55 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {new Date().getFullYear()} Europe Airport Taxi</p>
          <ul className="flex flex-wrap gap-4">
            <li>
              Privacy Policy <span className="text-navy-foreground/55">(placeholder)</span>
            </li>
            <li>
              Terms and Conditions <span className="text-navy-foreground/55">(placeholder)</span>
            </li>
            <li>
              Cookie Policy <span className="text-navy-foreground/55">(placeholder)</span>
            </li>
            <li>
              <Link to="/photo-credits/" className="hover:text-primary-bright">
                Photo credits
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

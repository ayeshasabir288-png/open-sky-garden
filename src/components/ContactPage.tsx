import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BriefcaseBusiness,
  CarFront,
  Luggage,
  MapPin,
  Plus,
  Minus,
} from "lucide-react";
import { SiteHeader } from "./home/SiteHeader";
import { SiteFooter } from "./home/Closing";
import { Eyebrow } from "./home/primitives";
import { CONTACT_HERO, CONTACT_CLOSING, CONTACT_FAQS } from "@/lib/contactPage";
const wrap = "mx-auto max-w-6xl px-4 sm:px-6";
const primary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-teal px-7 py-3 font-semibold text-primary-foreground shadow-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const secondary =
  "inline-flex min-h-12 items-center justify-center rounded-full border border-current px-7 py-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const support = [
  {
    Icon: MapPin,
    title: "Airport & Journey Enquiries",
    text: "Prepare your airport, flight details, addresses and travel schedule. Explore practical airport guidance before arranging your journey.",
    to: "/airports/",
    link: "Explore Airport Guides",
  },
  {
    Icon: Luggage,
    title: "Vehicle & Luggage Questions",
    text: "Compare passenger and luggage guidelines, then note suitcase dimensions and any equipment requirements for discussion.",
    to: "/fleet/",
    link: "Explore Our Fleet",
  },
  {
    Icon: BriefcaseBusiness,
    title: "Business & Special Occasions",
    text: "Find service options for appointments, family travel and celebrations. Prepare your timings, destinations and group requirements.",
    to: "/services/",
    link: "Explore Our Services",
  },
  {
    Icon: CarFront,
    title: "Existing Journey Enquiries",
    text: "For an arrangement made elsewhere, contact the provider named in your confirmation. This website cannot access or amend bookings; explore intercity planning guidance here.",
    to: "/services/city-to-city-transfers/",
    link: "Explore City-to-City Travel",
  },
] as const;
function Plan() {
  return (
    <Link to="/" hash="book" className={primary}>
      Plan Your Journey
      <ArrowRight className="h-4 w-4" aria-hidden />
    </Link>
  );
}
export function ContactPage() {
  return (
    <>
      <SiteHeader homepage={false} />
      <main id="main-content" className="bg-background text-navy">
        <section
          id="top"
          aria-labelledby="contact-title"
          className="relative isolate overflow-hidden bg-navy pb-12 pt-32 text-navy-foreground sm:pb-16 sm:pt-36"
        >
          <img
            src={CONTACT_HERO.src}
            alt={CONTACT_HERO.alt}
            width={1200}
            height={750}
            fetchPriority="high"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-left"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy/95 via-navy/85 to-navy/45" />
          <div className={wrap}>
            <div className="max-w-2xl">
              <Eyebrow className="text-primary-bright">WE ARE HERE TO HELP</Eyebrow>
              <h1
                id="contact-title"
                className="mt-5 font-display text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl"
              >
                Contact Europe Airport Taxi
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-navy-foreground/85">
                Get in touch with Europe Airport Taxi for private airport journeys, chauffeur
                services, vehicle enquiries and personalised transportation across Europe.
              </p>
              <p className="mt-4 max-w-xl text-sm leading-6 text-navy-foreground/80">
                Contact channels are not yet published. This page helps you prepare your enquiry; it
                cannot send messages.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#support" className={secondary}>
                  Prepare Your Enquiry
                </a>
                <Plan />
              </div>
            </div>
            <p className="mt-8 text-xs text-navy-foreground/75">
              Illustrative scene — not a photograph of our employees, customers or fleet.
            </p>
          </div>
        </section>
        <section
          id="support"
          aria-labelledby="support-title"
          className="scroll-mt-24 py-14 sm:py-16"
        >
          <div className={wrap}>
            <div className="mx-auto max-w-3xl text-center">
              <Eyebrow>Helpful starting points</Eyebrow>
              <h2
                id="support-title"
                className="mt-4 font-display text-3xl font-extrabold sm:text-4xl"
              >
                Support for Every Journey
              </h2>
              <p className="mt-5 leading-7 text-muted-foreground">
                Explore our guides and prepare the details that matter to your intended journey.
                Availability and individual arrangements require confirmation.
              </p>
            </div>
            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              {support.map(({ Icon, title, text, to, link }) => (
                <article
                  key={title}
                  className="flex flex-col rounded-3xl border border-border bg-card p-7"
                >
                  <Icon className="h-7 w-7 text-primary" aria-hidden />
                  <h3 className="mt-4 text-xl font-bold">{title}</h3>
                  <p className="mb-5 mt-3 leading-7 text-muted-foreground">{text}</p>
                  <Link
                    to={to}
                    className="mt-auto inline-flex min-h-11 items-center gap-2 font-semibold text-primary focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    {link}
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                  </Link>
                </article>
              ))}
            </div>
            <p className="mx-auto mt-7 max-w-3xl text-center text-sm leading-6 text-muted-foreground">
              Verified telephone, email, WhatsApp and customer support hours have not yet been
              published. No enquiry form or live contact service is available on this page.
            </p>
          </div>
        </section>
        <section aria-labelledby="faq-title" className="bg-pale py-14 sm:py-16">
          <div className={wrap}>
            <div className="text-center">
              <Eyebrow>Before you enquire</Eyebrow>
              <h2 id="faq-title" className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="mx-auto mt-9 max-w-3xl space-y-3">
              {CONTACT_FAQS.map((f) => (
                <details key={f.q} className="group rounded-2xl border border-border bg-card">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 p-5 font-display font-bold focus-visible:outline-2 focus-visible:outline-ring">
                    <span>{f.q}</span>
                    <Plus className="h-5 w-5 shrink-0 text-primary group-open:hidden" aria-hidden />
                    <Minus
                      className="hidden h-5 w-5 shrink-0 text-primary group-open:block"
                      aria-hidden
                    />
                  </summary>
                  <p className="px-5 pb-5 leading-7 text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section
          aria-labelledby="closing-title"
          className="relative isolate overflow-hidden bg-navy py-16 text-navy-foreground sm:py-20"
        >
          <img
            src={CONTACT_CLOSING.src}
            alt={CONTACT_CLOSING.alt}
            width={1600}
            height={1000}
            loading="lazy"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-navy/85" />
          <span className="sr-only">
            Photo: {CONTACT_CLOSING.credit}. {CONTACT_CLOSING.license}. Source:{" "}
            {CONTACT_CLOSING.source}. Full attribution on the Photo credits page.
          </span>
          <div className={`${wrap} text-center`}>
            <Eyebrow className="text-primary-bright">Your next European journey</Eyebrow>
            <h2
              id="closing-title"
              className="mt-4 font-display text-3xl font-extrabold sm:text-4xl"
            >
              Ready to Plan Your Journey?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-7 text-navy-foreground/85">
              Discover our private transportation services and choose a vehicle suited to your next
              European journey.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Plan />
              <Link to="/services/" className={secondary}>
                Explore Our Services
              </Link>
            </div>
            <p className="mt-5 text-sm text-navy-foreground/75">
              The journey planner is a demo only; it does not send enquiries or confirm bookings.
            </p>
            <Link
              to="/photo-credits/"
              className="mt-7 inline-block text-xs underline underline-offset-4"
            >
              Photo credits and illustration details
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter homepage={false} />
    </>
  );
}

import { Link } from "@tanstack/react-router";
import { ArrowRight, CarFront, Info, Luggage, MapPin, MessageCircle } from "lucide-react";
import { SiteHeader } from "./home/SiteHeader";
import { SiteFooter } from "./home/Closing";
import { BookingForm } from "./home/BookingForm";
import { Eyebrow } from "./home/primitives";
const guidance = [
  {
    Icon: CarFront,
    title: "Choose a suitable category",
    text: "Compare Standard Sedan, Executive Sedan, Luxury VIP, Premium MPV and Premium Minibus. Models are examples; suitability and availability require confirmation.",
    to: "/fleet/",
    link: "Compare Our Fleet",
  },
  {
    Icon: Luggage,
    title: "Passengers & luggage",
    text: "Sedan categories accommodate up to 3 passengers and 2 suitcases; Premium MPV up to 7 passengers and 6 suitcases. Minibus guidance is 8–16 passengers, with luggage capacity depending on configuration. These are category guidelines, not a vehicle reservation.",
    to: "/services/",
    link: "Explore Our Services",
  },
  {
    Icon: MapPin,
    title: "Prepare for airport pickup",
    text: "Check your airport, terminal and flight details. Meeting locations and pickup arrangements need confirmation; this preview does not monitor flights.",
    to: "/airports/",
    link: "Explore Airport Guides",
  },
  {
    Icon: MessageCircle,
    title: "Helpful journey information",
    text: "Prepare suitcase sizes, additional stops and any child-seat or accessibility requests separately. Requests are not guaranteed services. Verified contact channels are not yet published.",
    to: "/contact/",
    link: "View Contact Information",
  },
] as const;
export function BookNowPage() {
  return (
    <>
      <SiteHeader homepage={false} />
      <main id="main-content" className="bg-background pb-14 pt-28 text-navy sm:pt-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="mb-7 text-sm text-muted-foreground">
            <Link
              to="/"
              className="rounded underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
            >
              Home
            </Link>
            <span aria-hidden className="mx-3">
              /
            </span>
            <span aria-current="page">Book Now</span>
          </nav>
          <section aria-labelledby="booking-title">
            <div className="mx-auto max-w-3xl text-center">
              <Eyebrow>Your next European journey</Eyebrow>
              <h1
                id="booking-title"
                className="mt-4 font-display text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl"
              >
                Book Your Private Journey Across Europe
              </h1>
              <p className="mt-5 text-lg leading-8 text-muted-foreground">
                Plan your airport transfer, city-to-city journey or private chauffeur service and
                choose a vehicle suited to your travel requirements.
              </p>
            </div>
            <div className="my-7 flex items-start gap-3 rounded-2xl border border-primary/20 bg-pale p-5 text-sm leading-6">
              <Info aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <p>
                <strong>Journey preview only.</strong> The planner creates an on-screen demo, not a
                confirmed booking. It does not send an enquiry, reserve a vehicle, check
                availability or take payment. A quotation requires confirmation from the provider.
                Please do not enter sensitive information.
              </p>
            </div>
            <BookingForm />
            <p className="mt-5 text-center text-sm leading-6 text-muted-foreground">
              Use the planner for one-way or return journeys. Compare vehicle categories below; this
              form does not record vehicle preferences, suitcase counts or customer contact details.
            </p>
          </section>
          <section aria-labelledby="guidance-title" className="mt-14">
            <h2
              id="guidance-title"
              className="text-center font-display text-2xl font-extrabold sm:text-3xl"
            >
              A Little Preparation, a Clearer Journey
            </h2>
            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              {guidance.map(({ Icon, title, text, to, link }) => (
                <article
                  key={title}
                  className="flex flex-col rounded-3xl border border-border bg-card p-6 sm:p-7"
                >
                  <Icon aria-hidden className="h-7 w-7 text-primary" />
                  <h3 className="mt-4 font-display text-xl font-bold">{title}</h3>
                  <p className="mb-5 mt-3 leading-7 text-muted-foreground">{text}</p>
                  <Link
                    to={to}
                    className="mt-auto inline-flex min-h-11 items-center gap-2 rounded font-semibold text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {link}
                    <ArrowRight aria-hidden className="h-4 w-4 shrink-0" />
                  </Link>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
      <SiteFooter homepage={false} />
    </>
  );
}

import { CheckCircle2, Handshake, MapPin, Plane, type LucideIcon } from "lucide-react";
import { useEffect, useRef, type CSSProperties } from "react";
import { Eyebrow } from "./primitives";
import meetImg from "@/assets/arrival/arrival-meet-and-greet.webp";
import pickupImg from "@/assets/arrival/arrival-standard-pickup.webp";

const OPTIONS: {
  icon: LucideIcon;
  side: "left" | "right";
  title: string;
  text: string;
  benefits: string[];
  img: string;
  alt: string;
}[] = [
  {
    icon: Handshake,
    side: "left",
    title: "Meet & Greet",
    text: "Meet your chauffeur inside the airport terminal with a personalised name sign, where available.",
    benefits: [
      "Personalised airport welcome",
      "Agreed terminal meeting point",
      "Luggage assistance where available",
    ],
    img: meetImg,
    alt: "Illustration of a chauffeur in a black suit holding a name board in a modern airport arrivals hall",
  },
  {
    icon: MapPin,
    side: "right",
    title: "Standard Airport Pickup",
    text: "Meet your driver at an agreed airport pickup location and continue directly to your destination.",
    benefits: [
      "Designated pickup location",
      "Clear meeting instructions",
      "Private onward transportation",
    ],
    img: pickupImg,
    alt: "Illustration of a black sedan waiting at a passenger pickup bay outside a modern airport terminal",
  },
];

/**
 * One-time entrances. Everything is visible by default (server HTML, no scripts, reduced motion);
 * parts still below the fold after hydration are hidden, then revealed as each one arrives.
 */
function useArrivalEntrance() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const parts = Array.from(root.querySelectorAll<HTMLElement>("[data-arr]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.replace("arr-pending", "arr-run");
          io.unobserve(entry.target);
        }
      },
      { threshold: 0, rootMargin: "0px 0px -15% 0px" },
    );
    for (const el of parts) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.85) continue;
      el.classList.add("arr-pending");
      io.observe(el);
    }
    return () => {
      io.disconnect();
      parts.forEach((el) => el.classList.remove("arr-pending", "arr-run"));
    };
  }, []);
  return ref;
}

export function ArrivalExperience() {
  const ref = useArrivalEntrance();
  return (
    <section
      ref={ref}
      id="airport-pickup"
      aria-labelledby="pickup-title"
      className="overflow-hidden bg-pale py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div data-arr="head" className="arr-part mx-auto max-w-2xl text-center">
          <Eyebrow className="justify-center">A smoother airport arrival</Eyebrow>
          <h2
            id="pickup-title"
            className="mt-4 text-[2rem] font-extrabold leading-[1.12] text-navy sm:text-4xl md:text-5xl"
          >
            Your Airport Pickup, <span className="text-primary">Made Easy</span>
          </h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
            Start your journey with Europe Airport Taxi. Choose the airport pickup experience that
            suits your travel needs.
          </p>
        </div>

        <ul className="mt-10 grid gap-6 md:grid-cols-2 md:gap-8">
          {OPTIONS.map((o) => (
            <li key={o.title} className="flex">
              <article
                data-arr={o.side}
                className="arr-part group flex w-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft"
              >
                <figure className="relative aspect-[3/2] overflow-hidden bg-muted">
                  <img
                    src={o.img}
                    alt={o.alt}
                    width={1200}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                  />
                  <figcaption className="absolute bottom-3 right-3 rounded-full bg-overlay/60 px-2.5 py-1 text-[11px] font-medium text-navy-foreground">
                    Illustrative image
                  </figcaption>
                </figure>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex items-center gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-teal text-primary-foreground">
                      <o.icon className="h-5 w-5" aria-hidden />
                    </span>
                    <h3 className="text-2xl font-bold text-navy">{o.title}</h3>
                  </div>
                  <p className="mt-4 text-[15px] leading-7 text-muted-foreground">{o.text}</p>
                  <ul className="mt-5 grid gap-3 border-t border-border pt-5">
                    {o.benefits.map((b, i) => (
                      <li
                        key={b}
                        className="arr-benefit grid grid-cols-[auto_minmax(0,1fr)] items-start gap-2.5 text-[15px] font-medium leading-6 text-navy"
                        style={{ "--i": i } as CSSProperties}
                      >
                        <CheckCircle2 className="mt-0.5 h-5 w-5 text-primary" aria-hidden />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <div
          data-arr="panel"
          className="arr-part mt-6 grid gap-5 rounded-3xl bg-navy p-6 text-navy-foreground sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:gap-6 sm:p-8 md:mt-8"
        >
          <span className="relative grid h-14 w-14 place-items-center">
            <span
              aria-hidden
              className="arr-ring absolute inset-0 rounded-full border border-primary-bright"
            />
            <span
              aria-hidden
              className="arr-ring arr-ring-2 absolute inset-0 rounded-full border border-primary-bright"
            />
            <span className="relative grid h-14 w-14 place-items-center rounded-full bg-gradient-teal text-primary-foreground">
              <Plane className="h-6 w-6" aria-hidden />
            </span>
          </span>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-bright">
              Planned feature
            </p>
            <h3 className="mt-1.5 text-xl font-bold sm:text-2xl">
              Flight Monitoring &amp; Arrival Support
            </h3>
            <p className="mt-2 max-w-3xl text-[15px] leading-7 text-navy-foreground/80">
              Our planned flight monitoring integration will help coordinate your pickup when
              flights arrive early or are delayed.
            </p>
          </div>
        </div>

        <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-6 text-muted-foreground">
          Pickup options depend on the airport, location, vehicle and applicable pickup
          arrangements. Online booking confirmation and payments are not yet available.
        </p>
      </div>
    </section>
  );
}

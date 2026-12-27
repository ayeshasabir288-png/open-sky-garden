import { ArrowRight, CarFront, ClipboardCheck, Route, type LucideIcon } from "lucide-react";
import { useEffect, useRef, type CSSProperties } from "react";
import { Eyebrow } from "./primitives";

const STEPS: { icon?: LucideIcon; title: string; text: string }[] = [
  {
    icon: Route,
    title: "Enter Your Journey",
    text: "Choose your pickup location, destination, travel date, time and number of passengers.",
  },
  {
    icon: CarFront,
    title: "Choose Your Vehicle",
    text: "Select a vehicle suited to your passengers, luggage and travel requirements.",
  },
  {
    icon: ClipboardCheck,
    title: "Confirm Your Booking",
    text: "Review your journey details and choose an available payment method.",
  },
  {
    // Final step uses the circled check below so its checkmark can be drawn.
    title: "Enjoy Your Ride",
    text: "Meet your driver at the agreed pickup location and travel comfortably to your destination.",
  },
];

/** Circled check with a drawable checkmark for the final step. */
function CheckDraw() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="10" />
      <path className="how-check" pathLength={1} d="m8 12.5 3 3 5-6" />
    </svg>
  );
}

/** Small side-view sedan, facing the direction of travel. Decorative only. */
function SedanSide() {
  return (
    <svg viewBox="0 0 112 38" className="block h-auto w-full" aria-hidden>
      <ellipse cx="56" cy="36.4" rx="46" ry="1.4" className="how-car-shadow" />
      <path
        className="how-car-body"
        d="M4 27c0-5 3-7.2 10-8l16-2c6-6 13-10 24-10h14c9 0 16 4 22 10l12 2.5c5 1 7 3.5 7 7.5v2c0 1.5-1 2-2.5 2h-101C4 31 3.5 30 3.5 29z"
      />
      <path className="how-car-glass" d="M35 16.5c5-4.5 11-7 19-7h4.5v7z" />
      <path className="how-car-glass" d="M62 9.5h6c7 0 12 2.5 17 7H62z" />
      <path className="how-car-trim" d="M60.2 17.5v12.5" />
      <rect className="how-car-front" x="105" y="21.2" width="3.4" height="2.4" rx="1" />
      <rect className="how-car-rear" x="4" y="21.2" width="3" height="2.4" rx="1" />
      {[27, 86].map((cx) => (
        <g key={cx}>
          <circle className="how-car-tyre" cx={cx} cy="29.5" r="7" />
          <circle className="how-car-rim" cx={cx} cy="29.5" r="3.2" />
        </g>
      ))}
    </svg>
  );
}

/**
 * One-time journey. Everything is visible by default (server HTML, no scripts, reduced motion);
 * the hidden starting state is added only when the section is still below the fold.
 */
function useJourney() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    const list = el?.querySelector("ol");
    if (!el || !list || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return;
    el.classList.add("how-pending");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        el.classList.replace("how-pending", "how-run");
        io.disconnect();
      },
      { threshold: 0, rootMargin: "0px 0px -25% 0px" },
    );
    io.observe(list);
    return () => {
      io.disconnect();
      el.classList.remove("how-pending", "how-run");
    };
  }, []);
  return ref;
}

export function HowItWorks({ heading, steps = STEPS }: { heading?: string; steps?: typeof STEPS }) {
  const ref = useJourney();
  return (
    <section ref={ref} aria-labelledby="how-title" className="how py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="how-head mx-auto max-w-2xl text-center">
          <Eyebrow className="justify-center">How it works</Eyebrow>
          <h2
            id="how-title"
            className="mt-4 text-[2rem] font-extrabold leading-[1.12] text-navy sm:text-4xl md:text-5xl"
          >
            {heading ?? (
              <>
                Book Your Private Transfer in <span className="text-primary">4 Simple Steps</span>
              </>
            )}
          </h2>
          <p className="mt-4 text-[15px] leading-6 text-muted-foreground">
            These steps show the planned booking experience. Online booking confirmation and
            payments are not yet available.
          </p>
        </div>
        <ol className="relative mt-10 grid gap-14 md:grid-cols-4 md:gap-6">
          {/* Route between the step icons (wide screens): dotted line, teal progress and the car. */}
          <li aria-hidden role="presentation" className="how-track absolute top-8 hidden md:block">
            <span className="absolute inset-x-0 top-0 border-t-2 border-dashed border-primary/30" />
            <span className="absolute inset-x-0 top-0 block h-0.5 overflow-hidden">
              <span className="how-bar block h-full w-full bg-primary" />
            </span>
            <span className="how-lane absolute bottom-0">
              <span className="how-sled absolute bottom-0 right-full w-full">
                <span className="how-car absolute bottom-0 left-full block">
                  <SedanSide />
                </span>
              </span>
            </span>
          </li>
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="how-step relative text-center"
              style={{ "--i": i } as CSSProperties}
            >
              {i > 0 && (
                <span
                  aria-hidden
                  className="how-link absolute -top-10 left-1/2 -ml-px block h-6 w-0.5 md:hidden"
                >
                  <span className="how-fill block h-full w-full bg-primary" />
                </span>
              )}
              <span className="relative mx-auto block h-16 w-16">
                <span className="how-pulse absolute inset-0 rounded-full border-2 border-primary-bright" />
                <span className="how-icon relative grid h-16 w-16 place-items-center rounded-full bg-gradient-teal text-primary-foreground shadow-float">
                  {s.icon ? <s.icon className="h-6 w-6" /> : <CheckDraw />}
                </span>
                <span className="how-num absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-coral text-xs font-bold text-coral-foreground">
                  {i + 1}
                </span>
              </span>
              <div className="how-text">
                <h3 className="mt-6 text-xl font-bold text-navy">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-[15px] leading-6 text-muted-foreground">
                  {s.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <div className="how-cta mt-10 text-center md:mt-12">
          <a
            href="#book"
            className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-7 py-3 text-[15px] font-semibold text-primary-foreground shadow-soft transition-colors duration-200 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            Plan Your Transfer
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
              aria-hidden
            />
          </a>
        </div>
      </div>
    </section>
  );
}

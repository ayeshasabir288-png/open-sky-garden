import {
  ArrowRight,
  CarFront,
  ClipboardCheck,
  MapPin,
  Navigation,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, type CSSProperties } from "react";
import { Eyebrow } from "@/components/home/primitives";

const STEPS: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: MapPin,
    title: "Enter Your Pickup Location",
    text: "Add an airport, hotel, home, office or other address, together with your travel date and time.",
  },
  {
    icon: Navigation,
    title: "Choose Your Destination",
    text: "Enter your drop-off address and passenger count, with an optional return date and time.",
  },
  {
    icon: CarFront,
    title: "Select Your Vehicle",
    text: "Use the fleet guidance to consider a suitable category; the current form does not store that choice.",
  },
  {
    icon: ClipboardCheck,
    title: "Review Your Journey",
    text: "Check the on-screen demo summary. No enquiry, reservation, availability confirmation or payment is made.",
  },
];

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

function useServicesJourney() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    const list = el?.querySelector("ol");
    if (!el || !list || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return;
    el.classList.add("how-pending");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        el.classList.replace("how-pending", "how-run");
        observer.disconnect();
      },
      { threshold: 0, rootMargin: "0px 0px -25% 0px" },
    );
    observer.observe(list);
    return () => {
      observer.disconnect();
      el.classList.remove("how-pending", "how-run");
    };
  }, []);
  return ref;
}

export function ServicesJourney() {
  const ref = useServicesJourney();
  return (
    <section
      ref={ref}
      aria-labelledby="services-journey-title"
      className="how bg-card py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="how-head mx-auto max-w-3xl text-center">
          <Eyebrow className="justify-center">How it works</Eyebrow>
          <h2
            id="services-journey-title"
            className="mt-4 text-3xl font-extrabold leading-tight text-navy sm:text-4xl md:text-5xl"
          >
            Plan Your Journey in <span className="text-primary">Four Simple Steps</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-muted-foreground">
            The planner creates a demo summary on your screen. It does not send an enquiry, confirm
            availability, reserve a vehicle or take payment.
          </p>
        </div>
        <ol className="relative mt-12 grid gap-14 md:grid-cols-4 md:gap-6">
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
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="how-step relative text-center"
              style={{ "--i": index } as CSSProperties}
            >
              {index > 0 && (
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
                  <step.icon className="h-6 w-6" aria-hidden />
                </span>
                <span className="how-num absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-coral text-xs font-bold text-coral-foreground">
                  {index + 1}
                </span>
              </span>
              <div className="how-text">
                <h3 className="mt-6 text-xl font-bold text-navy">{step.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-[15px] leading-6 text-muted-foreground">
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <div className="how-cta mt-10 text-center md:mt-12">
          <a
            href="#book"
            className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-7 py-3 font-semibold text-primary-foreground shadow-soft transition-colors hover:bg-primary/90"
          >
            Review Your Journey{" "}
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </a>
        </div>
      </div>
    </section>
  );
}

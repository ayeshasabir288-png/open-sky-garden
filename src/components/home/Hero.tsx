import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Clock, Pause, Play } from "lucide-react";
import slideAirport from "@/assets/hero-slide-sedan-airport.jpg";
import slideRiver from "@/assets/hero-slide-river-town-aerial.jpg";
import slideFamily from "@/assets/hero-slide-family-resort.jpg";
import slideParis from "@/assets/hero-slide-paris-landmark.jpg";
import slideMarina from "@/assets/hero-slide-marina-sunset.jpg";
import { BookingForm } from "./BookingForm";
import { cn } from "@/lib/utils";

const SLIDES = [
  {
    img: slideAirport,
    alt: "Black luxury sedan driving past a modern European airport terminal at sunset",
    label: "Airport transfers",
    eyebrow: "24/7 private transfers across Europe",
    title: (
      <>
        <span className="text-primary-bright">Europe Airport Taxi</span> – Travel in Comfort & Style
      </>
    ),
    text: "Book private airport transfers, city-to-city journeys and professional chauffeur services across Europe. Available 24/7 for leisure, family and business travel.",
  },
  {
    img: slideRiver,
    alt: "Aerial view of a black sedan on a winding road above a turquoise river, stone bridge and historic hillside town at sunset",
    label: "City-to-city transfers",
    eyebrow: "Private door-to-door transfers",
    title: (
      <>
        Travel Between <span className="text-primary-bright">European Cities</span> in Comfort
      </>
    ),
    text: "Enjoy private city-to-city transfers between hotels, airports and European destinations. Travel on your schedule with a vehicle suited to your journey.",
  },
  {
    img: slideParis,
    alt: "Chauffeur holding a black sedan door for a couple with suitcases on a Paris riverside street, with the Eiffel Tower lit at dusk",
    label: "Hourly chauffeur service",
    eyebrow: "Your journey, your schedule",
    title: (
      <>
        Your <span className="text-primary-bright">Private Chauffeur</span>, Your Schedule
      </>
    ),
    text: "Arrange hourly chauffeur hire for business meetings, sightseeing, special occasions and flexible journeys across European destinations.",
  },
  {
    img: slideMarina,
    alt: "Black luxury sedan parked on a waterfront promenade beside yachts in a European marina at sunset",
    label: "Business and VIP transfers",
    eyebrow: "Professional executive transportation",
    title: (
      <>
        <span className="text-primary-bright">Executive Travel</span> Without Compromise
      </>
    ),
    text: "Experience professional business and VIP transportation with executive and luxury vehicle options for corporate appointments, airport transfers and important occasions.",
  },
  {
    img: slideFamily,
    alt: "Family arriving at a Mediterranean coastal resort while a chauffeur unloads suitcases from a black executive van",
    label: "Group and family transfers",
    eyebrow: "Comfortable journeys together",
    title: (
      <>
        <span className="text-primary-bright">Travel Together</span> in Comfort
      </>
    ),
    text: "Arrange private transfers for families, friends and groups, with spacious vehicle options suited to your passengers, luggage and travel requirements.",
  },
];
const INTERVAL = 15000;

export function Hero() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(false); // enabled after mount unless reduced motion
  const [userPaused, setUserPaused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [pointerPaused, setPointerPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setAuto(!mq.matches);
    set();
    mq.addEventListener("change", set);
    const vis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => {
      mq.removeEventListener("change", set);
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);

  const playing = auto && !userPaused && !tabHidden && !pointerPaused && !focusPaused;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % SLIDES.length), INTERVAL);
    return () => clearTimeout(t);
  }, [active, playing]);

  const go = useCallback((i: number) => {
    setActive((i + SLIDES.length) % SLIDES.length);
  }, []);

  const togglePlayback = () => {
    const next = !userPaused;
    setUserPaused(next);
    if (!next) {
      // An explicit play command overrides hover/focus pausing until the pointer or focus leaves.
      setPointerPaused(false);
      setFocusPaused(false);
    }
  };

  return (
    <section
      id="top"
      aria-label="Featured transfer journeys"
      aria-roledescription="carousel"
      className="relative isolate overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 bg-overlay">
        {SLIDES.map((s, i) => (
          <img
            key={i}
            src={s.img}
            alt={i === active ? s.alt : ""}
            aria-hidden={i !== active}
            width={1920}
            height={1088}
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : "low"}
            decoding="async"
            className={cn(
              "hero-slide absolute inset-0 h-full w-full object-cover object-[65%_center]",
              i === active && "is-active",
            )}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-overlay/75 via-overlay/45 to-overlay/80 md:bg-gradient-to-r md:from-overlay/85 md:via-overlay/50 md:to-overlay/10" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-4 pt-32 pb-10 sm:px-6 md:pt-40 md:pb-16">
        <div className="max-w-2xl">
          {/* All slide texts share one grid cell so the height never shifts between slides. */}
          <div className="grid">
            {SLIDES.map((s, i) => {
              const on = i === active;
              const Heading = i === 0 ? "h1" : "p";
              return (
                <div
                  key={i}
                  id={`hero-slide-${i}`}
                  className={cn("hero-copy col-start-1 row-start-1", on && "is-active")}
                  aria-hidden={!on}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${SLIDES.length}: ${s.label}`}
                >
                  <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-navy-foreground/25 bg-navy-foreground/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-navy-foreground backdrop-blur">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary-bright"
                    />
                    {s.eyebrow}
                  </p>
                  <Heading
                    id={i === 0 ? "hero-title" : undefined}
                    className="hero-copy-title font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.02em] text-navy-foreground sm:text-5xl md:text-6xl lg:text-7xl"
                  >
                    {s.title}
                  </Heading>
                  <p className="hero-copy-text mt-5 max-w-xl text-base leading-relaxed text-navy-foreground/90 sm:text-lg">
                    {s.text}
                  </p>
                </div>
              );
            })}
          </div>
          <p aria-live="polite" aria-atomic="true" className="sr-only">
            Slide {active + 1} of {SLIDES.length}: {SLIDES[active]?.label}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            {/* Hovering or focusing the controls pauses autoplay; the rest of the hero does not. */}
            <div
              className="flex items-center gap-3"
              onPointerEnter={() => setPointerPaused(true)}
              onPointerLeave={() => setPointerPaused(false)}
              onFocusCapture={() => setFocusPaused(true)}
              onBlurCapture={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null))
                  setFocusPaused(false);
              }}
            >
              <button
                type="button"
                onClick={() => go(active - 1)}
                aria-label="Previous slide"
                aria-controls={`hero-slide-${active}`}
                className="grid h-9 w-9 place-items-center rounded-full border border-navy-foreground/30 bg-navy-foreground/10 text-navy-foreground backdrop-blur transition-colors hover:bg-navy-foreground/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-1.5">
                {SLIDES.map((s, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Show slide ${i + 1}: ${s.label}`}
                    aria-controls={`hero-slide-${i}`}
                    aria-current={i === active ? "true" : undefined}
                    className="grid h-8 min-w-8 place-items-center px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <span
                      className={cn(
                        "block h-1.5 rounded-full transition-all duration-500",
                        i === active ? "w-7 bg-primary-bright" : "w-1.5 bg-navy-foreground/50",
                      )}
                    />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => go(active + 1)}
                aria-label="Next slide"
                aria-controls={`hero-slide-${active}`}
                className="grid h-9 w-9 place-items-center rounded-full border border-navy-foreground/30 bg-navy-foreground/10 text-navy-foreground backdrop-blur transition-colors hover:bg-navy-foreground/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={togglePlayback}
                aria-label={
                  !auto
                    ? "Slideshow autoplay disabled"
                    : userPaused
                      ? "Play slideshow"
                      : "Pause slideshow"
                }
                disabled={!auto}
                title={!auto ? "Autoplay is disabled by your reduced-motion preference" : undefined}
                className="grid h-9 w-9 place-items-center rounded-full border border-navy-foreground/30 bg-navy-foreground/10 text-navy-foreground backdrop-blur transition-colors hover:bg-navy-foreground/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50"
              >
                {!auto || userPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
            </div>
            <p className="inline-flex items-center gap-2 rounded-full border border-navy-foreground/25 bg-overlay/55 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-navy-foreground backdrop-blur">
              <Clock aria-hidden="true" className="h-4 w-4 text-primary-bright" />
              24/7 Service
            </p>
          </div>
        </div>
        {/* Booking form sits outside the slides so it never re-renders, moves or resets. */}
        <div className="mt-8 md:mt-10">
          <BookingForm />
        </div>
      </div>
    </section>
  );
}

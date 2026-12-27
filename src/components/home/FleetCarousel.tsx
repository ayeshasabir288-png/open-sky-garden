import { ArrowLeft, ArrowRight, Luggage, Pause, Play, Users } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Eyebrow, Reveal } from "./primitives";
import eClass from "@/assets/fleet/fleet-standard-sedan-e-class.webp";
import fiveSeries from "@/assets/fleet/fleet-executive-sedan-5-series.webp";
import sClass from "@/assets/fleet/fleet-luxury-vip-s-class.webp";
import vClass from "@/assets/fleet/fleet-mpv-v-class.webp";
import sprinter from "@/assets/fleet/fleet-minibus-sprinter.webp";

/** Owner-approved categories and capacities (Phase 7). Do not change without the owner. */
export const FLEET_VEHICLES = [
  {
    name: "Standard Sedan",
    model: "Mercedes E-Class or similar",
    img: eClass,
    alt: "Illustration of a black Mercedes E-Class, an example of the Standard Sedan category",
    text: "Comfortable private transfers for everyday travel.",
    passengers: "Up to 3 passengers",
    luggage: "Up to 2 suitcases",
  },
  {
    name: "Executive Sedan",
    model: "BMW 5 Series or similar",
    img: fiveSeries,
    alt: "Illustration of a black BMW 5 Series, an example of the Executive Sedan category",
    text: "Refined comfort for business and executive travel.",
    passengers: "Up to 3 passengers",
    luggage: "Up to 2 suitcases",
  },
  {
    name: "Luxury VIP",
    model: "Mercedes S-Class or similar",
    img: sClass,
    alt: "Illustration of a black Mercedes S-Class, an example of the Luxury VIP category",
    text: "Premium transportation for VIP journeys.",
    passengers: "Up to 3 passengers",
    luggage: "Up to 2 suitcases",
  },
  {
    name: "MPV",
    model: "Mercedes V-Class or similar",
    img: vClass,
    alt: "Illustration of a black Mercedes V-Class, an example of the MPV category",
    text: "Spacious travel for families and small groups.",
    passengers: "Up to 7 passengers",
    luggage: "Up to 6 suitcases",
  },
  {
    name: "Minibus",
    model: "Mercedes Sprinter or similar",
    img: sprinter,
    alt: "Illustration of a black Mercedes Sprinter passenger minibus, an example of the Minibus category",
    text: "Comfortable transportation for larger groups.",
    passengers: "8–16 passengers",
    luggage: "Suitcases depend on vehicle configuration",
  },
];

export const FLEET_INTERVAL = 10000;
const COUNT = FLEET_VEHICLES.length;
const ctrl =
  "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-navy-foreground/20 text-navy-foreground transition-colors duration-200 hover:border-primary-bright hover:text-primary-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-bright";

/**
 * Homepage fleet carousel. All five cards are real list items in the server HTML inside a
 * natively scrollable, snap-aligned row (no clones), so they stay reachable without scripts.
 */
export function Fleet({
  heading,
  caption,
  categoryLabels,
}: {
  heading?: string;
  caption?: string;
  categoryLabels?: Record<string, string>;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [positions, setPositions] = useState(COUNT);
  const [countdown, setCountdown] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [inView, setInView] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);

  const step = () => {
    const items = scroller.current?.querySelectorAll<HTMLElement>("[data-fleet-card]");
    const a = items?.[0];
    const b = items?.[1];
    return a && b ? b.offsetLeft - a.offsetLeft : 0;
  };

  const go = useCallback(
    (target: number) => {
      const next = ((target % positions) + positions) % positions;
      setIndex(next);
      setCountdown((c) => c + 1);
      const el = scroller.current;
      if (!el || typeof el.scrollTo !== "function") return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollTo({ left: step() * next, behavior: reduce ? "auto" : "smooth" });
    },
    [positions],
  );

  // Reduced motion: never start on its own. Tab visibility: suspend while hidden.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => {
      if (mq.matches) setUserPaused(true);
    };
    const onVisibility = () => setTabHidden(document.hidden);
    onMotion();
    onVisibility();
    mq.addEventListener("change", onMotion);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      mq.removeEventListener("change", onMotion);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // Autoplay starts when the carousel enters the viewport; entrance animation plays once.
  useEffect(() => {
    const el = section.current;
    const row = scroller.current;
    if (!el || !row) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const animate =
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      row.getBoundingClientRect().top >= window.innerHeight;
    if (animate) row.classList.add("fleet-pending");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) row.classList.remove("fleet-pending");
      },
      { threshold: 0.25 },
    );
    io.observe(row);
    return () => {
      io.disconnect();
      row.classList.remove("fleet-pending");
    };
  }, []);

  // How many scroll positions exist at this width (3, 4 or 5), and follow swipes.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const measure = () => {
      const s = step();
      if (s <= 0) return;
      const n = Math.min(COUNT, Math.max(1, Math.round((el.scrollWidth - el.clientWidth) / s) + 1));
      setPositions(n);
      setIndex((i) => Math.min(i, n - 1));
    };
    let settle: ReturnType<typeof setTimeout> | undefined;
    const onScroll = () => {
      clearTimeout(settle);
      settle = setTimeout(() => {
        const s = step();
        if (s <= 0) return;
        const i = Math.round(el.scrollLeft / s);
        setIndex((prev) => {
          if (prev !== i) setCountdown((c) => c + 1);
          return i;
        });
      }, 140);
    };
    measure();
    el.addEventListener("scroll", onScroll, { passive: true });
    const ro = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(measure);
    ro?.observe(el);
    return () => {
      clearTimeout(settle);
      el.removeEventListener("scroll", onScroll);
      ro?.disconnect();
    };
  }, []);

  const playing = inView && !userPaused && !hover && !focus && !tabHidden && positions > 1;

  // One timer at a time; it restarts whenever the position or the countdown token changes.
  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => go(index + 1), FLEET_INTERVAL);
    return () => clearTimeout(id);
  }, [playing, index, countdown, go]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(index - 1);
    }
  };

  return (
    <section
      ref={section}
      id="fleet"
      aria-labelledby="fleet-title"
      className="bg-navy py-16 text-navy-foreground md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto flex max-w-[50rem] flex-col items-center text-center">
          {!heading && <Eyebrow className="text-primary-bright">Our premium fleet</Eyebrow>}
          <h2
            id="fleet-title"
            className="mt-4 text-[2rem] font-extrabold leading-[1.12] sm:text-4xl md:text-5xl"
          >
            {heading ?? (
              <>
                A Vehicle for <span className="text-primary-bright">Every Journey</span>
              </>
            )}
          </h2>
          <p className="mt-5 leading-7 text-navy-foreground/75">
            {caption ?? (
              <>
                From everyday airport transfers to executive travel and group journeys, choose the
                right vehicle for your next trip with Europe Airport Taxi. Our fleet includes
                standard, executive and luxury vehicles, spacious MPVs and minibuses.
              </>
            )}
          </p>
        </Reveal>

        <div
          role="group"
          aria-roledescription="carousel"
          aria-label="Vehicle categories"
          className="mt-10"
          onPointerEnter={(e) => e.pointerType !== "touch" && setHover(true)}
          onPointerLeave={() => setHover(false)}
          onFocus={(e) => {
            let visible = true;
            try {
              visible = e.target.matches(":focus-visible");
            } catch {
              visible = true;
            }
            if (visible) setFocus(true);
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false);
          }}
        >
          <div
            ref={scroller}
            tabIndex={0}
            role="group"
            aria-label="Vehicle cards. Use the left and right arrow keys to move."
            onKeyDown={onKeyDown}
            className="fleet-scroller -mx-1 overflow-x-auto overscroll-x-contain px-1 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-bright"
          >
            <ul className="flex gap-5">
              {FLEET_VEHICLES.map((v) => (
                <li
                  key={v.name}
                  data-fleet-card
                  className="fleet-card flex shrink-0 basis-full snap-start sm:basis-[calc((100%-1.25rem)/2)] lg:basis-[calc((100%-2.5rem)/3)]"
                >
                  <article className="group flex w-full flex-col overflow-hidden rounded-3xl bg-navy-foreground/[0.06] ring-1 ring-navy-foreground/12 transition-[translate,box-shadow] duration-300 hover:ring-primary-bright/60 motion-safe:hover:-translate-y-1">
                    <div className="fleet-stage relative aspect-[960/560] overflow-hidden">
                      <img
                        src={v.img}
                        alt={v.alt}
                        width={960}
                        height={640}
                        loading="lazy"
                        decoding="async"
                        className="fleet-img absolute inset-x-0 bottom-[-2.7%] h-auto w-full origin-bottom motion-safe:group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5 pt-4">
                      <h3 className="text-xl font-bold">{categoryLabels?.[v.name] ?? v.name}</h3>
                      <p className="mt-0.5 text-sm font-semibold text-primary-bright">{v.model}</p>
                      <p className="mt-2 text-[15px] leading-6 text-navy-foreground/75">{v.text}</p>
                      <div className="mt-auto pt-4">
                        <ul className="grid min-h-14 grid-cols-[auto_minmax(0,1fr)] items-center gap-x-5 border-t border-navy-foreground/15 pt-4 text-[13px] font-medium leading-5 text-navy-foreground/90">
                          <li className="flex min-w-0 items-center gap-2">
                            <Users className="h-4 w-4 shrink-0 text-primary-bright" aria-hidden />
                            {v.passengers}
                          </li>
                          <li className="flex min-w-0 items-center gap-2">
                            <Luggage className="h-4 w-4 shrink-0 text-primary-bright" aria-hidden />
                            {v.luggage}
                          </li>
                        </ul>
                        <div className="pt-4">
                          <a
                            href="#book"
                            aria-label={`Book This Vehicle: ${v.name}`}
                            className="flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-[15px] font-semibold text-primary-foreground transition-colors duration-200 hover:bg-primary-bright hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-foreground"
                          >
                            Book This Vehicle
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4">
            <button
              type="button"
              className={ctrl}
              onClick={() => setUserPaused((p) => !p)}
              aria-label={userPaused ? "Play fleet carousel" : "Pause fleet carousel"}
            >
              {userPaused ? (
                <Play className="h-4 w-4" aria-hidden />
              ) : (
                <Pause className="h-4 w-4" aria-hidden />
              )}
            </button>
            <div className="flex items-center gap-1">
              {Array.from({ length: positions }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show vehicles from ${FLEET_VEHICLES[i]?.name ?? i + 1} (position ${i + 1} of ${positions})`}
                  aria-current={i === index ? "true" : undefined}
                  className="grid h-11 w-7 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-primary-bright"
                >
                  <span
                    className={
                      i === index
                        ? "h-2 w-6 rounded-full bg-primary-bright transition-all duration-300"
                        : "h-2 w-2 rounded-full bg-navy-foreground/30 transition-all duration-300"
                    }
                  />
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                className={ctrl}
                onClick={() => go(index - 1)}
                aria-label="Previous vehicle"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden />
              </button>
              <button
                type="button"
                className={ctrl}
                onClick={() => go(index + 1)}
                aria-label="Next vehicle"
              >
                <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
            </div>
          </div>
        </div>

        <p className="mt-8 max-w-3xl text-sm leading-6 text-navy-foreground/60">
          Vehicle models and luggage capacity depend on the selected vehicle configuration. Exact
          suitability and availability are confirmed for each journey. Vehicle images are
          illustrative examples.
        </p>
      </div>
    </section>
  );
}

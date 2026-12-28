import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Fleet, FLEET_VEHICLES } from "@/components/home/FleetCarousel";
import { labels } from "./content";
import s from "./Night.module.css";

export function NightFleet({ choose }: { choose: (value: string) => void }) {
  const container = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // A direct jump from the hero can outrun native lazy loading. Warm this carousel
    // after hydration at low priority, leaving shared markup and other pages alone.
    const images = container.current?.querySelectorAll<HTMLImageElement>("[data-fleet-card] img");
    images?.forEach((image) => {
      image.fetchPriority = "low";
      image.loading = "eager";
      void image.decode?.().catch(() => {
        /* Native rendering remains the fallback. */
      });
    });
  }, []);
  return (
    <>
      <div
        ref={container}
        onClick={(e) => {
          if (e.target instanceof Element) {
            const category = e.target
              .closest('a[href="#book"]')
              ?.closest("[data-fleet-card]")
              ?.querySelector("h3")?.textContent;
            if (category) choose(category);
          }
        }}
      >
        <Fleet
          heading="Choose Your Private Party Transportation"
          categoryLabels={labels}
          caption="Select a category for your preview. Models are examples. Confirm the vehicle, seating and luggage arrangements before booking."
        />
      </div>
      <p className="mx-auto max-w-4xl px-6 pt-9 text-center leading-7">
        Consider a Mercedes E-Class for a small group, an S-Class for a premium evening ride or a
        V-Class for friends sharing a pickup. For larger parties, ask about a Mercedes Sprinter. The
        minibus provides passenger transport, with no onboard entertainment assumed.{" "}
        <a href="/fleet/" className={s["link"]}>
          Compare our fleet <ArrowUpRight size={16} className="inline" aria-hidden />
        </a>
      </p>
    </>
  );
}

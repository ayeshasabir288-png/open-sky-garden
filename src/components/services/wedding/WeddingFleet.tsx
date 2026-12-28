import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Fleet, FLEET_VEHICLES } from "@/components/home/FleetCarousel";
import { labels } from "./content";
import s from "./Wedding.module.css";

export function WeddingFleet({ choose }: { choose: (value: string) => void }) {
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
          heading="Choose the Perfect Vehicle for Your Wedding"
          categoryLabels={labels}
          caption="Select a category for your preview. Models are examples. Confirm the exact car, dress space and luggage arrangements before booking."
        />
      </div>
      <p className="mx-auto max-w-4xl px-6 pt-9 text-center leading-7">
        Consider a Mercedes S-Class for the bridal arrival, an E-Class for private wedding transfers
        or a V-Class for the bridal party. For a larger guest list, check Mercedes Sprinter access
        with the venue.{" "}
        <a href="/fleet/" className={s["link"]}>
          Compare our fleet <ArrowUpRight size={16} className="inline" aria-hidden />
        </a>
      </p>
    </>
  );
}

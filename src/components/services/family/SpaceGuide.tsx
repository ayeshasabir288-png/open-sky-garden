import { useEffect, useRef } from "react";
import { Users, Luggage, ArrowUpRight } from "lucide-react";
import { Fleet, FLEET_VEHICLES } from "@/components/home/FleetCarousel";
import { labels } from "./content";
import s from "./Family.module.css";

export function SpaceGuide({ choose }: { choose: (value: string) => void }) {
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
      <section className={s["wrap"]}>
        <h2 className={s["title"]}>Choose Enough Space for Everyone</h2>
        <p className="mx-auto -mt-4 mb-9 max-w-2xl text-center leading-7 text-muted-foreground">
          Start with the number of people, then check everything you need to carry. A folded
          pushchair, mobility equipment or oversized bag can change which vehicle works best.
        </p>
        <div className="grid gap-5 md:grid-cols-3">
          {[FLEET_VEHICLES.slice(0, 3), FLEET_VEHICLES.slice(3, 4), FLEET_VEHICLES.slice(4)].map(
            ([v], i) =>
              v && (
                <article
                  key={v.name}
                  className={
                    "flex flex-col rounded-3xl border p-6 " +
                    (i === 1 ? "border-primary/40 bg-[#e2f8f3]" : "bg-white")
                  }
                >
                  <h3 className="text-xl font-bold">{i === 0 ? "Sedans" : labels[v.name]}</h3>
                  <p className="mt-2 min-h-12 text-sm text-muted-foreground">
                    {i === 0 ? "Standard Sedan, Executive Sedan and Luxury VIP" : v.model}
                  </p>
                  <p className="my-3 flex items-center gap-3 font-semibold">
                    <Users aria-hidden className="shrink-0 text-primary" />
                    {v.passengers}
                  </p>
                  <p className="flex items-center gap-3">
                    <Luggage aria-hidden className="shrink-0 text-primary" />
                    {v.luggage}
                  </p>
                  <p className="mt-5 border-t pt-4 leading-6">
                    {
                      [
                        "For a small party, check that everyone has room alongside any child seats.",
                        "Consider a Mercedes V-Class for a family with several bags. Check the layout with every seat in use.",
                        "For a larger party, ask about a Mercedes Sprinter and confirm storage before settling on one vehicle.",
                      ][i]
                    }
                  </p>
                </article>
              ),
          )}
        </div>
        <p className="mt-7 text-center">
          These figures are guides. Models and seating layouts vary.{" "}
          <a className={s["link"]} href="/fleet/">
            View fleet details <ArrowUpRight size={16} className="inline" aria-hidden />
          </a>
        </p>
      </section>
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
          heading="Explore Our Spacious Fleet"
          categoryLabels={labels}
          caption="Select a category to add it to your preview. Confirm the exact vehicle, child seats and luggage space separately before booking."
        />
      </div>
    </>
  );
}

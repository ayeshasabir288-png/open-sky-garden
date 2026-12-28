import { useState } from "react";
import { Clock3, ArrowRight } from "lucide-react";
import { FLEET_VEHICLES } from "@/components/home/FleetCarousel";
import styles from "./Hourly.module.css";

import { labels } from "./content";
export function Planner({ vehicle, choose }: { vehicle: string; choose: (value: string) => void }) {
  const [preview, setPreview] = useState<[string, string][]>([]);
  return (
    <section
      id="book"
      className="relative mx-auto -mt-6 max-w-6xl scroll-mt-28 px-4 sm:-mt-12 sm:px-6"
    >
      <div className="rounded-3xl border bg-white p-5 shadow-xl shadow-navy/10 sm:p-9">
        <h2 className="flex items-center gap-3 text-2xl font-bold">
          <Clock3 className="shrink-0 text-primary" aria-hidden />
          Plan Your Chauffeur Hire
        </h2>
        <form
          className={styles["form"]}
          onChange={() => setPreview([])}
          onSubmit={(e) => {
            e.preventDefault();
            setPreview(
              Array.from(new FormData(e.currentTarget), ([field, value]) => [
                field,
                String(value).trim() || "To be decided",
              ]),
            );
          }}
        >
          <label>
            Pickup location
            <input
              name="Pickup"
              placeholder="Hotel, address or city"
              required
              pattern={".*\\S.*"}
            />
          </label>
          <label>
            Travel date
            <input type="date" name="Date" required />
          </label>
          <label>
            Start time
            <input type="time" name="Local start" required />
          </label>
          <label>
            Requested duration (hours)
            <input
              type="number"
              min="0.01"
              step="0.01"
              name="Hours"
              placeholder="e.g. 4.5"
              required
            />
          </label>
          <label>
            Passengers
            <input type="number" name="Passengers" min="1" defaultValue="1" required />
          </label>
          <label>
            Luggage requirements
            <input name="Luggage" placeholder="Bags and sizes" />
          </label>
          <label>
            Vehicle preference
            <select name="Vehicle" value={vehicle} onChange={(e) => choose(e.target.value)}>
              <option>Any suitable vehicle</option>
              {FLEET_VEHICLES.map((v) => (
                <option key={v.name}>{labels[v.name] ?? v.name}</option>
              ))}
            </select>
          </label>
          <label>
            Planned stops or itinerary
            <textarea rows={1} name="Stops" placeholder="Visits and finish point" />
          </label>
          <p className="self-center text-sm leading-6 text-muted-foreground sm:col-span-2 lg:col-span-3">
            Preview only. This planner does not confirm reservations, send enquiries or collect
            payments. Confirm the route, timing, vehicle and charges separately.
          </p>
          <button className={styles["button"]}>
            Preview itinerary <ArrowRight size={18} aria-hidden />
          </button>
        </form>
        <div role="status">
          {preview.length > 0 && (
            <div className="mt-6 rounded-xl bg-[#effbf8] p-5">
              <h3 className="font-bold">Your itinerary preview</h3>
              <dl className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {preview.map(([field, value]) => (
                  <div key={field}>
                    <dt className="text-sm font-bold text-primary">{field}</dt>
                    <dd className="whitespace-pre-wrap [overflow-wrap:anywhere]">
                      {field === "Vehicle" ? vehicle : value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

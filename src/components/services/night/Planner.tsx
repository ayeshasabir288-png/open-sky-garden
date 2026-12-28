import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  MapPin,
  CalendarDays,
  Users,
  Briefcase,
  Car,
  Clock,
  Navigation,
} from "lucide-react";
import {
  MAX_PASSENGERS,
  MIN_PASSENGERS,
  toIsoDate,
  type BookingInput,
  type BookingErrors,
} from "@/lib/booking";
import { FLEET_VEHICLES } from "@/components/home/FleetCarousel";
import { validateEvening } from "./validateEvening";
import { labels } from "./content";
import styles from "./Night.module.css";

const fields = [
  ["pickup", "Pickup location", "text", MapPin, "Hotel, airport or address"],
  ["dropoff", "Nightlife or event destination", "text", Navigation, "Venue name and address"],
  ["date", "Travel date", "date", CalendarDays, ""],
  ["time", "Pickup time", "time", Clock, ""],
  ["passengers", "Total passengers", "number", Users, ""],
  ["luggage", "Luggage & equipment", "text", Briefcase, "Cases or equipment sizes"],
  ["stops", "Additional stops (optional)", "text", Navigation, "Dinner or another venue"],
  ["returnDate", "Return date", "date", CalendarDays, ""],
  ["returnTime", "Return time", "time", Clock, ""],
] as const;

function capacityNote(count: number, vehicle: string) {
  if (
    (count > 3 && ["Standard Sedan", "Executive Sedan", "Luxury VIP"].includes(vehicle)) ||
    (count > 7 && vehicle === "Premium MPV")
  )
    return "Your group exceeds the listed seats for this choice. Compare a larger vehicle or ask about splitting the group.";
  return "Confirm seating, luggage space and equipment fit before booking.";
}

export function Planner({ vehicle, choose }: { vehicle: string; choose: (value: string) => void }) {
  const [round, setRound] = useState(false);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [preview, setPreview] = useState<
    (BookingInput & { luggage: string; requests: string; stops: string }) | null
  >(null);
  const today = toIsoDate(new Date());
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (name: string) => String(data.get(name) ?? "").trim();
    const trip = {
      pickup: get("pickup"),
      dropoff: get("dropoff"),
      date: get("date"),
      time: get("time"),
      passengers: Number(get("passengers")),
      luggage: get("luggage"),
      requests: get("requests"),
      stops: get("stops"),
      returnTrip: round,
      returnDate: get("returnDate"),
      returnTime: get("returnTime"),
    };
    const issues = validateEvening(trip);
    setErrors(issues);
    const first = Object.keys(issues)[0];
    if (first) {
      setPreview(null);
      document.getElementById("trip-" + first)?.focus();
      return;
    }
    setPreview(trip);
  }
  return (
    <section
      id="book"
      className="relative z-10 mx-auto -mt-5 max-w-6xl scroll-mt-28 px-4 sm:-mt-10 sm:px-6"
    >
      <form
        noValidate
        autoComplete="off"
        onSubmit={submit}
        onChange={() => {
          setPreview(null);
          setErrors({});
        }}
        className="rounded-[1.75rem] border border-indigo-100 border-t-4 border-t-[#5866dd] bg-white p-5 shadow-xl shadow-navy/10 sm:p-8"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-bold">Plan Your Night Party Taxi</h2>
          <label className="flex items-center gap-2 font-medium">
            <input
              type="checkbox"
              checked={round}
              onChange={(e) => setRound(e.target.checked)}
              className="size-5 accent-primary"
            />
            Add return journey
          </label>
        </div>
        {round && (
          <p className="mt-3 rounded-xl bg-[#eef2ff] p-4 text-sm leading-6">
            <strong>Returning after midnight?</strong> Select the next calendar date. For a Saturday
            evening pickup and a 02:00 return, choose Sunday.
          </p>
        )}
        <div className={styles["fields"]}>
          {fields.map(([name, label, type, Icon, placeholder]) => {
            if (name.startsWith("return") && !round) return null;
            const optional = name === "luggage" || name === "stops";
            const error = optional ? undefined : errors[name];
            const id = "trip-" + name;
            return (
              <div key={name}>
                <label htmlFor={id}>
                  <Icon aria-hidden size={16} />
                  {label}
                </label>
                <input
                  id={id}
                  name={name}
                  type={type}
                  placeholder={placeholder}
                  required={!optional}
                  min={type === "date" ? today : type === "number" ? MIN_PASSENGERS : undefined}
                  max={type === "number" ? MAX_PASSENGERS : undefined}
                  defaultValue={type === "number" ? 1 : undefined}
                  aria-invalid={!!error}
                  aria-describedby={error ? id + "-error" : undefined}
                />
                {error && (
                  <p id={id + "-error"} role="alert" className="mt-1 text-sm text-destructive">
                    {error}
                  </p>
                )}
              </div>
            );
          })}
          <div>
            <label htmlFor="vehicle">
              <Car aria-hidden size={16} />
              Vehicle preference
            </label>
            <select id="vehicle" value={vehicle} onChange={(e) => choose(e.target.value)}>
              <option>Any suitable vehicle</option>
              {FLEET_VEHICLES.map((v) => (
                <option key={v.name}>{labels[v.name] ?? v.name}</option>
              ))}
            </select>
          </div>
        </div>
        <label className="mt-5 block font-semibold text-sm" htmlFor="requests">
          Special transportation requests (optional)
        </label>
        <textarea
          id="requests"
          name="requests"
          rows={2}
          className="w-full mt-2 rounded-xl border p-3"
          placeholder="Collection gate, different return pickup point or hotel drop-offs"
        />
        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
            Preview only. This planner does not send enquiries, collect payments, check availability
            or confirm reservations. Plan one group of 1–16 people at a time.
          </p>
          <button className={styles["button"] + " shrink-0"}>
            Preview journey <ArrowRight aria-hidden size={17} />
          </button>
        </div>
        <div role="status">
          {preview && (
            <div className="mt-4 rounded-xl bg-[#ebfaf7] p-5 [overflow-wrap:anywhere]">
              <strong>Your journey preview</strong>
              <p>
                {preview.pickup} → {preview.dropoff} · {preview.date} at {preview.time}
                {preview.returnTrip &&
                  " · Return " + preview.returnDate + " at " + preview.returnTime}
              </p>
              <p>
                Passengers: {preview.passengers} · Luggage: {preview.luggage || "Unspecified"} ·
                Preference: {vehicle}
              </p>
              {preview.stops && <p>Additional stops: {preview.stops}</p>}
              {preview.requests && <p>Requests: {preview.requests}</p>}
              <p className="mt-2 font-medium">{capacityNote(preview.passengers, vehicle)}</p>
            </div>
          )}
        </div>
      </form>
    </section>
  );
}

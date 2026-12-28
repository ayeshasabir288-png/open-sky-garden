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
  validateBooking,
  type BookingInput,
  type BookingErrors,
} from "@/lib/booking";
import { FLEET_VEHICLES } from "@/components/home/FleetCarousel";
import { labels } from "./content";
import styles from "./Family.module.css";

const fields = [
  ["pickup", "Pickup location", "text", MapPin, "Hotel, airport or address"],
  ["dropoff", "Destination", "text", Navigation, "Destination address"],
  ["date", "Pickup date", "date", CalendarDays, ""],
  ["time", "Pickup time", "time", Clock, ""],
  ["passengers", "Passengers incl. children", "number", Users, ""],
  ["luggage", "Luggage requirements", "text", Briefcase, "Suitcases or bulky items"],
  ["returnDate", "Return date", "date", CalendarDays, ""],
  ["returnTime", "Return time", "time", Clock, ""],
] as const;

function capacityNote(count: number, vehicle: string) {
  if (
    (count > 3 && ["Standard Sedan", "Executive Sedan", "Luxury VIP"].includes(vehicle)) ||
    (count > 7 && vehicle === "Premium MPV")
  )
    return "Your group exceeds the listed seats for this choice. Compare a larger vehicle or ask about splitting the group.";
  return "Confirm seating, luggage space and equipment fit before booking. Seat requests depend on availability.";
}

export function Planner({ vehicle, choose }: { vehicle: string; choose: (value: string) => void }) {
  const [round, setRound] = useState(false);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [preview, setPreview] = useState<
    (BookingInput & { luggage: string; equipment: string; seats: string }) | null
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
      equipment: get("equipment"),
      seats: get("seats"),
      returnTrip: round,
      returnDate: get("returnDate"),
      returnTime: get("returnTime"),
    };
    const issues = validateBooking(trip);
    if (
      round &&
      trip.date === trip.returnDate &&
      trip.time &&
      trip.returnTime &&
      trip.returnTime <= trip.time
    )
      issues.returnTime = "Choose a return time after pickup.";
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
        className="rounded-[1.75rem] border bg-white p-5 shadow-xl shadow-navy/10 sm:p-8"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-bold">Plan Your Group Journey</h2>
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
        <div className={styles["fields"]}>
          {fields.map(([name, label, type, Icon, placeholder]) => {
            if (name.startsWith("return") && !round) return null;
            const error = name === "luggage" ? undefined : errors[name];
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
                  required={name !== "luggage"}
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
          <div>
            <label htmlFor="seats">Child or booster seats</label>
            <select name="seats" id="seats">
              <option>No request</option>
              <option>Infant car seat</option>
              <option>Child seat</option>
              <option>Booster seat</option>
              <option>Several seats or types</option>
              <option>Bringing our own</option>
              <option>Need guidance</option>
            </select>
          </div>
        </div>
        <label htmlFor="equipment" className="mt-5 block text-sm font-semibold">
          Pushchairs, mobility equipment or oversized bags (optional)
        </label>
        <input
          className="mt-2 h-12 w-full rounded-xl border px-3 focus:outline-primary"
          id="equipment"
          name="equipment"
          placeholder="Item count and dimensions"
        />
        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
            Preview only. This planner does not send enquiries, take payments or confirm
            reservations. Count every child and infant. Confirm seat requests, luggage space and
            charges separately.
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
              <p>Seat request: {preview.seats}</p>
              {preview.equipment && <p>Equipment: {preview.equipment}</p>}
              <p className="mt-2 font-medium">{capacityNote(preview.passengers, vehicle)}</p>
            </div>
          )}
        </div>
      </form>
    </section>
  );
}

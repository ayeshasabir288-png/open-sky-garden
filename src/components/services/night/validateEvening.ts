import { validateBooking, type BookingInput } from "@/lib/booking";
export function validateEvening(trip: BookingInput, today = new Date()) {
  const issues = validateBooking(trip, today);
  // Native date and time inputs supply local ISO dates and 24-hour times.
  if (
    trip.returnTrip &&
    trip.date &&
    trip.returnDate === trip.date &&
    trip.time &&
    trip.returnTime &&
    trip.returnTime <= trip.time
  ) {
    issues.returnTime = "Choose a later time or the next date for an after-midnight pickup.";
  }
  return issues;
}

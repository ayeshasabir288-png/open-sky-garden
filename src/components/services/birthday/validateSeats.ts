export function validateSeats(seats: number[], passengers: number) {
  if (seats.some((n) => !Number.isInteger(n) || n < 0))
    return "Enter whole seat counts of zero or more.";
  if (seats.reduce((sum, n) => sum + n, 0) > passengers)
    return "Request at most one restraint per passenger, including children in your total.";
  return undefined;
}

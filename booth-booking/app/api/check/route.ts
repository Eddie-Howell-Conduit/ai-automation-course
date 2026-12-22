import { checkAvailability, durations, isQuarterHour, type Reservation } from "../../../lib/availability";
import { readBookings } from "../../../lib/bookings";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const { booth, start = "", minutes, reservations = [] } = body ?? {};
  if (
    (booth !== "A" && booth !== "B") ||
    (start !== "" && !isQuarterHour(start)) ||
    !durations.includes(minutes) ||
    !Array.isArray(reservations) ||
    !reservations.every(item =>
      (item?.booth === "A" || item?.booth === "B") &&
      isQuarterHour(item.start) && isQuarterHour(item.end) && item.start < item.end
    )
  ) {
    return Response.json({ error: "Invalid booking request" }, { status: 400 });
  }

  const result = await checkAvailability(start, minutes, async () => {
    const sample = await readBookings(booth);
    const temporary = reservations.filter((item: Reservation) => item.booth === booth);
    return [...sample, ...temporary];
  });
  return Response.json(result);
}

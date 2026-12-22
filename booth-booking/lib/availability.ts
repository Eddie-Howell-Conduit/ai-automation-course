const opening = 9 * 60;
const closing = 16 * 60 + 30;
export const durations = [15, 30, 45, 60] as const;

function formatTime(minutes: number) {
  const hours = Math.floor(minutes / 60);
  return [hours, minutes % 60].map(value => String(value).padStart(2, "0")).join(":");
}

export const openingHours = `${formatTime(opening)}–${formatTime(closing)}`;
export const startTimes = Array.from(
  { length: (closing - opening) / 15 },
  (_, index) => formatTime(opening + index * 15),
);

export type Reservation = {
  booth: "A" | "B";
  start: string;
  end: string;
};

export function isQuarterHour(time: unknown): time is string {
  return typeof time === "string" && /^([01]\d|2[0-3]):(00|15|30|45)$/.test(time);
}

export type CheckResult = {
  status: "Choose a start time" | "Outside opening hours" | "Unavailable" | "Available";
  end: string | null;
};

function toMinutes(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export async function checkAvailability(
  start: string,
  minutes: (typeof durations)[number],
  loadBookings: () => Promise<{ start: string; end: string }[]>,
): Promise<CheckResult> {
  if (!start) return { status: "Choose a start time", end: null };

  const from = toMinutes(start);
  const until = from + minutes;
  const end = formatTime(until);
  if (from < opening || until > closing) {
    return { status: "Outside opening hours", end };
  }

  const bookings = await loadBookings();
  const overlaps = bookings.some(booking =>
    from < toMinutes(booking.end) && until > toMinutes(booking.start)
  );
  return { status: overlaps ? "Unavailable" : "Available", end };
}

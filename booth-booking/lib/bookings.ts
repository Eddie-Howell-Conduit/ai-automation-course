import { readFile } from "node:fs/promises";
import { join } from "node:path";

export async function readBookings(booth: "A" | "B") {
  const csv = await readFile(join(process.cwd(), "data.csv"), "utf8");
  const rows = csv.trim().split(/\r?\n/).slice(1);
  const bookings = [];
  for (const row of rows) {
    // Only the first four columns matter; the optional note may be empty.
    const [, bookedBooth, start, end] = row.split(",", 4);
    if (bookedBooth === booth) bookings.push({ start, end });
  }
  return bookings;
}

"use client";

import { useEffect, useRef, useState } from "react";
import {
  durations, openingHours, startTimes, type CheckResult, type Reservation,
} from "../lib/availability";

const explanations = {
  "Choose a start time": "",
  "Outside opening hours": `Choose a slot within ${openingHours}.`,
  Unavailable: "This overlaps an existing booking.",
  Available: "The booth is free for the full slot.",
};

async function check(body: string, signal: AbortSignal): Promise<CheckResult> {
  const response = await fetch("/api/check", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    signal,
  });
  if (!response.ok) throw new Error("Check failed");
  return response.json();
}

function Availability({ body, onConfirm }: {
  body: string;
  onConfirm: (end: string) => void;
}) {
  const [result, setResult] = useState<CheckResult | null>(null);
  const [failed, setFailed] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const pending = useRef<AbortController | null>(null);

  // The parent keys this component by the entire request. Changing any field
  // clears its result and cancels both the initial check and any recheck.
  useEffect(() => {
    const controller = new AbortController();
    check(body, controller.signal).then(setResult).catch(() => {
      if (!controller.signal.aborted) setFailed(true);
    });
    return () => {
      controller.abort();
      pending.current?.abort();
    };
  }, [body]);

  async function confirm() {
    if (pending.current || result?.status !== "Available") return;
    const controller = new AbortController();
    pending.current = controller;
    setConfirming(true);
    try {
      const fresh = await check(body, controller.signal);
      if (controller.signal.aborted) return;
      setResult(fresh);
      if (fresh.status === "Available" && fresh.end) onConfirm(fresh.end);
    } catch {
      if (!controller.signal.aborted) {
        setResult(null);
        setFailed(true);
      }
    } finally {
      pending.current = null;
      setConfirming(false);
    }
  }

  const status = result?.status;
  const warning = failed || status === "Unavailable" || status === "Outside opening hours";
  return (
    <>
      <output className={warning ? "warning" : status === "Available" ? "available" : ""}>
        <span>End time<strong>{result?.end ?? "—"}</strong></span>
        <span>
          {failed ? "Could not check availability. Please try again." : status ?? "Checking…"}
          {status && explanations[status] && <small>{explanations[status]}</small>}
        </span>
      </output>
      {status === "Available" && (
        <button type="button" onClick={confirm} disabled={confirming}>
          {confirming ? "Rechecking…" : "Confirm booking"}
        </button>
      )}
    </>
  );
}

type Booking = Reservation & { minutes: number };

export default function BookingForm() {
  const [booth, setBooth] = useState<Reservation["booth"]>("A");
  const [start, setStart] = useState("");
  const [duration, setDuration] = useState<(typeof durations)[number]>(30);
  const [reservations, setReservations] = useState<Booking[]>([]);
  const body = JSON.stringify({ booth, start, minutes: duration, reservations });

  function saveBooking(end: string) {
    setReservations(previous => [...previous, { booth, start, end, minutes: duration }]);
    setStart("");
  }

  return (
    <form onSubmit={event => event.preventDefault()}>
      <fieldset>
        <legend>Booth</legend>
        <div className="choices">
          {(["A", "B"] as const).map(option => (
            <label key={option}>
              <input type="radio" name="booth" value={option}
                checked={booth === option} onChange={() => setBooth(option)} />
              Booth {option}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="start">
        Start time
        <select value={start} onChange={event => setStart(event.target.value)}>
          <option value="">Choose a start time</option>
          {startTimes.map(time => <option key={time}>{time}</option>)}
        </select>
      </label>

      <fieldset>
        <legend>Duration</legend>
        <div className="choices durations">
          {durations.map(minutes => (
            <label key={minutes}>
              <input type="radio" name="duration" value={minutes}
                checked={duration === minutes} onChange={() => setDuration(minutes)} />
              {minutes} min
            </label>
          ))}
        </div>
      </fieldset>

      <Availability key={body} body={body} onConfirm={saveBooking} />
      <div aria-live="polite" className="summaries">
        {reservations.map(booking => (
          <section className="summary" key={booking.booth + booking.start}>
            <h2>Booking confirmed</h2>
            <p>Booth {booking.booth} · {booking.start}–{booking.end} · {booking.minutes} minutes</p>
            <small>This demo booking clears when you refresh the page.</small>
          </section>
        ))}
      </div>
    </form>
  );
}

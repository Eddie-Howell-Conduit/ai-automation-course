import { openingHours } from "../lib/availability";
import BookingForm from "./BookingForm";

function BoothIllustration() {
  return (
    <svg className="booth" viewBox="0 0 210 160" aria-hidden="true">
      <ellipse cx="108" cy="148" rx="96" ry="7" fill="#c7d4fa" />
      <rect x="69" y="9" width="104" height="139" rx="11" fill="#1c398e" />
      <rect x="47" y="9" width="95" height="139" rx="10" fill="#3565ec" />
      <rect x="56" y="18" width="77" height="121" rx="5" fill="#172e71" />
      <path d="M69 26h57v105H69z" fill="#92bafa" />
      <path d="M69 26h57L69 83zm0 68 57-57v9l-57 57z" fill="#b8d9ff" />
      <path d="M69 26h57v8H69z" fill="#668fe2" />
      <rect x="81" y="26" width="33" height="4" rx="2" fill="#fff7c5" />
      <path d="M69 81h35v6H69z" fill="#233f94" />
      <path d="M78 69h17l3 10h5v2H81z" fill="#fff" />
      <path d="M102 101l-5 30m15-30 6 30m-18-12h15" fill="none" stroke="#23396e" strokeWidth="4" />
      <rect x="92" y="95" width="30" height="9" rx="4" fill="#ffb347" />
      <path d="M128 72v17" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <path d="M157 44v72" stroke="#3150a7" strokeWidth="13" strokeDasharray="2 4" />
      <path d="M39 129Q37 94 16 78m23 51q-3-27 10-42m-10 42q-8-22-24-24" stroke="#12645a" strokeWidth="3" fill="none" />
      <path d="M33 102Q7 95 10 72q23 5 23 30m6 8Q34 88 54 79q4 20-15 31m-5 10Q14 122 5 101q19-3 29 19" fill="#168173" />
      <path d="M22 119h32l-5 29H27z" fill="#ffb347" />
      <path d="M180 55l12-8m-11 20h17m-18 12 12 8" stroke="#3565ec" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <header>
        <div>
          <p className="eyebrow">Club demo · Sample day</p>
          <h1>Call booth booking</h1>
          <p>Open {openingHours}</p>
        </div>
        <BoothIllustration />
      </header>
      <BookingForm />
    </main>
  );
}

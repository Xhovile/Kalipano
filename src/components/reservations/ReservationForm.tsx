"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Icon from "@/components/shared/Icon";
import { getLocalDateInputValue } from "@/lib/dates";
import { ROOM_TYPE_LABELS, type RequestedRoomType, parseRoomType } from "@/modules/reservations/reservation.types";

type ReservationReceipt = {
  reference: string;
  arrival: string;
  departure: string;
  roomPreference: RequestedRoomType;
  guests: number;
};

export default function ReservationForm() {
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [guests, setGuests] = useState("2");
  const [roomPreference, setRoomPreference] = useState<RequestedRoomType>("any");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<ReservationReceipt | null>(null);
  const idempotencyKey = useRef<string | null>(null);

  useEffect(() => {
    const requestedRoom = parseRoomType(new URLSearchParams(window.location.search).get("room"));
    if (requestedRoom) setRoomPreference(requestedRoom);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");

    if (!arrival || !departure || departure <= arrival) {
      setStatus("Your check-out date must be later than your check-in date.");
      return;
    }
    if (!privacyConsent) {
      setStatus("Please agree to the use of your details to respond to this enquiry.");
      return;
    }

    if (!idempotencyKey.current) idempotencyKey.current = crypto.randomUUID();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idempotencyKey: idempotencyKey.current,
          arrival, departure, guests, roomPreference, fullName, email, phone, message,
          privacyConsent, website
        })
      });
      const result = await response.json();

      if (!response.ok) throw new Error(result.error || "We could not submit your enquiry. Please try again.");
      if (!result.reference) {
        setStatus("Thank you. If you need assistance, call Sunbird Central Reservations on 4424.");
        return;
      }

      setReceipt({
        reference: result.reference,
        arrival,
        departure,
        roomPreference,
        guests: Number(guests)
      });
      idempotencyKey.current = null;
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "We could not submit your enquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (receipt) {
    return (
      <div className="reservation-success" role="status" aria-live="polite">
        <span className="success-icon"><Icon name="check" size={34} /></span>
        <span className="eyebrow">ENQUIRY RECEIVED</span>
        <h3>Thank you, {fullName.split(" ")[0]}.</h3>
        <p>Your reservation enquiry has been received by Kalipano Hotel. Our reservations team will contact you to confirm room availability, rates and the next steps.</p>
        <div className="reservation-reference"><span>REFERENCE NUMBER</span><strong>{receipt.reference}</strong></div>
        <div className="request-summary">
          <div><span>Check-in</span><strong>{receipt.arrival}</strong></div>
          <div><span>Check-out</span><strong>{receipt.departure}</strong></div>
          <div><span>Room preference</span><strong>{ROOM_TYPE_LABELS[receipt.roomPreference]}</strong></div>
          <div><span>Guests</span><strong>{receipt.guests}</strong></div>
        </div>
        <p className="reservation-confirmation-note">This is an enquiry, not a confirmed booking. Please wait for confirmation from the hotel.</p>
      </div>
    );
  }

  return (
    <form className="reservation-form" onSubmit={handleSubmit}>
      <div className="form-heading"><span className="eyebrow">RESERVATION ENQUIRY</span><h3>Make a reservation</h3></div>
      <div className="form-grid form-grid--two">
        <label><span>Check-in date</span><div className="input-with-icon"><Icon name="calendar" size={17} /><input required type="date" min={getLocalDateInputValue()} value={arrival} onChange={(event) => { const next = event.target.value; setArrival(next); if (departure && next >= departure) setDeparture(""); }} /></div></label>
        <label><span>Check-out date</span><div className="input-with-icon"><Icon name="calendar" size={17} /><input required type="date" min={arrival || getLocalDateInputValue()} value={departure} onChange={(event) => setDeparture(event.target.value)} /></div></label>
      </div>
      <div className="form-grid form-grid--two">
        <label><span>Guests</span><div className="input-with-icon"><Icon name="people" size={17} /><select value={guests} onChange={(event) => setGuests(event.target.value)}><option value="1">1 adult</option><option value="2">2 adults</option><option value="3">3 guests</option><option value="4">4 guests</option><option value="5">5 guests</option><option value="6">6 guests</option><option value="7">7 guests</option><option value="8">8 guests</option><option value="9">9 guests</option><option value="10">10 guests</option></select></div></label>
        <label><span>Room preference</span><div className="input-with-icon"><Icon name="bed" size={17} /><select value={roomPreference} onChange={(event) => setRoomPreference(parseRoomType(event.target.value) || "any")}><option value="any">Any room</option><option value="deluxe_room">Deluxe Room</option><option value="suite">Suite</option><option value="special_assistance_room">Special Assistance Room</option></select></div></label>
      </div>
      <div className="form-divider" />
      <label><span>Full name</span><input required type="text" autoComplete="name" maxLength={150} placeholder="Your name" value={fullName} onChange={(event) => setFullName(event.target.value)} /></label>
      <div className="form-grid form-grid--two">
        <label><span>Email address</span><input required type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} /></label>
        <label><span>Phone number</span><input type="tel" autoComplete="tel" maxLength={40} placeholder="+265 ..." value={phone} onChange={(event) => setPhone(event.target.value)} /></label>
      </div>
      <label><span>Additional details <small>(optional)</small></span><textarea rows={3} maxLength={1500} placeholder="Tell us a little about your visit..." value={message} onChange={(event) => setMessage(event.target.value)} /></label>
      <label className="reservation-consent"><input type="checkbox" checked={privacyConsent} onChange={(event) => setPrivacyConsent(event.target.checked)} /><span>I agree that Kalipano Hotel may use my details to respond to this reservation enquiry.</span></label>
      <div className="reservation-honeypot" aria-hidden="true"><label>Leave this field empty<input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} /></label></div>
      <button className="button button-green form-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? "Submitting enquiry…" : "Send reservation enquiry"} <Icon name="arrow" size={17} /></button>
      {status ? <p className="form-status" role="alert">{status}</p> : <p className="form-disclaimer">Our reservations team will respond using the contact details you provide.</p>}
    </form>
  );
}

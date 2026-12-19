"use client";

import { useEffect, useState, type FormEvent } from "react";
import Icon from "@/components/shared/Icon";
import { getLocalDateInputValue } from "@/lib/dates";
import { createReservationMailto } from "@/modules/reservations/reservation.service";
import { validateReservationEnquiry } from "@/modules/reservations/reservation.validation";
import type { ReservationEnquiry } from "@/modules/reservations/reservation.types";

export default function ReservationForm() {
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [guests, setGuests] = useState("2");
  const [roomPreference, setRoomPreference] = useState("Any room");

  useEffect(() => {
    const requestedRoom = new URLSearchParams(window.location.search).get("room");
    const supportedRooms = ["Any room", "Deluxe Room", "Suite", "Special Assistance Room"];
    if (requestedRoom && supportedRooms.includes(requestedRoom)) setRoomPreference(requestedRoom);
  }, []);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const enquiry: ReservationEnquiry = {
      arrival,
      departure,
      guests,
      roomPreference,
      fullName,
      email,
      phone,
      message
    };
    const validationError = validateReservationEnquiry(enquiry);

    if (validationError) {
      setStatus(validationError);
      return;
    }

    window.location.href = createReservationMailto(enquiry);
    setStatus("Your email application should open with your enquiry details. Review the message and send it to complete your request.");
  }

  return (
    <form className="reservation-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <span className="eyebrow">RESERVATION ENQUIRY</span>
        <h3>Plan your visit</h3>
      </div>
      <div className="form-grid form-grid--two">
        <label>
          <span>Check-in date</span>
          <div className="input-with-icon">
            <Icon name="calendar" size={17} />
            <input
              required
              type="date"
              min={getLocalDateInputValue()}
              value={arrival}
              onChange={(event) => {
                const nextArrival = event.target.value;
                setArrival(nextArrival);
                if (departure && nextArrival >= departure) setDeparture("");
                setStatus("");
              }}
            />
          </div>
        </label>
        <label>
          <span>Check-out date</span>
          <div className="input-with-icon">
            <Icon name="calendar" size={17} />
            <input
              required
              type="date"
              min={arrival || getLocalDateInputValue()}
              value={departure}
              onChange={(event) => {
                setDeparture(event.target.value);
                setStatus("");
              }}
            />
          </div>
        </label>
      </div>
      <div className="form-grid form-grid--two">
        <label>
          <span>Guests</span>
          <div className="input-with-icon">
            <Icon name="people" size={17} />
            <select value={guests} onChange={(event) => setGuests(event.target.value)}>
              <option value="1">1 adult</option>
              <option value="2">2 adults</option>
              <option value="3">3 guests</option>
              <option value="4">4 guests</option>
              <option value="5+">5 or more guests</option>
            </select>
          </div>
        </label>
        <label>
          <span>Room preference</span>
          <div className="input-with-icon">
            <Icon name="bed" size={17} />
            <select value={roomPreference} onChange={(event) => setRoomPreference(event.target.value)}>
              <option>Any room</option>
              <option>Deluxe Room</option>
              <option>Suite</option><option>Special Assistance Room</option>
            </select>
          </div>
        </label>
      </div>
      <div className="form-divider" />
      <label>
        <span>Full name</span>
        <input required type="text" autoComplete="name" placeholder="Your name" value={fullName} onChange={(event) => setFullName(event.target.value)} />
      </label>
      <div className="form-grid form-grid--two">
        <label>
          <span>Email address</span>
          <input required type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} />
        </label>
        <label>
          <span>Phone number</span>
          <input type="tel" autoComplete="tel" placeholder="+265 ..." value={phone} onChange={(event) => setPhone(event.target.value)} />
        </label>
      </div>
      <label>
        <span>Additional details <small>(optional)</small></span>
        <textarea rows={3} placeholder="Tell us a little about your visit..." value={message} onChange={(event) => setMessage(event.target.value)} />
      </label>
      <button className="button button-green form-submit" type="submit">
        Send reservation enquiry <Icon name="arrow" size={17} />
      </button>
      {status ? <p className="form-status" role="status">{status}</p> : <p className="form-disclaimer">Your enquiry will be addressed to Sunbird Central Reservations.</p>}
    </form>
  );
}

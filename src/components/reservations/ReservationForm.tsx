"use client";
import { useState,type FormEvent } from "react";
import { hotelContact } from "@/data/hotel";
import Icon from "@/components/shared/Icon";

function getLocalDate() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset()*60_000).toISOString().slice(0,10);
}

export default function ReservationForm() {
  const [arrival,setArrival]=useState("");
  const [departure,setDeparture]=useState("");
  const [guests,setGuests]=useState("2");
  const [room,setRoom]=useState("Any room");
  const [fullName,setFullName]=useState("");
  const [email,setEmail]=useState("");
  const [phone,setPhone]=useState("");
  const [message,setMessage]=useState("");
  const [status,setStatus]=useState("");

  function handleSubmit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!arrival || !departure || departure<=arrival) { setStatus("Please choose a check-out date later than your check-in date."); return; }
    const subject=encodeURIComponent("Reservation enquiry — Kalipano Hotel");
    const body=encodeURIComponent(["Reservation enquiry for Kalipano Hotel","","Guest name: "+fullName,"Email: "+email,"Phone: "+(phone||"Not provided"),"Check-in: "+arrival,"Check-out: "+departure,"Guests: "+guests,"Room preference: "+room,"","Additional details:",message||"None"].join("\n"));
    window.location.href="mailto:"+hotelContact.email+"?subject="+subject+"&body="+body;
    setStatus("Your email application should open with your enquiry details. Review the message and send it to complete your request.");
  }

  return <form className="reservation-form" onSubmit={handleSubmit}>
    <div className="form-heading"><span className="eyebrow">RESERVATION ENQUIRY</span><h3>Plan your visit</h3></div>
    <div className="form-grid form-grid--two">
      <label><span>Check-in date</span><div className="input-with-icon"><Icon name="calendar" size={17} /><input required type="date" min={getLocalDate()} value={arrival} onChange={(e)=>{const next=e.target.value;setArrival(next);if(departure&&next>=departure)setDeparture("");setStatus("");}} /></div></label>
      <label><span>Check-out date</span><div className="input-with-icon"><Icon name="calendar" size={17} /><input required type="date" min={arrival||getLocalDate()} value={departure} onChange={(e)=>{setDeparture(e.target.value);setStatus("");}} /></div></label>
    </div>
    <div className="form-grid form-grid--two">
      <label><span>Guests</span><div className="input-with-icon"><Icon name="people" size={17} /><select value={guests} onChange={(e)=>setGuests(e.target.value)}><option value="1">1 adult</option><option value="2">2 adults</option><option value="3">3 guests</option><option value="4">4 guests</option><option value="5+">5 or more guests</option></select></div></label>
      <label><span>Room preference</span><div className="input-with-icon"><Icon name="bed" size={17} /><select value={room} onChange={(e)=>setRoom(e.target.value)}><option>Any room</option><option>Deluxe Room</option><option>Suite</option></select></div></label>
    </div>
    <div className="form-divider" />
    <label><span>Full name</span><input required type="text" autoComplete="name" placeholder="Your name" value={fullName} onChange={(e)=>setFullName(e.target.value)} /></label>
    <div className="form-grid form-grid--two">
      <label><span>Email address</span><input required type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e)=>setEmail(e.target.value)} /></label>
      <label><span>Phone number</span><input type="tel" autoComplete="tel" placeholder="+265 ..." value={phone} onChange={(e)=>setPhone(e.target.value)} /></label>
    </div>
    <label><span>Additional details <small>(optional)</small></span><textarea rows={3} placeholder="Tell us a little about your visit..." value={message} onChange={(e)=>setMessage(e.target.value)} /></label>
    <button className="button button-green form-submit" type="submit">Send reservation enquiry <Icon name="arrow" size={17} /></button>
    {status ? <p className="form-status" role="status">{status}</p> : <p className="form-disclaimer">Your enquiry will be addressed to Sunbird Central Reservations.</p>}
  </form>;
}

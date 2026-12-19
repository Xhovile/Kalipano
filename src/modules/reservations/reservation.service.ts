import { hotelContact } from "@/data/hotel";
import type { ReservationEnquiry } from "./reservation.types";

export function createReservationMailto(enquiry: ReservationEnquiry): string {
  const subject = encodeURIComponent("Reservation enquiry — Kalipano Hotel");
  const body = encodeURIComponent([
    "Reservation enquiry for Kalipano Hotel",
    "",
    "Guest name: " + enquiry.fullName,
    "Email: " + enquiry.email,
    "Phone: " + (enquiry.phone?.trim() || "Not provided"),
    "Check-in: " + enquiry.arrival,
    "Check-out: " + enquiry.departure,
    "Guests: " + enquiry.guests,
    "Room preference: " + enquiry.roomPreference,
    "",
    "Additional details:",
    enquiry.message?.trim() || "None"
  ].join("\n"));

  return "mailto:" + hotelContact.email + "?subject=" + subject + "&body=" + body;
}

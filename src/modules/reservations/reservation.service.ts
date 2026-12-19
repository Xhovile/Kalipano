import { randomBytes } from "node:crypto";
import type { ReservationEnquiry } from "./reservation.types";

export function createReservationReference(date = new Date()): string {
  const year = date.getUTCFullYear();
  const suffix = randomBytes(3).toString("hex").toUpperCase();
  return "KAL-" + year + "-" + suffix;
}

export function createReservationInsertValues(enquiry: ReservationEnquiry, referenceCode: string) {
  return [
    referenceCode,
    enquiry.idempotencyKey,
    enquiry.fullName,
    enquiry.email,
    enquiry.phone ?? null,
    enquiry.arrival,
    enquiry.departure,
    enquiry.guests,
    enquiry.roomPreference,
    enquiry.message ?? null
  ];
}

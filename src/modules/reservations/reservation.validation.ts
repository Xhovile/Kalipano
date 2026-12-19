import type { ReservationEnquiry } from "./reservation.types";

export function validateReservationEnquiry(enquiry: ReservationEnquiry): string | null {
  if (!enquiry.arrival || !enquiry.departure) {
    return "Select your check-in and check-out dates.";
  }
  if (enquiry.departure <= enquiry.arrival) {
    return "Your check-out date must be later than your check-in date.";
  }
  if (!enquiry.fullName.trim()) {
    return "Enter the guest's full name.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email.trim())) {
    return "Enter a valid email address.";
  }
  return null;
}

import { ROOM_TYPES, parseRoomType, type ReservationEnquiry } from "./reservation.types";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function isRealDate(value: string): boolean {
  if (!ISO_DATE_PATTERN.test(value)) return false;
  const date = new Date(value + "T00:00:00.000Z");
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function getTodayInMalawi(): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Blantyre",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return values.year + "-" + values.month + "-" + values.day;
}

export function validateReservationEnquiry(input: unknown): {
  data?: ReservationEnquiry;
  error?: string;
} {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { error: "Please complete the reservation form." };
  }

  const value = input as Record<string, unknown>;
  const idempotencyKey = typeof value.idempotencyKey === "string" ? value.idempotencyKey : "";
  const arrival = typeof value.arrival === "string" ? value.arrival : "";
  const departure = typeof value.departure === "string" ? value.departure : "";
  const fullName = typeof value.fullName === "string" ? value.fullName.trim() : "";
  const email = typeof value.email === "string" ? value.email.trim().toLowerCase() : "";
  const phone = typeof value.phone === "string" ? value.phone.trim() : "";
  const message = typeof value.message === "string" ? value.message.trim() : "";
  const guestsRaw = value.guests;
  const guests = typeof guestsRaw === "number"
    ? guestsRaw
    : typeof guestsRaw === "string" && /^\d+$/.test(guestsRaw)
      ? Number(guestsRaw)
      : guestsRaw === "5+"
        ? 5
        : 0;
  const roomPreference = parseRoomType(value.roomPreference);

  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(idempotencyKey)) return { error: "Please refresh the page and try again." };
  if (!isRealDate(arrival) || !isRealDate(departure)) return { error: "Enter valid check-in and check-out dates." };
  if (departure <= arrival) return { error: "Your check-out date must be later than your check-in date." };
  if (arrival < getTodayInMalawi()) return { error: "Check-in date cannot be in the past." };
  if (!fullName || fullName.length > 150) return { error: "Enter your name (up to 150 characters)." };
  if (!EMAIL_PATTERN.test(email) || email.length > 254) return { error: "Enter a valid email address." };
  if (phone.length > 40) return { error: "Phone number is too long." };
  if (message.length > 1500) return { error: "Additional details must be 1,500 characters or fewer." };
  if (!Number.isInteger(guests) || guests < 1 || guests > 10) return { error: "Select between 1 and 10 guests." };
  if (!roomPreference || !ROOM_TYPES.includes(roomPreference)) return { error: "Select a valid room preference." };
  if (value.privacyConsent !== true) return { error: "Please agree to the use of your details to respond to this enquiry." };

  return {
    data: {
      idempotencyKey,
      arrival,
      departure,
      guests,
      roomPreference,
      fullName,
      email,
      phone: phone || undefined,
      message: message || undefined,
      privacyConsent: true
    }
  };
}

export const ROOM_TYPES = [
  "any",
  "deluxe_room",
  "suite",
  "special_assistance_room"
] as const;

export type RequestedRoomType = (typeof ROOM_TYPES)[number];
export type AssignedRoomType = Exclude<RequestedRoomType, "any">;

export const RESERVATION_STATUSES = [
  "pending",
  "contacted",
  "confirmed",
  "declined",
  "cancelled"
] as const;

export type ReservationStatus = (typeof RESERVATION_STATUSES)[number];

export type ReservationEnquiry = {
  idempotencyKey: string;
  arrival: string;
  departure: string;
  guests: number;
  roomPreference: RequestedRoomType;
  fullName: string;
  email: string;
  phone?: string;
  message?: string;
  privacyConsent: boolean;
};

export const ROOM_INVENTORY: Record<AssignedRoomType, number> = {
  deluxe_room: 47,
  suite: 6,
  special_assistance_room: 1
};

export const ROOM_TYPE_LABELS: Record<RequestedRoomType, string> = {
  any: "Any room",
  deluxe_room: "Deluxe Room",
  suite: "Suite",
  special_assistance_room: "Special Assistance Room"
};

export function parseRoomType(value: unknown): RequestedRoomType | null {
  if (typeof value !== "string") return null;
  const normalized = value.trim().toLowerCase();
  const roomTypes: Record<string, RequestedRoomType> = {
    "any room": "any",
    any: "any",
    deluxe: "deluxe_room",
    "deluxe room": "deluxe_room",
    deluxe_room: "deluxe_room",
    suite: "suite",
    "special needs room": "special_assistance_room",
    "special assistance room": "special_assistance_room",
    special_assistance_room: "special_assistance_room"
  };
  return roomTypes[normalized] ?? null;
}

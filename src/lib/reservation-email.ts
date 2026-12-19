import nodemailer from "nodemailer";
import { hotelContact } from "@/data/hotel";
import { ROOM_TYPE_LABELS, type RequestedRoomType } from "@/modules/reservations/reservation.types";

type ReservationEmailDetails = {
  referenceCode: string;
  guestName: string;
  guestEmail: string;
  guestPhone?: string | null;
  checkIn: string;
  checkOut: string;
  guestCount: number;
  roomType: RequestedRoomType;
  specialRequests?: string | null;
};

function formatDate(value: string): string {
  return new Date(value + "T00:00:00").toLocaleDateString("en-MW", {
    day: "2-digit", month: "short", year: "numeric"
  });
}

export async function sendReservationNotifications(reservation: ReservationEmailDetails): Promise<"sent" | "not_configured" | "failed"> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;
  const from = process.env.SMTP_FROM;
  const port = Number(process.env.SMTP_PORT || 587);

  if (!host || !user || !pass || !from || !Number.isInteger(port)) return "not_configured";

  const transport = nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE === "true",
    auth: { user, pass },
    connectionTimeout: 10000,
    socketTimeout: 15000
  });

  try {
    const roomLabel = ROOM_TYPE_LABELS[reservation.roomType];
    const dates = formatDate(reservation.checkIn) + " – " + formatDate(reservation.checkOut);
    const hotelTo = process.env.RESERVATIONS_NOTIFICATION_TO || hotelContact.email;
    const detailText = [
      "Reservation reference: " + reservation.referenceCode,
      "Guest: " + reservation.guestName,
      "Email: " + reservation.guestEmail,
      "Phone: " + (reservation.guestPhone || "Not provided"),
      "Dates: " + dates,
      "Guests: " + reservation.guestCount,
      "Room preference: " + roomLabel,
      "Additional details: " + (reservation.specialRequests || "None"),
      "",
      "Status: Pending — availability and rates must be confirmed by the reservations team."
    ].join("\n");

    await transport.sendMail({
      from,
      to: hotelTo,
      replyTo: reservation.guestEmail,
      subject: "New Kalipano reservation enquiry — " + reservation.referenceCode,
      text: detailText
    });

    await transport.sendMail({
      from,
      to: reservation.guestEmail,
      subject: "Kalipano Hotel has received your enquiry — " + reservation.referenceCode,
      text: [
        "Dear " + reservation.guestName + ",",
        "",
        "Thank you for contacting Kalipano Hotel.",
        "We have received your reservation enquiry.",
        "",
        "Reference: " + reservation.referenceCode,
        "Requested dates: " + dates,
        "Room preference: " + roomLabel,
        "Guests: " + reservation.guestCount,
        "",
        "Your reservation is not yet confirmed. Our reservations team will contact you to confirm availability, rates and the next steps.",
        "",
        "For assistance, call Sunbird Central Reservations on 4424.",
        "",
        "Kalipano Hotel by Sunbird"
      ].join("\n")
    });

    return "sent";
  } catch (error) {
    console.error("Kalipano reservation email failed:", error instanceof Error ? error.message : error);
    return "failed";
  } finally {
    transport.close();
  }
}


export type ReservationStatusNotice = {
  referenceCode: string;
  guestName: string;
  guestEmail: string;
  checkIn: string;
  checkOut: string;
  status: "confirmed" | "declined" | "cancelled";
  assignedRoomType?: "deluxe_room" | "suite" | "special_assistance_room";
  assignedRoomCount?: number;
};

export async function sendReservationStatusNotification(
  reservation: ReservationStatusNotice
): Promise<"sent" | "not_configured" | "failed"> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;
  const from = process.env.SMTP_FROM;
  const port = Number(process.env.SMTP_PORT || 587);

  if (!host || !user || !pass || !from || !Number.isInteger(port)) return "not_configured";

  const statusText = {
    confirmed: "Your reservation has been confirmed.",
    declined: "We are unable to accept this reservation request.",
    cancelled: "Your reservation has been cancelled."
  }[reservation.status];

  const roomLabel = reservation.assignedRoomType
    ? ROOM_TYPE_LABELS[reservation.assignedRoomType]
    : "As requested";
  const dates = formatDate(reservation.checkIn) + " – " + formatDate(reservation.checkOut);
  const transport = nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE === "true",
    auth: { user, pass },
    connectionTimeout: 10000,
    socketTimeout: 15000
  });

  try {
    await transport.sendMail({
      from,
      to: reservation.guestEmail,
      subject: "Kalipano Hotel reservation update — " + reservation.referenceCode,
      text: [
        "Dear " + reservation.guestName + ",",
        "",
        statusText,
        "",
        "Reservation reference: " + reservation.referenceCode,
        "Dates: " + dates,
        "Room category: " + roomLabel,
        "Rooms allocated: " + (reservation.assignedRoomCount || 1),
        "",
        reservation.status === "confirmed"
          ? "Please keep this reference for your stay. Contact Sunbird Central Reservations on 4424 if you need assistance."
          : "For assistance or clarification, contact Sunbird Central Reservations on 4424.",
        "",
        "Kalipano Hotel by Sunbird"
      ].join("\n")
    });
    return "sent";
  } catch (error) {
    console.error("Kalipano reservation status email failed:", error instanceof Error ? error.message : error);
    return "failed";
  } finally {
    transport.close();
  }
}

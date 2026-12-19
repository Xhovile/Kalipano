import { createHmac } from "node:crypto";
import { NextResponse } from "next/server";
import { getDbPool, withTransaction } from "@/lib/db";
import { sendReservationNotifications } from "@/lib/reservation-email";
import { createReservationInsertValues, createReservationReference } from "@/modules/reservations/reservation.service";
import { validateReservationEnquiry } from "@/modules/reservations/reservation.validation";

export const runtime = "nodejs";

function getClientFingerprint(request: Request): string {
  const address = request.headers.get("x-real-ip")
    || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || "unknown";
  const secret = process.env.RESERVATION_RATE_LIMIT_SECRET || process.env.DATABASE_URL || "kalipano-rate-limit";
  return createHmac("sha256", secret).update("public:" + address).digest("hex");
}

export async function POST(request: Request) {
  try {
    const contentLength = Number(request.headers.get("content-length") || "0");
    if (contentLength > 20000) {
      return NextResponse.json({ error: "Your request is too large." }, { status: 413 });
    }

    let parsed: unknown;
    try {
      parsed = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid reservation request." }, { status: 400 });
    }

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ error: "Invalid reservation request." }, { status: 400 });
    }
    const body = parsed as Record<string, unknown>;

    if (typeof body.website === "string" && body.website.trim()) {
      return NextResponse.json({ received: true, reference: null, status: "pending" }, { status: 202 });
    }

    const validated = validateReservationEnquiry(body);
    if (!validated.data) {
      return NextResponse.json({ error: validated.error || "Please check your details." }, { status: 400 });
    }

    const pool = getDbPool();
    const rateLimit = await pool.query(
      "INSERT INTO reservation_rate_limits (fingerprint, window_started_at, submission_count, updated_at) " +
      "VALUES ($1, NOW(), 1, NOW()) " +
      "ON CONFLICT (fingerprint) DO UPDATE SET " +
      "window_started_at = CASE WHEN reservation_rate_limits.window_started_at < NOW() - INTERVAL '10 minutes' THEN NOW() ELSE reservation_rate_limits.window_started_at END, " +
      "submission_count = CASE WHEN reservation_rate_limits.window_started_at < NOW() - INTERVAL '10 minutes' THEN 1 ELSE reservation_rate_limits.submission_count + 1 END, " +
      "updated_at = NOW() RETURNING submission_count",
      [getClientFingerprint(request)]
    );

    if (Number(rateLimit.rows[0]?.submission_count || 0) > 5) {
      return NextResponse.json(
        { error: "Too many reservation enquiries from this connection. Please try again in a few minutes or call 4424." },
        { status: 429, headers: { "Retry-After": "600" } }
      );
    }

    const existing = await pool.query(
      "SELECT id, reference_code, status, created_at FROM reservation_requests WHERE idempotency_key = $1 LIMIT 1",
      [validated.data.idempotencyKey]
    );

    if (existing.rows[0]) {
      return NextResponse.json({
        received: true,
        reference: existing.rows[0].reference_code,
        status: existing.rows[0].status,
        createdAt: existing.rows[0].created_at
      });
    }

    const referenceCode = createReservationReference();
    const result = await withTransaction(async (client) => {
      const inserted = await client.query(
        "INSERT INTO reservation_requests (" +
        "reference_code, idempotency_key, guest_name, guest_email, guest_phone, " +
        "check_in, check_out, guest_count, requested_room_type, special_requests" +
        ") VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) " +
        "ON CONFLICT (idempotency_key) DO NOTHING " +
        "RETURNING id, reference_code, status, created_at, guest_name, guest_email, guest_phone, " +
        "check_in, check_out, guest_count, requested_room_type, special_requests",
        createReservationInsertValues(validated.data!, referenceCode)
      );

      if (!inserted.rows[0]) {
        const duplicate = await client.query(
          "SELECT id, reference_code, status, created_at FROM reservation_requests WHERE idempotency_key = $1 LIMIT 1",
          [validated.data!.idempotencyKey]
        );
        if (!duplicate.rows[0]) throw new Error("Reservation could not be saved.");
        return { reservation: duplicate.rows[0], created: false };
      }

      const saved = inserted.rows[0];
      await client.query(
        "INSERT INTO reservation_events (reservation_id, previous_status, new_status, actor, note) " +
        "VALUES ($1, NULL, 'pending', 'guest', 'Reservation enquiry submitted')",
        [saved.id]
      );
      return { reservation: saved, created: true };
    });

    const reservation = result.reservation;
    if (!result.created) {
      return NextResponse.json({
        received: true,
        reference: reservation.reference_code,
        status: reservation.status,
        createdAt: reservation.created_at
      });
    }

    const notificationStatus = await sendReservationNotifications({
      referenceCode: reservation.reference_code,
      guestName: reservation.guest_name,
      guestEmail: reservation.guest_email,
      guestPhone: reservation.guest_phone,
      checkIn: String(reservation.check_in).slice(0, 10),
      checkOut: String(reservation.check_out).slice(0, 10),
      guestCount: reservation.guest_count,
      roomType: reservation.requested_room_type,
      specialRequests: reservation.special_requests
    });

    try {
      await pool.query(
        "UPDATE reservation_requests SET notification_status = $2, " +
        "notification_sent_at = CASE WHEN $2 = 'sent' THEN NOW() ELSE NULL END WHERE id = $1",
        [reservation.id, notificationStatus]
      );
    } catch (error) {
      console.error("Reservation notification status update failed:", error instanceof Error ? error.message : error);
    }

    return NextResponse.json({
      received: true,
      reference: reservation.reference_code,
      status: reservation.status,
      createdAt: reservation.created_at
    }, { status: 201 });
  } catch (error) {
    console.error("Reservation submission failed:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { error: "We could not process your enquiry right now. Please try again or call Sunbird Central Reservations on 4424." },
      { status: 503 }
    );
  }
}

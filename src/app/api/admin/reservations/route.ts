import { NextResponse } from "next/server";
import { getDbPool, withTransaction } from "@/lib/db";
import { hasValidAdminSession, isSameOriginRequest } from "@/modules/reservations/admin-session";
import { sendReservationStatusNotification } from "@/lib/reservation-email";
import {
  RESERVATION_STATUSES,
  ROOM_INVENTORY,
  parseRoomType,
  type AssignedRoomType,
  type ReservationStatus
} from "@/modules/reservations/reservation.types";

export const runtime = "nodejs";

const ALLOWED_TRANSITIONS: Record<ReservationStatus, ReservationStatus[]> = {
  pending: ["contacted", "confirmed", "declined", "cancelled"],
  contacted: ["confirmed", "declined", "cancelled"],
  confirmed: ["cancelled"],
  declined: [],
  cancelled: []
};

function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: Request) {
  if (!hasValidAdminSession(request)) return jsonError("Authentication required.", 401);

  try {
    const url = new URL(request.url);
    const requestedStatus = url.searchParams.get("status") || "all";
    const status = requestedStatus === "all" || RESERVATION_STATUSES.includes(requestedStatus as ReservationStatus)
      ? requestedStatus
      : "all";
    const pool = getDbPool();
    const select = "SELECT id, reference_code, guest_name, guest_email, guest_phone, check_in, check_out, " +
      "guest_count, requested_room_type, assigned_room_type, assigned_room_count, special_requests, status, admin_notes, " +
      "notification_status, created_at, updated_at FROM reservation_requests ";

    const [reservations, counts] = await Promise.all([
      status === "all"
        ? pool.query(select + "ORDER BY created_at DESC LIMIT 200")
        : pool.query(select + "WHERE status = $1 ORDER BY created_at DESC LIMIT 200", [status]),
      pool.query("SELECT status, COUNT(*)::int AS count FROM reservation_requests GROUP BY status")
    ]);

    return NextResponse.json({
      reservations: reservations.rows,
      counts: Object.fromEntries(counts.rows.map((row) => [row.status, row.count])),
      totalReturned: reservations.rows.length
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Admin reservation list failed:", error instanceof Error ? error.message : error);
    return jsonError("Reservations could not be loaded. Check the database connection.", 503);
  }
}

export async function PATCH(request: Request) {
  if (!hasValidAdminSession(request)) return jsonError("Authentication required.", 401);
  if (!isSameOriginRequest(request)) return jsonError("Invalid request origin.", 403);

  let parsed: unknown;
  try {
    parsed = await request.json();
  } catch {
    return jsonError("Invalid update request.", 400);
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return jsonError("Invalid update request.", 400);
  }
  const body = parsed as Record<string, unknown>;

  const id = typeof body.id === "string" ? body.id : "";
  const nextStatus = typeof body.status === "string" ? body.status as ReservationStatus : null;
  const adminNotes = typeof body.adminNotes === "string" ? body.adminNotes.trim() : undefined;
  const suppliedRoomType = body.assignedRoomType === undefined ? null : parseRoomType(body.assignedRoomType);
  const suppliedRoomCount = body.assignedRoomCount === undefined ? null : Number(body.assignedRoomCount);

  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
    return jsonError("Invalid reservation record.", 400);
  }
  if (!nextStatus || !RESERVATION_STATUSES.includes(nextStatus)) {
    return jsonError("Select a valid reservation status.", 400);
  }
  if (adminNotes !== undefined && adminNotes.length > 3000) {
    return jsonError("Internal notes must be 3,000 characters or fewer.", 400);
  }
  if (body.assignedRoomType !== undefined && (!suppliedRoomType || suppliedRoomType === "any")) {
    return jsonError("Select a specific room category.", 400);
  }
  if (body.assignedRoomCount !== undefined &&
      (!Number.isInteger(suppliedRoomCount) || (suppliedRoomCount as number) < 1 || (suppliedRoomCount as number) > 10)) {
    return jsonError("Allocate between 1 and 10 rooms.", 400);
  }

  try {
    const transactionResult = await withTransaction(async (client) => {
      const selected = await client.query(
        "SELECT id, reference_code, requested_room_type, assigned_room_type, assigned_room_count, check_in, check_out, status " +
        "FROM reservation_requests WHERE id = $1 FOR UPDATE",
        [id]
      );
      const current = selected.rows[0];
      if (!current) {
        const error = new Error("Reservation not found.");
        error.name = "NotFoundError";
        throw error;
      }

      const currentStatus = current.status as ReservationStatus;
      if (nextStatus !== currentStatus && !ALLOWED_TRANSITIONS[currentStatus].includes(nextStatus)) {
        const error = new Error("This status change is not allowed.");
        error.name = "InvalidTransitionError";
        throw error;
      }

      let assignedRoomType = current.assigned_room_type as AssignedRoomType | null;
      let assignedRoomCount = Number(current.assigned_room_count || 1);

      if (nextStatus === "confirmed") {
        const chosenType = suppliedRoomType && suppliedRoomType !== "any"
          ? suppliedRoomType
          : current.requested_room_type === "any"
            ? null
            : current.requested_room_type;
        if (!chosenType) {
          const error = new Error("Choose the room category to assign before confirming this reservation.");
          error.name = "RoomAssignmentRequiredError";
          throw error;
        }

        assignedRoomType = chosenType as AssignedRoomType;
        assignedRoomCount = suppliedRoomCount ?? assignedRoomCount;
        await client.query("SELECT pg_advisory_xact_lock(hashtext($1))", ["kalipano-room-inventory:" + assignedRoomType]);

        const capacity = ROOM_INVENTORY[assignedRoomType];
        const availability = await client.query(
          "SELECT EXISTS (" +
          "SELECT 1 FROM generate_series($1::date, ($2::date - 1), INTERVAL '1 day') AS stay(night) " +
          "WHERE (SELECT COALESCE(SUM(existing.assigned_room_count), 0) FROM reservation_requests existing " +
          "WHERE existing.assigned_room_type = $3 AND existing.status = 'confirmed' " +
          "AND existing.id <> $4 AND existing.check_in <= stay.night::date " +
          "AND existing.check_out > stay.night::date) + $6 > $5" +
          ") AS full",
          [current.check_in, current.check_out, assignedRoomType, id, capacity, assignedRoomCount]
        );

        if (availability.rows[0]?.full) {
          const error = new Error("There are not enough rooms available for those dates and that allocation.");
          error.name = "InventoryUnavailableError";
          throw error;
        }
      }

      const update = await client.query(
        "UPDATE reservation_requests SET status = $2, " +
        "assigned_room_type = CASE WHEN $2 = 'confirmed' THEN $3 ELSE assigned_room_type END, " +
        "assigned_room_count = CASE WHEN $2 = 'confirmed' THEN $4 ELSE assigned_room_count END, " +
        "admin_notes = COALESCE($5, admin_notes), updated_at = NOW() " +
        "WHERE id = $1 RETURNING id, reference_code, guest_name, guest_email, guest_phone, " +
        "check_in, check_out, guest_count, requested_room_type, assigned_room_type, assigned_room_count, special_requests, " +
        "status, admin_notes, notification_status, created_at, updated_at",
        [id, nextStatus, assignedRoomType, assignedRoomCount, adminNotes ?? null]
      );

      const allocationChanged = nextStatus === "confirmed" &&
        (assignedRoomType !== current.assigned_room_type ||
         assignedRoomCount !== Number(current.assigned_room_count || 1));
      if (nextStatus !== currentStatus || allocationChanged) {
        const eventNote = adminNotes ?? (allocationChanged
          ? "Room allocation updated: " + assignedRoomCount + " " +
            (assignedRoomCount === 1 ? "room" : "rooms") + " — " + assignedRoomType
          : null);
        await client.query(
          "INSERT INTO reservation_events (reservation_id, previous_status, new_status, actor, note) VALUES ($1,$2,$3,'admin',$4)",
          [id, currentStatus, nextStatus, eventNote]
        );
      }

      return { reservation: update.rows[0], previousStatus: currentStatus };
    });

    const updated = transactionResult.reservation;
    if (transactionResult.previousStatus !== nextStatus &&
        (nextStatus === "confirmed" || nextStatus === "declined" || nextStatus === "cancelled")) {
      const notificationStatus = await sendReservationStatusNotification({
        referenceCode: updated.reference_code,
        guestName: updated.guest_name,
        guestEmail: updated.guest_email,
        checkIn: String(updated.check_in).slice(0, 10),
        checkOut: String(updated.check_out).slice(0, 10),
        status: nextStatus,
        assignedRoomType: updated.assigned_room_type,
        assignedRoomCount: Number(updated.assigned_room_count || 1)
      });
      try {
        await getDbPool().query(
          "UPDATE reservation_requests SET notification_status = $2, notification_sent_at = CASE WHEN $2 = 'sent' THEN NOW() ELSE NULL END WHERE id = $1",
          [updated.id, notificationStatus]
        );
        updated.notification_status = notificationStatus;
      } catch (notificationError) {
        console.error("Reservation status notification could not be recorded:", notificationError instanceof Error ? notificationError.message : notificationError);
      }
    }

    return NextResponse.json({ reservation: updated }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const name = error instanceof Error ? error.name : "";
    const message = error instanceof Error ? error.message : "Reservation could not be updated.";
    if (name === "NotFoundError") return jsonError(message, 404);
    if (name === "InvalidTransitionError" || name === "RoomAssignmentRequiredError" || name === "InventoryUnavailableError") {
      return jsonError(message, 409);
    }
    console.error("Admin reservation update failed:", message);
    return jsonError("Reservation could not be updated. Check the database connection.", 503);
  }
}

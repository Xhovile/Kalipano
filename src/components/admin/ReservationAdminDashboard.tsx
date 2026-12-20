"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Brand from "@/components/layout/Brand";
import { ROOM_TYPE_LABELS, RESERVATION_STATUSES, type AssignedRoomType, type RequestedRoomType, type ReservationStatus } from "@/modules/reservations/reservation.types";

type ReservationRecord = {
  id: string;
  reference_code: string;
  guest_name: string;
  guest_email: string;
  guest_phone: string | null;
  check_in: string;
  check_out: string;
  guest_count: number;
  requested_room_type: RequestedRoomType;
  assigned_room_type: AssignedRoomType | null;
  assigned_room_count: number;
  special_requests: string | null;
  status: ReservationStatus;
  admin_notes: string | null;
  notification_status: string;
  created_at: string;
  updated_at: string;
};

type Data = {
  reservations: ReservationRecord[];
  counts: Partial<Record<ReservationStatus, number>>;
};

const FILTERS = ["all", ...RESERVATION_STATUSES];

function prettyDate(value: string) {
  return new Intl.DateTimeFormat("en-MW", { day: "2-digit", month: "short", year: "numeric" })
    .format(new Date(value + "T00:00:00"));
}

export default function ReservationAdminDashboard() {
  const [checking, setChecking] = useState(true);
  const [signedIn, setSignedIn] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [filter, setFilter] = useState("pending");
  const [data, setData] = useState<Data>({ reservations: [], counts: {} });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/admin/session", { cache: "no-store" })
      .then((response) => setSignedIn(response.ok))
      .catch(() => setSignedIn(false))
      .finally(() => setChecking(false));
  }, []);

  const reload = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/reservations?status=" + filter, { cache: "no-store" });
      const result = await response.json();
      if (response.status === 401) {
        setSignedIn(false);
        return;
      }
      if (!response.ok) throw new Error(result.error || "Could not load reservations.");
      setData(result);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not load reservations.");
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    if (signedIn) void reload();
  }, [signedIn, reload]);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoginError("");
    try {
      const response = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Sign-in failed.");
      setSignedIn(true);
      setPassword("");
    } catch (reason) {
      setLoginError(reason instanceof Error ? reason.message : "Sign-in failed.");
    }
  }

  async function logout() {
    await fetch("/api/admin/session", { method: "DELETE" }).catch(() => undefined);
    setSignedIn(false);
    setData({ reservations: [], counts: {} });
  }

  if (checking) return <div className="reservation-admin-loading">Checking administrator session…</div>;

  if (!signedIn) {
    return (
      <div className="reservation-admin-login">
        <form className="reservation-admin-login-card" onSubmit={login}>
          <Brand />
          <h1>Reservations management</h1>
          <p>Sign in to manage guest enquiries and confirmed reservations.</p>
          <label htmlFor="admin-password">Administrator password</label>
          <input id="admin-password" type="password" autoComplete="current-password" value={password}
            onChange={(event) => setPassword(event.target.value)} required />
          <button className="button button-green" type="submit">Sign in</button>
          {loginError ? <p className="form-status" role="alert">{loginError}</p> : null}
        </form>
      </div>
    );
  }

  return (
    <div className="reservation-admin">
      <header className="reservation-admin-header">
        <div className="reservation-admin-brand"><Brand /><h1>Reservations</h1></div>
        <button type="button" className="admin-logout" onClick={logout}>Sign out</button>
      </header>
      <div className="reservation-admin-stats">
        {RESERVATION_STATUSES.map((status) => (
          <button key={status} type="button" className={filter === status ? "reservation-stat is-active" : "reservation-stat"}
            onClick={() => setFilter(status)}>
            <strong>{data.counts[status] || 0}</strong><span>{status}</span>
          </button>
        ))}
      </div>
      <div className="reservation-admin-toolbar">
        <div><h2>Guest enquiries</h2><p>Review guest requests and manage room allocations.</p></div>
        <div className="reservation-admin-actions">
          <select aria-label="Filter reservations" value={filter} onChange={(event) => setFilter(event.target.value)}>
            {FILTERS.map((status) => <option key={status} value={status}>{status === "all" ? "All requests" : status}</option>)}
          </select>
          <button type="button" className="admin-refresh" onClick={() => void reload()}>Refresh</button>
        </div>
      </div>
      {error ? <p className="form-status" role="alert">{error}</p> : null}
      {loading ? <p className="reservation-admin-loading">Loading reservations…</p> : null}
      {!loading && data.reservations.length === 0 ? <div className="reservation-admin-empty">No reservations in this view.</div> : null}
      <div className="reservation-admin-list">
        {data.reservations.map((reservation) => (
          <ReservationCard key={reservation.id + "-" + reservation.updated_at} reservation={reservation} onSaved={reload} />
        ))}
      </div>
    </div>
  );
}

function ReservationCard({ reservation, onSaved }: { reservation: ReservationRecord; onSaved: () => Promise<void> }) {
  const [expanded, setExpanded] = useState(reservation.status === "pending");
  const [status, setStatus] = useState<ReservationStatus>(reservation.status);
  const [roomType, setRoomType] = useState<AssignedRoomType | "">(
    reservation.assigned_room_type || (reservation.requested_room_type === "any" ? "" : reservation.requested_room_type)
  );
  const [roomCount, setRoomCount] = useState(String(reservation.assigned_room_count || 1));
  const [notes, setNotes] = useState(reservation.admin_notes || "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function save() {
    setSaving(true);
    setError("");
    try {
      const response = await fetch("/api/admin/reservations", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: reservation.id,
          status,
          assignedRoomType: status === "confirmed" ? roomType : undefined,
          assignedRoomCount: status === "confirmed" ? Number(roomCount) : undefined,
          adminNotes: notes
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not update reservation.");
      await onSaved();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not update reservation.");
    } finally {
      setSaving(false);
    }
  }

  const closed = reservation.status === "declined" || reservation.status === "cancelled";

  return (
    <article className="reservation-admin-card">
      <button type="button" className="reservation-admin-card-heading" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
        <div>
          <span className={"reservation-status reservation-status--" + reservation.status}>{reservation.status}</span>
          <strong>{reservation.reference_code}</strong>
          <span>{reservation.guest_name}</span>
        </div>
        <div className="reservation-admin-card-date"><strong>{prettyDate(reservation.check_in)} – {prettyDate(reservation.check_out)}</strong><small>{reservation.guest_count} guest(s)</small></div>
        <span className="reservation-admin-chevron">{expanded ? "−" : "+"}</span>
      </button>
      {expanded ? (
        <div className="reservation-admin-card-body">
          <div className="reservation-admin-details">
            <div><span>Email</span><a href={"mailto:" + reservation.guest_email}>{reservation.guest_email}</a></div>
            <div><span>Phone</span>{reservation.guest_phone || "Not provided"}</div>
            <div><span>Requested room</span>{ROOM_TYPE_LABELS[reservation.requested_room_type]}</div>
            <div><span>Assigned rooms</span>{reservation.assigned_room_type ? ROOM_TYPE_LABELS[reservation.assigned_room_type] + " × " + (reservation.assigned_room_count || 1) : "Not assigned"}</div>
            <div><span>Email status</span>{reservation.notification_status.replace("_", " ")}</div>
            <div><span>Received</span>{new Date(reservation.created_at).toLocaleString("en-MW")}</div>
          </div>
          {reservation.special_requests ? <div className="reservation-admin-message"><span>Guest message</span><p>{reservation.special_requests}</p></div> : null}
          {closed ? <p className="reservation-admin-closed">This reservation is {reservation.status}.</p> : (
            <div className="reservation-admin-edit">
              <label>Status
                <select value={status} onChange={(event) => setStatus(event.target.value as ReservationStatus)}>
                  <option value={reservation.status}>{reservation.status}</option>
                  {reservation.status === "pending" ? <><option value="contacted">Contacted</option><option value="confirmed">Confirmed</option><option value="declined">Declined</option><option value="cancelled">Cancelled</option></> : null}
                  {reservation.status === "contacted" ? <><option value="confirmed">Confirmed</option><option value="declined">Declined</option><option value="cancelled">Cancelled</option></> : null}
                  {reservation.status === "confirmed" ? <option value="cancelled">Cancelled</option> : null}
                </select>
              </label>
              {status === "confirmed" ? (
                <label>Assign room category
                  <select value={roomType} onChange={(event) => setRoomType(event.target.value as AssignedRoomType | "")} required>
                    <option value="">Choose room category</option>
                    <option value="deluxe_room">Deluxe Room</option>
                    <option value="suite">Suite</option>
                    <option value="special_assistance_room">Special Assistance Room</option>
                  </select>
                </label>
              ) : null}
              {status === "confirmed" ? (
                <label>Number of rooms
                  <input type="number" min="1" max="10" step="1" value={roomCount}
                    onChange={(event) => setRoomCount(event.target.value)} required />
                </label>
              ) : null}
              <label className="reservation-admin-notes">Internal notes
                <textarea rows={2} maxLength={3000} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Notes for the hotel team..." />
              </label>
              {error ? <p className="form-status" role="alert">{error}</p> : null}
              <button type="button" className="button button-green" disabled={saving || (status === "confirmed" && (!roomType || roomCount.trim() === "" || !Number.isInteger(Number(roomCount)) || Number(roomCount) < 1 || Number(roomCount) > 10))} onClick={save}>
                {saving ? "Saving…" : "Save reservation update"}
              </button>
            </div>
          )}
        </div>
      ) : null}
    </article>
  );
}

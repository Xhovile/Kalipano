import type { Metadata } from "next";
import ReservationAdminDashboard from "@/components/admin/ReservationAdminDashboard";

export const metadata: Metadata = {
  title: "Reservations Management",
  robots: { index: false, follow: false }
};

export default function AdminReservationsPage() {
  return <main className="reservation-admin-page"><ReservationAdminDashboard /></main>;
}

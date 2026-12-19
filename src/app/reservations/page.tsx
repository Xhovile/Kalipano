import type { Metadata } from "next";
import ReservationsPage from "@/pages/ReservationsPage";
export const metadata: Metadata = { title: "Reservations" };
export default function Page() { return <ReservationsPage />; }

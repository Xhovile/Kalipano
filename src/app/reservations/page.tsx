import type { Metadata } from "next";
import ReservationsPage from "@/views/ReservationsPage";
export const metadata: Metadata = { title: "Reservations" };
export default function Page() { return <ReservationsPage />; }

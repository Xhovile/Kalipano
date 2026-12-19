import type { Metadata } from "next";
import RoomsPage from "@/views/RoomsPage";
export const metadata: Metadata = { title: "Accommodation" };
export default function Page() { return <RoomsPage />; }

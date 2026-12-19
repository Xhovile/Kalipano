import type { Metadata } from "next";
import DiningPage from "@/views/DiningPage";
export const metadata: Metadata = { title: "Dining" };
export default function Page() { return <DiningPage />; }

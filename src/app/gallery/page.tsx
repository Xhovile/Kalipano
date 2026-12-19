import type { Metadata } from "next";
import GalleryPage from "@/pages/GalleryPage";
export const metadata: Metadata = { title: "Gallery" };
export default function Page() { return <GalleryPage />; }

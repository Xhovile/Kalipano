import type { Metadata } from "next";
import GalleryPage from "@/views/GalleryPage";
export const metadata: Metadata = { title: "Gallery" };
export default function Page() { return <GalleryPage />; }

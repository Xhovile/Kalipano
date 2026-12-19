import type { Metadata } from "next";
import RoomDetailsPage from "@/pages/RoomDetailsPage";
import { rooms } from "@/data/rooms";

export function generateStaticParams() { return rooms.map((room) => ({ slug: room.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: rooms.find((room) => room.slug === slug)?.name ?? "Accommodation" };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <RoomDetailsPage slug={slug} />;
}

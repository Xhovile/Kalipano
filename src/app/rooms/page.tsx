import type { Metadata } from "next";
import InteriorPage from "@/components/shared/InteriorPage";
import RoomCard from "@/components/rooms/RoomCard";
import { rooms } from "@/data/rooms";
export const metadata:Metadata={title:"Accommodation"};
export default function RoomsPage() {
  return <InteriorPage eyebrow="REST & RECHARGE" title="Find your room at Kalipano." intro="Discover accommodation for a restful countryside stay in Dowa. Contact our reservations team for rates and availability."><div className="room-grid">{rooms.map((room)=><RoomCard key={room.slug} room={room} />)}</div></InteriorPage>;
}

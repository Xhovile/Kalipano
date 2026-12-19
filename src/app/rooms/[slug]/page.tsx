import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InteriorPage from "@/components/shared/InteriorPage";
import { rooms } from "@/data/rooms";

export function generateStaticParams(){return rooms.map((room)=>({slug:room.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const room=rooms.find((item)=>item.slug===slug);return {title:room?.name??"Accommodation"};}
export default async function RoomDetailsPage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;const room=rooms.find((item)=>item.slug===slug);if(!room)notFound();
  return <InteriorPage eyebrow="ACCOMMODATION" title={room.name} intro={room.shortDescription}><div className="room-detail-grid"><div className="room-detail-image"><img src={room.image} alt={room.name+" at Kalipano Hotel"} /></div><div className="room-detail-copy"><span className="eyebrow">{room.eyebrow}</span><h2>{room.name}</h2><p>{room.description}</p><div className="room-rate"><span>Room rates</span><strong>{room.rateLabel}</strong></div><p>For current rates, availability and room details, contact Sunbird Central Reservations.</p><a className="button button-green" href="/reservations">Enquire about this room</a></div></div></InteriorPage>;
}

import { notFound } from "next/navigation";
import InteriorPage from "@/components/shared/InteriorPage";
import RoomGallery from "@/components/rooms/RoomGallery";
import { rooms } from "@/data/rooms";

export default function RoomDetailsPage({ slug }: { slug: string }) {
  const room = rooms.find((item) => item.slug === slug);
  if (!room) notFound();

  return (
    <InteriorPage eyebrow="ACCOMMODATION" title={room.name} intro={room.shortDescription}>
      <div className="room-detail-grid">
        <div className="room-detail-media"><RoomGallery /></div>
        <div className="room-detail-copy">
          <span className="eyebrow">{room.eyebrow}</span>
          <h2>{room.name}</h2>
          <p>{room.description}</p>
          <div className="room-detail-facts">
            <div><strong>{room.inventory}</strong><span>Rooms in this category</span></div>
            <div><strong>54</strong><span>Total rooms at Kalipano</span></div>
          </div>
          <div className="room-rate"><span>Room rates</span><strong>{room.rateLabel}</strong></div>
          <a className="button button-green" href={"/reservations?room=" + encodeURIComponent(room.name)}>Enquire about this room</a>
        </div>
      </div>
      <div className="room-detail-gallery-note">
        <h2>Make your stay memorable.</h2>
        <p>For room availability, bedding configurations and facilities, contact the reservations team before confirming your booking.</p>
        <a className="text-link" href="/contact">Contact reservations <span>↗</span></a>
      </div>
    </InteriorPage>
  );
}

import InteriorPage from "@/components/shared/InteriorPage";
import RoomCard from "@/components/rooms/RoomCard";
import RoomGallery from "@/components/rooms/RoomGallery";
import { rooms } from "@/data/rooms";
import { hotel } from "@/data/hotel";

export default function RoomsPage() {
  return (
    <InteriorPage
      eyebrow="REST & RECHARGE"
      title="Find your room at Kalipano."
      intro="Choose from a collection of 54 rooms designed for restful stays in the Dowa countryside."
    >
      <div className="room-inventory-intro">
        <span>{hotel.guestRooms} rooms across three accommodation categories</span>
        <a href="/reservations">Make a reservation <span>↗</span></a>
      </div>
      <div className="room-grid room-grid--three">
        {rooms.map((room) => <RoomCard key={room.slug} room={room} />)}
      </div>
      <section className="room-gallery-section">
        <div className="room-gallery-heading">
          <span className="eyebrow">A CLOSER LOOK</span>
          <h2>Comfort in every detail.</h2>
          <p>Explore the guest rooms at Kalipano.</p>
        </div>
        <RoomGallery />
      </section>
    </InteriorPage>
  );
}

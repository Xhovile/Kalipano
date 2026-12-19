import SectionHeading from "@/components/shared/SectionHeading";
import RoomCard from "@/components/rooms/RoomCard";
import { rooms } from "@/data/rooms";

export default function AccommodationSection() {
  return (
    <section className="stay-section" id="stay">
      <div className="page-width">
        <div className="section-topline">
          <SectionHeading
            eyebrow="REST & RECHARGE"
            title="A stay that feels easy."
            text="Choose from Deluxe Rooms, Suites and dedicated special-needs accommodation."
          />
          <a className="text-link" href="/rooms">Explore all rooms <span>↗</span></a>
        </div>
        <div className="room-grid room-grid--three">
          {rooms.map((room) => <RoomCard key={room.slug} room={room} />)}
        </div>
      </div>
    </section>
  );
}

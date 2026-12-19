import type { Room } from "@/data/rooms";
import Icon from "@/components/shared/Icon";

export default function RoomCard({ room }: { room: Room }) {
  return (
    <article className="room-card">
      <div className="room-image-wrap">
        <img src={room.image} alt={"Guest room at Kalipano Hotel"} />
        <span className="room-index">{room.inventory} {room.inventory === 1 ? "ROOM" : "ROOMS"}</span>
      </div>
      <div className="room-card-info">
        <div>
          <span className="eyebrow">{room.eyebrow}</span>
          <h3>{room.name}</h3>
          <p>{room.shortDescription}</p>
          <span className="room-card-rate">{room.rateLabel}</span>
        </div>
        <a className="round-arrow" href={"/rooms/" + room.slug} aria-label={"View " + room.name}>
          <Icon name="arrow" size={19} />
        </a>
      </div>
    </article>
  );
}

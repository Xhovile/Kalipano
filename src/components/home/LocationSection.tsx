import { hotel, hotelImages } from "@/data/hotel";
import Icon from "@/components/shared/Icon";

export default function LocationSection() {
  return (
    <section className="location-section page-width" id="location">
      <div className="location-copy location-copy-card">
        <span className="eyebrow">A CHANGE OF SCENERY</span>
        <h2>Out in Dowa.<br /><em>Not out of reach.</em></h2>
        <p>Kalipano is located in Dowa, Central Malawi, approximately 86 kilometres from Lilongwe.</p>
        <div className="location-address">
          <Icon name="pin" size={20} />
          <span>
            <strong>{hotel.name}</strong>
            <small>{hotel.location}</small>
          </span>
        </div>
        <a className="text-link" href={hotel.mapUrl} target="_blank" rel="noreferrer">
          View location <span>↗</span>
        </a>
      </div>
      <div className="location-image">
        <img src={hotelImages.hero} alt="Kalipano Hotel and surrounding countryside" />
        <div className="location-distance">
          <strong>{hotel.distanceFromLilongwe}</strong>
          <span>FROM LILONGWE</span>
        </div>
      </div>
    </section>
  );
}

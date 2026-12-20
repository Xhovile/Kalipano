import { hotelImages } from "@/data/hotel";
import Icon from "@/components/shared/Icon";

export default function DiningSection() {
  return (
    <section className="dining-section dining-feature page-width" id="dining">
      <div
        className="dining-feature-image"
        role="img"
        aria-label="Dining at Kalipano Hotel"
        style={{ backgroundImage: `url("${hotelImages.dining}")` }}
      >
        <span className="dining-stamp">GOOD FOOD<br />GOOD COMPANY</span>
      </div>
      <div className="dining-copy dining-copy-card">
        <span className="eyebrow">DINE & GATHER</span>
        <h2>Come together<br /><em>around the table.</em></h2>
        <p>Make time for a meal, a conversation and the comfort of good company. Enjoy dining and refreshments during your stay at Kalipano.</p>
        <div className="feature-line">
          <span className="feature-icon"><Icon name="restaurant" size={21} /></span>
          <span>
            <strong>Restaurant & bar</strong>
            <small>Dining at the resort</small>
          </span>
        </div>
        <a className="text-link" href="/dining">Discover dining <span>↗</span></a>
      </div>
    </section>
  );
}

import { hotel, hotelImages } from "@/data/hotel";
import Icon from "@/components/shared/Icon";
import HeroTypewriter from "@/components/shared/HeroTypewriter";

export default function HeroSection() {
  return (
    <section className="hero" id="home" style={{ backgroundImage: "url(" + hotelImages.hero + ")" }}>
      <div className="hero-media-slot">
        <video
          className="hero-video"
          aria-hidden="true"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={hotelImages.hero}
          tabIndex={-1}
        >
          <source src={hotelImages.heroVideo} type="video/mp4" />
        </video>
        <div className="hero-mobile-title">
          <HeroTypewriter />
        </div>
      </div>
      <div className="hero-shade" />
      <div className="hero-content page-width">
        <div className="hero-copy">
          <span className="hero-kicker"><span /> A COUNTRYSIDE RESORT IN DOWA, MALAWI</span>
          <HeroTypewriter />
          <div className="hero-actions">
            <a className="button button-gold" href="/rooms">
              Discover accommodation <Icon name="arrow" size={17} />
            </a>
            <a className="text-link text-link--light" href="/experiences">
              Explore experiences <span>↗</span>
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <div className="hero-fact">
            <strong>{hotel.guestRooms}</strong>
            <span>guest rooms</span>
          </div>
          <div className="hero-fact">
            <strong>{String(hotel.meetingRooms).padStart(2, "0")}</strong>
            <span>meeting rooms</span>
          </div>
          <div className="hero-fact">
            <strong>{hotel.distanceFromLilongwe}</strong>
            <span>from Lilongwe</span>
          </div>
          <div className="hero-fact hero-location">
            <strong>Dowa</strong>
            <span>Central Malawi</span>
          </div>
          <a href="/reservations" className="hero-bottom-link">
            Make a reservation enquiry <Icon name="arrow" size={18} />
          </a>
        </div>
      </div>
      <span className="hero-side-label">KALIPANO HOTEL <i>•</i> BY SUNBIRD</span>
    </section>
  );
}

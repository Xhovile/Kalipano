import { hotel,hotelImages } from "@/data/hotel";
import Icon from "@/components/shared/Icon";
export default function HeroSection() {
  return <section className="hero" id="home" style={{backgroundImage:"url(" + hotelImages.hero + ")"}}><div className="hero-shade" /><div className="hero-content page-width">
    <div className="hero-copy"><span className="hero-kicker"><span /> A COUNTRYSIDE RESORT IN DOWA, MALAWI</span><h1>Find your pace.<br /><em>Find your place.</em></h1><p>A quiet escape shaped by open countryside, warm hospitality and the calm waters of Kalipano Dam.</p><div className="hero-actions"><a className="button button-gold" href="/rooms">Discover accommodation <Icon name="arrow" size={17} /></a><a className="text-link text-link--light" href="/experiences">Explore experiences <span>↗</span></a></div></div>
    <div className="hero-caption"><span className="caption-rule" /><span>DOWA<br />CENTRAL MALAWI</span></div>
    <div className="hero-bottom"><div className="hero-fact"><strong>{hotel.guestRooms}</strong><span>guest rooms</span></div><div className="hero-fact"><strong>{String(hotel.meetingRooms).padStart(2,"0")}</strong><span>meeting rooms</span></div><div className="hero-fact"><strong>{hotel.distanceFromLilongwe}</strong><span>from Lilongwe</span></div><a href="/reservations" className="hero-bottom-link">Make a reservation enquiry <Icon name="arrow" size={18} /></a></div>
  </div><span className="hero-side-label">KALIPANO HOTEL <i>•</i> BY SUNBIRD</span></section>;
}

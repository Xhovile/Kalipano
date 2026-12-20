import ReservationForm from "./ReservationForm";
import Icon from "@/components/shared/Icon";
export default function ReservationSection() {
  return <section className="reservation-section" id="reservation"><div className="reservation-pattern" /><div className="page-width reservation-inner"><div className="reservation-copy"><span className="eyebrow eyebrow--gold">YOUR TIME AT KALIPANO</span><h2>Make a<br /><em>reservation.</em></h2><p>Share your preferred dates and room requirements with our reservations team. We’ll help with availability and the next steps.</p><div className="reservation-promise"><span><Icon name="check" size={17} /></span><p>For immediate assistance, call Sunbird Central Reservations on 4424.</p></div></div><div className="reservation-panel"><ReservationForm /></div></div></section>;
}

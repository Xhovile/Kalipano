import ReservationForm from "./ReservationForm";
import Icon from "@/components/shared/Icon";
export default function ReservationSection() {
  return <section className="reservation-section" id="reservation"><div className="reservation-pattern" /><div className="page-width reservation-inner"><div className="reservation-copy"><span className="eyebrow eyebrow--gold">YOUR TIME AT KALIPANO</span><h2>Let’s plan<br /><em>your stay.</em></h2><p>Share your travel dates and preferences with our reservations team. We’ll help you plan your visit to Kalipano.</p><div className="reservation-promise"><span><Icon name="check" size={17} /></span><p>For immediate assistance, call Sunbird Central Reservations on 4424.</p></div></div><div className="reservation-panel"><ReservationForm /></div></div></section>;
}

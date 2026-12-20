import InteriorPage from "@/components/shared/InteriorPage";
import ReservationForm from "@/components/reservations/ReservationForm";
import { hotel, hotelContact } from "@/data/hotel";

export default function ContactPage() {
  return (
    <InteriorPage eyebrow="GET IN TOUCH" title="We look forward to welcoming you." intro="Contact Sunbird Central Reservations for accommodation, dining, meetings and general enquiries at Kalipano Hotel.">
      <div className="contact-methods">
        <div className="contact-method"><strong>Reservations</strong><a href={hotelContact.phoneLink}>{hotelContact.displayPhone}</a></div>
        <div className="contact-method"><strong>Call centre</strong><a href="tel:4424">4424</a></div>
        <div className="contact-method"><strong>Email</strong><a href={"mailto:" + hotelContact.email}>{hotelContact.email}</a></div>
        <div className="contact-method"><strong>Reservations hours</strong><span>{hotelContact.hours}</span></div>
        <div className="contact-method"><strong>Location</strong><a href={hotel.mapUrl} target="_blank" rel="noreferrer">{hotel.location}</a></div>
      </div>

      <details className="contact-reservation-accordion">
        <summary>
          <span>Make a reservation</span>
          <span className="contact-reservation-accordion-icon" aria-hidden="true">+</span>
        </summary>
        <div className="contact-reservation-panel">
          <ReservationForm />
        </div>
      </details>
    </InteriorPage>
  );
}

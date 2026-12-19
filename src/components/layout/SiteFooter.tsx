import Brand from "./Brand";
import Icon from "@/components/shared/Icon";
import { hotelContact } from "@/data/hotel";

export default function SiteFooter() {
  return <footer className="site-footer">
    <div className="page-width footer-main">
      <div className="footer-brand"><Brand /><p>A countryside resort in Dowa, Malawi.</p></div>
      <div className="footer-column"><span className="footer-label">EXPLORE</span><a href="/rooms">Accommodation</a><a href="/experiences">Experiences</a><a href="/dining">Dining</a><a href="/meetings-events">Meetings & events</a><a href="/gallery">Gallery</a></div>
      <div className="footer-column"><span className="footer-label">CONTACT</span><span>Dowa District, Malawi</span><a href={hotelContact.phoneLink}>{hotelContact.displayPhone}</a><a href={"mailto:" + hotelContact.email}>{hotelContact.email}</a></div>
      <div className="footer-column footer-enquiry"><span className="footer-label">START PLANNING</span><p>Have a stay or event in mind?</p><a className="footer-link" href="/reservations">Make an enquiry <Icon name="arrow" size={16} /></a></div>
    </div>
    <div className="page-width footer-bottom"><span>© {new Date().getFullYear()} Kalipano Hotel by Sunbird.</span><span>Dowa, Malawi</span><a href="#top">Back to top ↑</a></div>
  </footer>;
}

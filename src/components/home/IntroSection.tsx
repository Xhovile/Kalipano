import { hotelImages } from "@/data/hotel";
import RotatingImages from "@/components/shared/RotatingImages";

export default function IntroSection() {
  return (
    <section className="intro-section page-width" id="about">
      <div className="intro-mark">
        <span className="sun-mark" />
        <span className="intro-mark-line" />
        <small>THE ART OF<br />SLOWING DOWN</small>
      </div>
      <div className="intro-copy intro-copy-card">
        <span className="eyebrow">WELCOME TO KALIPANO</span>
        <h2>A little further from the rush.<br /><em>A little closer to what matters.</em></h2>
        <p>Set in the heart of Dowa, Kalipano brings together countryside calm and the simple pleasure of time well spent. Come for a restful stay, a waterside experience or a gathering with room to breathe.</p>
        <a className="text-link" href="/contact">Get to know the resort <span>↗</span></a>
      </div>
      <div className="intro-photo">
        <RotatingImages
          images={hotelImages.introGallery}
          alt="Kalipano Dam and surrounding resort landscape"
          intervalMs={6500}
        />
        <span className="photo-note">A QUIETER SIDE OF MALAWI</span>
      </div>
    </section>
  );
}

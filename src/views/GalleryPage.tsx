import InteriorPage from "@/components/shared/InteriorPage";
import { hotelImages } from "@/data/hotel";

const images = [
  { src: hotelImages.hero, alt: "Kalipano Hotel and its countryside setting", caption: "Kalipano Hotel" },
  ...hotelImages.introGallery.map((src, index) => ({
    src,
    alt: "Resort surroundings at Kalipano",
    caption: `Resort surroundings ${String(index + 1).padStart(2, "0")}`
  })),
  { src: hotelImages.water, alt: "Water and dam landscape at Kalipano", caption: "Kalipano Dam" },
  ...hotelImages.fishing.map((src, index) => ({
    src,
    alt: "Fishing experience beside Kalipano Dam",
    caption: `Fishing at the Dam ${String(index + 1).padStart(2, "0")}`
  })),
  { src: hotelImages.boatRide, alt: "Boat ride on the water at Kalipano", caption: "Boat rides" },
  ...hotelImages.agriExcursions.map((src, index) => ({
    src,
    alt: "Countryside and agricultural excursion near Kalipano",
    caption: `Agri-excursions ${String(index + 1).padStart(2, "0")}`
  })),
  ...hotelImages.roomGallery.map((src, index) => ({
    src,
    alt: "Guest room accommodation at Kalipano Hotel",
    caption: `Guest accommodation ${String(index + 1).padStart(2, "0")}`
  })),
  { src: hotelImages.dining, alt: "Dining at Kalipano Hotel", caption: "Dining & gatherings" }
];

export default function GalleryPage() {
  return (
    <InteriorPage eyebrow="A LOOK AROUND" title="Discover Kalipano." intro="Explore the setting, accommodation and hospitality at Kalipano Hotel.">
      <div className="gallery-grid">
        {images.map((image) => (
          <figure className="gallery-item" key={image.src}>
            <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
            <figcaption>{image.caption}</figcaption>
          </figure>
        ))}
      </div>
    </InteriorPage>
  );
}

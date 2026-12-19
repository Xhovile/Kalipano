"use client";

import { useState } from "react";
import { hotelImages } from "@/data/hotel";

export default function RoomGallery() {
  const [activeImage, setActiveImage] = useState(0);
  const images = hotelImages.roomGallery;

  return (
    <div className="room-gallery">
      <div className="room-gallery-main">
        <img src={images[activeImage]} alt="Kalipano Hotel guest room" />
      </div>
      <div className="room-gallery-thumbs" aria-label="Guest room photographs">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            aria-label={"View guest room photograph " + (index + 1)}
            aria-pressed={activeImage === index}
            onClick={() => setActiveImage(index)}
          >
            <img src={image} alt="" />
          </button>
        ))}
      </div>
    </div>
  );
}

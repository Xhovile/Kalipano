"use client";

import { useEffect, useState } from "react";

type RotatingImagesProps = {
  images: string[];
  alt: string;
  intervalMs?: number;
};

export default function RotatingImages({
  images,
  alt,
  intervalMs = 6000
}: RotatingImagesProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;

    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, intervalMs);

    return () => window.clearInterval(intervalId);
  }, [images, intervalMs]);

  return (
    <div className="experience-image-stack" role="img" aria-label={alt}>
      {images.map((image, index) => (
        <img
          key={image}
          src={image}
          alt=""
          aria-hidden={index !== activeIndex}
          className={index === activeIndex ? "is-visible" : ""}
          loading="lazy"
          decoding="async"
        />
      ))}
    </div>
  );
}

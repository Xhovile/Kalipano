import { hotelImages } from "./hotel";

type Experience = {
  number: string;
  title: string;
  text: string;
  icon: "fish" | "boat" | "leaf";
  image: string;
  images?: string[];
  className: string;
};

export const experiences: Experience[] = [
  {
    number: "01",
    title: "Fishing at the Dam",
    text: "Spend time beside Kalipano Dam and discover the resort’s fishing experience.",
    icon: "fish",
    image: hotelImages.fishing[0],
    images: hotelImages.fishing,
    className: "experience-card--fishing"
  },
  {
    number: "02",
    title: "Boat Rides",
    text: "Take in the calm waters and countryside views from the dam.",
    icon: "boat",
    image: hotelImages.boatRide,
    className: "experience-card--water"
  },
  {
    number: "03",
    title: "Agri-excursions",
    text: "Explore the countryside and agricultural life connected to this destination.",
    icon: "leaf",
    image: hotelImages.agriExcursions[0],
    images: hotelImages.agriExcursions,
    className: "experience-card--agri"
  }
];

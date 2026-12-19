import { hotelImages } from "./hotel";
export const experiences = [
  { number:"01", title:"Fishing at the Dam", text:"Spend time beside Kalipano Dam and discover the resort’s fishing experience.", icon:"fish" as const, image:hotelImages.water, className:"experience-card--fishing" },
  { number:"02", title:"Boat Rides", text:"Take in the calm waters and countryside views from the dam.", icon:"boat" as const, image:hotelImages.water, className:"experience-card--water" },
  { number:"03", title:"Agri-excursions", text:"Explore the countryside and agricultural life connected to this destination.", icon:"leaf" as const, image:hotelImages.hero, className:"experience-card--agri" }
];

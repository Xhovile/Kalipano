import { hotelImages } from "./hotel";

export type Room = {
  slug: string;
  name: string;
  eyebrow: string;
  shortDescription: string;
  description: string;
  inventory: number;
  image: string;
  rateLabel: string;
  features: string[];
};

export const rooms: Room[] = [
  {
    slug: "deluxe-room",
    name: "Deluxe Room",
    eyebrow: "COMFORT & SIMPLICITY",
    shortDescription: "A welcoming base for a relaxed countryside stay.",
    description: "Kalipano’s Deluxe Rooms offer a comfortable place to rest during a visit to Dowa. Speak with the reservations team about room availability, the bedding configuration and the facilities available for your preferred dates.",
    inventory: 47,
    image: hotelImages.roomGallery[0],
    rateLabel: "Contact for rates",
    features: []
  },
  {
    slug: "suite",
    name: "Suite",
    eyebrow: "SPACE TO UNWIND",
    shortDescription: "More room to settle in and enjoy a slower pace.",
    description: "Settle in and enjoy a little more space during your stay at Kalipano. Contact the reservations team for suite availability, room details and current rates.",
    inventory: 6,
    image: hotelImages.roomGallery[3],
    rateLabel: "Contact for rates",
    features: []
  },
  {
    slug: "special-assistance-room",
    name: "Special Assistance Room",
    eyebrow: "THOUGHTFUL ACCOMMODATION",
    shortDescription: "A dedicated room category for guests who may require additional assistance.",
    description: "Kalipano lists one special-needs room within its 54-room accommodation offering. Contact the hotel before booking to discuss the room layout and confirm whether it meets your individual accessibility requirements.",
    inventory: 1,
    image: hotelImages.roomGallery[0],
    rateLabel: "Contact for rates",
    features: []
  }
];

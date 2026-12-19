import { hotelImages } from "./hotel";

export type Room = {
  slug:string; name:string; eyebrow:string; shortDescription:string;
  description:string; image:string; rateLabel:string;
};

export const rooms:Room[] = [
  { slug:"deluxe-room", name:"Deluxe Room", eyebrow:"COMFORT & SIMPLICITY", shortDescription:"A welcoming base for a relaxed countryside stay.", description:"Settle into a comfortable room and enjoy the calm, welcoming atmosphere of Kalipano Hotel. Contact the reservations team for current rates, availability and room facilities.", image:hotelImages.room, rateLabel:"Contact for rates" },
  { slug:"suite", name:"Suite", eyebrow:"SPACE TO UNWIND", shortDescription:"More room to settle in and enjoy a slower pace.", description:"Enjoy additional space during your visit to Kalipano. Contact the reservations team for current rates, availability and suite facilities.", image:hotelImages.room, rateLabel:"Contact for rates" }
];

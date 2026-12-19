import type { Metadata } from "next";
import InteriorPage from "@/components/shared/InteriorPage";
import { hotelImages } from "@/data/hotel";
export const metadata:Metadata={title:"Gallery"};
export default function GalleryPage(){const images=[hotelImages.hero,hotelImages.water,hotelImages.room,hotelImages.dining,hotelImages.hero,hotelImages.water];return <InteriorPage eyebrow="A LOOK AROUND" title="Discover Kalipano." intro="Explore the setting, accommodation and hospitality at Kalipano Hotel."><div className="gallery-grid">{images.map((image,index)=><img key={index} src={image} alt={"Kalipano Hotel gallery photograph "+(index+1)} />)}</div></InteriorPage>;}

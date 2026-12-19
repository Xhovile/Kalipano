import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import HeroSection from "@/components/home/HeroSection";
import IntroSection from "@/components/home/IntroSection";
import AccommodationSection from "@/components/home/AccommodationSection";
import ExperiencesSection from "@/components/home/ExperiencesSection";
import DiningSection from "@/components/home/DiningSection";
import MeetingsSection from "@/components/home/MeetingsSection";
import LocationSection from "@/components/home/LocationSection";
import ReservationSection from "@/components/reservations/ReservationSection";

export default function HomePage() {
  return <><SiteHeader /><main id="top"><HeroSection /><IntroSection /><AccommodationSection /><ExperiencesSection /><DiningSection /><MeetingsSection /><LocationSection /><ReservationSection /></main><SiteFooter /></>;
}

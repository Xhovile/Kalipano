import InteriorPage from "@/components/shared/InteriorPage";
import ReservationForm from "@/components/reservations/ReservationForm";

export default function ReservationsPage() {
  return (
    <InteriorPage eyebrow="RESERVATIONS" title="Plan your stay at Kalipano." intro="Send your preferred dates and room requirements to our reservations team.">
      <div className="reservation-page-form"><ReservationForm /></div>
    </InteriorPage>
  );
}

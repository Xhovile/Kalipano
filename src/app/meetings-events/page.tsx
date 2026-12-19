import type { Metadata } from "next";
import InteriorPage from "@/components/shared/InteriorPage";
import Icon from "@/components/shared/Icon";
export const metadata:Metadata={title:"Meetings & Events"};
export default function MeetingsEventsPage(){return <InteriorPage eyebrow="MEETINGS & CELEBRATIONS" title="Bring people together at Kalipano." intro="A countryside setting for corporate gatherings, meetings and special occasions."><div className="interior-panel"><h2>Meetings with room to think.</h2><p>Kalipano has three meeting rooms and two event gardens. Contact the team to discuss your event, preferred dates, set-up and guest requirements.</p><p><Icon name="meeting" size={18} /> Three meeting rooms</p><a className="button button-green" href="/reservations">Enquire about an event</a></div></InteriorPage>;}

import Icon from "@/components/shared/Icon";
export default function MeetingsSection() {
  return <section className="meetings-section" id="meetings"><div className="page-width meetings-inner"><div className="meeting-icon"><Icon name="meeting" size={31} /></div><div className="meeting-copy"><span className="eyebrow">FOR WORK & CELEBRATIONS</span><h2>Room for your next gathering.</h2><p>Kalipano offers three meeting rooms and event gardens for corporate gatherings, celebrations and special occasions. Contact the team to discuss your requirements.</p></div><a className="button button-outline" href="/meetings-events">Explore meetings & events <Icon name="arrow" size={17} /></a></div></section>;
}

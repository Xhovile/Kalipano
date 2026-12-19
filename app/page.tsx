"use client";

import { useState, type FormEvent } from "react";

const HERO_IMAGE =
  "https://www.austinmadinga.com/storage/2024/01/Kalipano-Hotel-1024x575.jpg";
const ROOM_IMAGE =
  "https://aw-d.tripcdn.com/images/0221g12000bb8uxq0833C_R_960_660_R5_D.jpg";
const WATER_IMAGE =
  "https://mbc.mw/storage/2023/08/IMG-20230828-WA0024-960x540.jpeg?v=1693208656";
const DINING_IMAGE =
  "https://i0.wp.com/brownpages.africa/wp-content/uploads/2024/05/Kalipano-Hotel.jpg1_.jpg?resize=1200%2C800&ssl=1";

type IconName =
  | "arrow"
  | "calendar"
  | "pin"
  | "bed"
  | "people"
  | "fish"
  | "boat"
  | "leaf"
  | "restaurant"
  | "meeting"
  | "check"
  | "menu"
  | "close";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const
  };

  switch (name) {
    case "arrow":
      return (
        <svg {...common}>
          <path d="M4.5 12h14M13 5.5l6.5 6.5-6.5 6.5" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...common}>
          <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
          <path d="M7.5 3v4M16.5 3v4M3.5 9.5h17" />
        </svg>
      );
    case "pin":
      return (
        <svg {...common}>
          <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
          <circle cx="12" cy="10" r="2.2" />
        </svg>
      );
    case "bed":
      return (
        <svg {...common}>
          <path d="M3.5 18.5V7.5M20.5 18.5V11a2 2 0 0 0-2-2h-6v6h8M3.5 14h17M6 9h3a3 3 0 0 1 3 3v2H3.5" />
          <path d="M3.5 18.5v2M20.5 18.5v2" />
        </svg>
      );
    case "people":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3.2" />
          <path d="M3 20v-1.2a6 6 0 0 1 12 0V20M16 5.2a3.2 3.2 0 0 1 0 6.2M18 14.2a4.5 4.5 0 0 1 3 4.3V20" />
        </svg>
      );
    case "fish":
      return (
        <svg {...common}>
          <path d="M3 12c3.2-4.5 8.5-6 13-3l5-3v12l-5-3c-4.5 3-9.8 1.5-13-3Z" />
          <path d="M8 10.5h.01M3 12l-2-2M3 12l-2 2" />
        </svg>
      );
    case "boat":
      return (
        <svg {...common}>
          <path d="M3 14.5h18l-2.5 5h-13L3 14.5ZM6 14.5V7h12v7.5M9 7V4h6v3M3 21c1.5-1 2.5-1 4 0s2.5 1 4 0 2.5-1 4 0 2.5 1 4 0 2.5-1 4 0" />
        </svg>
      );
    case "leaf":
      return (
        <svg {...common}>
          <path d="M20.5 3.5C11 3.5 5 6.5 5 13c0 4 3 6.5 6.5 6.5 6.5 0 9-8 9-16Z" />
          <path d="M3 21c3-6 7-9 13-12" />
        </svg>
      );
    case "restaurant":
      return (
        <svg {...common}>
          <path d="M7 3v7M4.5 3v4a2.5 2.5 0 0 0 5 0V3M7 9.5V21M16 3c-2 2.5-2.5 5-2.5 8h5V3M16 11v10" />
        </svg>
      );
    case "meeting":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="12" rx="1.5" />
          <path d="M8 20h8M12 16v4M7 9h10M7 12h6" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <path d="m5 12.5 4.2 4.2L19.5 6.5" />
        </svg>
      );
    case "menu":
      return (
        <svg {...common}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      );
    case "close":
      return (
        <svg {...common}>
          <path d="m6 6 12 12M18 6 6 18" />
        </svg>
      );
  }
}

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Kalipano Hotel home">
      <svg className="brand-mark" viewBox="0 0 72 48" aria-hidden="true">
        <path d="M36 2a13 13 0 0 1 13 13H23A13 13 0 0 1 36 2Z" fill="#d8a83e" />
        <path d="M4 34c13-16 27-17 42-5-11-3-20 0-28 9H4Z" fill="#1f6847" />
        <path d="M27 38c13-15 27-17 41-5-11-3-20 0-28 9H27Z" fill="#174a35" />
      </svg>
      <span className="brand-copy">
        <strong>KALIPANO</strong>
        <small>HOTEL <i>by SUNBIRD</i></small>
      </span>
    </a>
  );
}

const navItems = [
  { label: "The stay", href: "#stay" },
  { label: "Experiences", href: "#experiences" },
  { label: "Dining", href: "#dining" },
  { label: "Meetings", href: "#meetings" },
  { label: "Location", href: "#location" }
];

const experienceCards = [
  {
    number: "01",
    title: "Fishing at the Dam",
    text: "Spend time beside Kalipano Dam and discover the resort’s fishing experience.",
    icon: "fish" as const,
    image: WATER_IMAGE,
    className: "experience-card--fishing"
  },
  {
    number: "02",
    title: "Water Experiences",
    text: "Enjoy the waterside setting and ask the team about available water activities.",
    icon: "boat" as const,
    image: WATER_IMAGE,
    className: "experience-card--water"
  },
  {
    number: "03",
    title: "Agri-excursions",
    text: "Explore the countryside and the agricultural life connected to this destination.",
    icon: "leaf" as const,
    image: HERO_IMAGE,
    className: "experience-card--agri"
  }
];

function SectionHeading({
  eyebrow,
  title,
  text,
  light = false
}: {
  eyebrow: string;
  title: string;
  text?: string;
  light?: boolean;
}) {
  return (
    <div className={"section-heading" + (light ? " section-heading--light" : "")}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  );
}

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [guests, setGuests] = useState("2");
  const [room, setRoom] = useState("Any room");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const now = new Date();
  const today = new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  function resetForm() {
    setSubmitted(false);
    setArrival("");
    setDeparture("");
    setGuests("2");
    setRoom("Any room");
    setFullName("");
    setEmail("");
    setPhone("");
    setMessage("");
  }

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <nav className={"main-nav" + (menuOpen ? " main-nav--open" : "")} aria-label="Main navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <a className="nav-book-mobile" href="#reservation" onClick={() => setMenuOpen(false)}>
              Plan your stay <Icon name="arrow" size={16} />
            </a>
          </nav>
          <a className="header-cta" href="#reservation">
            Plan your stay <Icon name="arrow" size={16} />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <Icon name={menuOpen ? "close" : "menu"} size={23} />
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-shade" />
          <div className="hero-content page-width">
            <div className="hero-copy">
              <span className="hero-kicker"><span /> A COUNTRYSIDE RESORT IN DOWA, MALAWI</span>
              <h1>Find your pace.<br /><em>Find your place.</em></h1>
              <p>
                A quiet escape shaped by open countryside, warm hospitality and the calm waters of Kalipano Dam.
              </p>
              <div className="hero-actions">
                <a className="button button-gold" href="#stay">Discover Kalipano <Icon name="arrow" size={17} /></a>
                <a className="text-link text-link--light" href="#experiences">Explore experiences <span>↗</span></a>
              </div>
            </div>
            <div className="hero-caption">
              <span className="caption-rule" />
              <span>DOWA<br />CENTRAL MALAWI</span>
            </div>
            <div className="hero-bottom">
              <div className="hero-fact"><strong>54</strong><span>guest rooms</span></div>
              <div className="hero-fact"><strong>03</strong><span>meeting rooms</span></div>
              <div className="hero-fact"><strong>86 km</strong><span>from Lilongwe</span></div>
              <a href="#reservation" className="hero-bottom-link">Make a reservation enquiry <Icon name="arrow" size={18} /></a>
            </div>
          </div>
          <span className="hero-side-label">KALIPANO HOTEL <i>•</i> BY SUNBIRD</span>
        </section>

        <section className="intro-section page-width" id="about">
          <div className="intro-mark">
            <span className="sun-mark" />
            <span className="intro-mark-line" />
            <small>THE ART OF<br />SLOWING DOWN</small>
          </div>
          <div className="intro-copy">
            <span className="eyebrow">WELCOME TO KALIPANO</span>
            <h2>A little further from the rush.<br /><em>A little closer to what matters.</em></h2>
            <p>
              Set in the heart of Dowa, Kalipano brings together countryside calm and the simple pleasure of time well spent. Come for a restful stay, a waterside experience or a gathering with room to breathe.
            </p>
            <a className="text-link" href="#location">Get to know the resort <span>↗</span></a>
          </div>
          <div className="intro-photo">
            <img src={WATER_IMAGE} alt="Kalipano Hotel beside the resort dam" />
            <span className="photo-note">A QUIETER SIDE OF MALAWI</span>
          </div>
        </section>

        <section className="stay-section" id="stay">
          <div className="page-width">
            <div className="section-topline">
              <SectionHeading
                eyebrow="REST & RECHARGE"
                title="A stay that feels easy."
                text="Choose the room that suits your visit. The hotel team can confirm room details and availability for your dates."
              />
              <a className="text-link" href="#reservation">Enquire about a stay <span>↗</span></a>
            </div>
            <div className="room-grid">
              <article className="room-card">
                <div className="room-image-wrap">
                  <img src={ROOM_IMAGE} alt="Guest room interior at Kalipano Country Hotel" />
                  <span className="room-index">01 / ACCOMMODATION</span>
                </div>
                <div className="room-card-info">
                  <div>
                    <span className="eyebrow">COMFORT & SIMPLICITY</span>
                    <h3>Deluxe Room</h3>
                    <p>A welcoming base for a relaxed countryside stay.</p>
                  </div>
                  <a className="round-arrow" href="#reservation" aria-label="Enquire about a Deluxe Room"><Icon name="arrow" size={19} /></a>
                </div>
              </article>
              <article className="room-card room-card--suite">
                <div className="room-image-wrap">
                  <img src={ROOM_IMAGE} alt="Room at Kalipano Country Hotel" />
                  <span className="room-index">02 / ACCOMMODATION</span>
                </div>
                <div className="room-card-info">
                  <div>
                    <span className="eyebrow">SPACE TO UNWIND</span>
                    <h3>Suite</h3>
                    <p>More room to settle in and enjoy a slower pace.</p>
                  </div>
                  <a className="round-arrow" href="#reservation" aria-label="Enquire about a Suite"><Icon name="arrow" size={19} /></a>
                </div>
              </article>
            </div>
            <p className="content-note">Room names are shown as a draft based on the supplied concept. Confirm categories, images and amenities with the hotel before launch.</p>
          </div>
        </section>

        <section className="experience-section" id="experiences">
          <div className="page-width">
            <div className="experience-heading-row">
              <SectionHeading
                eyebrow="MAKE IT YOURS"
                title="Experiences beyond the room."
                text="From time on the water to discovering the surrounding countryside, make space for something different."
              />
              <div className="section-aside-note">A PLACE TO<br /><em>DISCOVER</em></div>
            </div>
            <div className="experience-grid">
              {experienceCards.map((item) => (
                <article className={"experience-card " + item.className} key={item.number}>
                  <img src={item.image} alt="" />
                  <div className="experience-overlay" />
                  <div className="experience-card-top">
                    <span>{item.number}</span>
                    <span className="experience-icon"><Icon name={item.icon} size={22} /></span>
                  </div>
                  <div className="experience-card-copy">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <a href="#reservation" aria-label={"Enquire about " + item.title}>Ask about this experience <Icon name="arrow" size={16} /></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="dining-section page-width" id="dining">
          <div className="dining-image">
            <img src={DINING_IMAGE} alt="Dining area at Kalipano Hotel" />
            <span className="image-stamp">GOOD FOOD<br />GOOD COMPANY</span>
          </div>
          <div className="dining-copy">
            <span className="eyebrow">DINE & GATHER</span>
            <h2>Come together<br /><em>around the table.</em></h2>
            <p>
              Make time for a meal, a conversation and the comfort of good company. Kalipano’s published resort profile includes an indoor restaurant and a bar.
            </p>
            <div className="feature-line"><span className="feature-icon"><Icon name="restaurant" size={21} /></span><span><strong>Restaurant & bar</strong><small>Dining at the resort</small></span></div>
            <a className="text-link" href="#reservation">Make an enquiry <span>↗</span></a>
          </div>
        </section>

        <section className="meetings-section" id="meetings">
          <div className="page-width meetings-inner">
            <div className="meeting-icon"><Icon name="meeting" size={31} /></div>
            <div className="meeting-copy">
              <span className="eyebrow">FOR WORK & CELEBRATIONS</span>
              <h2>Room for your next gathering.</h2>
              <p>With three meeting rooms and two event gardens listed in the resort profile, Kalipano can be considered for corporate gatherings and special occasions. Confirm venue layouts and capacities with the hotel.</p>
            </div>
            <a className="button button-outline" href="#reservation">Enquire about events <Icon name="arrow" size={17} /></a>
          </div>
        </section>

        <section className="location-section page-width" id="location">
          <div className="location-copy">
            <span className="eyebrow">A CHANGE OF SCENERY</span>
            <h2>Out in Dowa.<br /><em>Not out of reach.</em></h2>
            <p>Kalipano is located in Dowa, Central Malawi, approximately 86 kilometres from Lilongwe.</p>
            <div className="location-address"><Icon name="pin" size={20} /><span><strong>Kalipano Hotel by Sunbird</strong><small>Dowa District, Central Region, Malawi</small></span></div>
            <a className="text-link" href="https://www.google.com/maps/search/?api=1&query=Kalipano+Hotel+Dowa+Malawi" target="_blank" rel="noreferrer">View location <span>↗</span></a>
          </div>
          <div className="location-image">
            <img src={HERO_IMAGE} alt="Aerial view of Kalipano Hotel and surrounding countryside" />
            <div className="location-distance"><strong>86 km</strong><span>FROM LILONGWE</span></div>
          </div>
        </section>

        <section className="reservation-section" id="reservation">
          <div className="reservation-pattern" />
          <div className="page-width reservation-inner">
            <div className="reservation-copy">
              <span className="eyebrow eyebrow--gold">YOUR TIME AT KALIPANO</span>
              <h2>Let’s plan<br /><em>your stay.</em></h2>
              <p>Share a few details about your visit. This concept demonstrates the reservation enquiry journey; the form is not yet connected to the hotel.</p>
              <div className="reservation-promise"><span><Icon name="check" size={17} /></span><p>Room availability, rates and booking terms will need to be confirmed directly by the hotel.</p></div>
            </div>
            <div className="reservation-panel">
              {!submitted ? (
                <form className="reservation-form" onSubmit={handleSubmit}>
                  <div className="form-heading">
                    <span className="eyebrow">RESERVATION ENQUIRY</span>
                    <h3>Plan your visit</h3>
                  </div>
                  <div className="form-grid form-grid--two">
                    <label>
                      <span>Check-in date</span>
                      <div className="input-with-icon"><Icon name="calendar" size={17} /><input required type="date" min={today} value={arrival} onChange={(event) => { const nextArrival = event.target.value; setArrival(nextArrival); if (departure && nextArrival >= departure) setDeparture(""); }} /></div>
                    </label>
                    <label>
                      <span>Check-out date</span>
                      <div className="input-with-icon"><Icon name="calendar" size={17} /><input required type="date" min={arrival || today} value={departure} onChange={(event) => setDeparture(event.target.value)} /></div>
                    </label>
                  </div>
                  <div className="form-grid form-grid--two">
                    <label>
                      <span>Guests</span>
                      <div className="input-with-icon"><Icon name="people" size={17} /><select value={guests} onChange={(event) => setGuests(event.target.value)}><option value="1">1 adult</option><option value="2">2 adults</option><option value="3">3 guests</option><option value="4">4 guests</option><option value="5+">5 or more guests</option></select></div>
                    </label>
                    <label>
                      <span>Room preference</span>
                      <div className="input-with-icon"><Icon name="bed" size={17} /><select value={room} onChange={(event) => setRoom(event.target.value)}><option>Any room</option><option>Deluxe Room</option><option>Suite</option></select></div>
                    </label>
                  </div>
                  <div className="form-divider" />
                  <label>
                    <span>Full name</span>
                    <input required type="text" autoComplete="name" placeholder="Your name" value={fullName} onChange={(event) => setFullName(event.target.value)} />
                  </label>
                  <div className="form-grid form-grid--two">
                    <label>
                      <span>Email address</span>
                      <input required type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} />
                    </label>
                    <label>
                      <span>Phone number</span>
                      <input type="tel" autoComplete="tel" placeholder="+265 ..." value={phone} onChange={(event) => setPhone(event.target.value)} />
                    </label>
                  </div>
                  <label>
                    <span>Additional details <small>(optional)</small></span>
                    <textarea rows={3} placeholder="Tell us a little about your visit..." value={message} onChange={(event) => setMessage(event.target.value)} />
                  </label>
                  <button className="button button-green form-submit" type="submit">Preview reservation request <Icon name="arrow" size={17} /></button>
                  <p className="form-disclaimer">Prototype only. Nothing is sent to or stored by Kalipano Hotel.</p>
                </form>
              ) : (
                <div className="request-success" role="status">
                  <span className="success-icon"><Icon name="check" size={34} /></span>
                  <span className="eyebrow">DEMO CONFIRMATION</span>
                  <h3>Request preview ready.</h3>
                  <p>This is how the confirmation could appear after a real reservation system receives an enquiry. No request has been sent.</p>
                  <div className="request-summary">
                    <div><span>Guest</span><strong>{fullName}</strong></div>
                    <div><span>Dates</span><strong>{arrival} — {departure}</strong></div>
                    <div><span>Stay</span><strong>{room} · {guests} guest(s)</strong></div>
                  </div>
                  <button type="button" className="button button-green" onClick={resetForm}>Start another request <Icon name="arrow" size={17} /></button>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-main">
          <div className="footer-brand">
            <Brand />
            <p>A countryside resort in Dowa, Malawi.</p>
          </div>
          <div className="footer-column">
            <span className="footer-label">EXPLORE</span>
            <a href="#stay">The stay</a>
            <a href="#experiences">Experiences</a>
            <a href="#dining">Dining</a>
            <a href="#meetings">Meetings & events</a>
          </div>
          <div className="footer-column">
            <span className="footer-label">FIND US</span>
            <span>Dowa District</span>
            <span>Central Region, Malawi</span>
            <a href="#location">Location & directions</a>
          </div>
          <div className="footer-column footer-enquiry">
            <span className="footer-label">START PLANNING</span>
            <p>Have a stay or event in mind?</p>
            <a className="footer-link" href="#reservation">Make an enquiry <Icon name="arrow" size={16} /></a>
          </div>
        </div>
        <div className="page-width footer-bottom">
          <span>© {new Date().getFullYear()} Kalipano Hotel concept.</span>
          <span>Designed as a website concept for review.</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}

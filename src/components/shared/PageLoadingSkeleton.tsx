
type Variant = "home" | "contact" | "dining" | "experiences" | "gallery" | "meetings" | "reservations" | "rooms" | "room-detail" | "admin";

function Block({ className = "" }: { className?: string }) {
  return <span className={"page-skeleton-block " + className} />;
}
function Header() {
  return <header className="page-skeleton-header" aria-hidden="true">
    <div className="page-skeleton-brand"><Block className="page-skeleton-logo" /><span><Block className="page-skeleton-brand-name" /><Block className="page-skeleton-brand-subtitle" /></span></div>
    <nav className="page-skeleton-nav"><Block /><Block /><Block /><Block /><Block className="page-skeleton-nav-cta" /></nav>
    <Block className="page-skeleton-menu" />
  </header>;
}
function Hero() {
  return <section className="page-skeleton-interior-hero" aria-hidden="true"><div className="page-skeleton-width">
    <Block className="page-skeleton-eyebrow page-skeleton-eyebrow-light" />
    <Block className="page-skeleton-title" />
    <Block className="page-skeleton-intro" /><Block className="page-skeleton-intro page-skeleton-intro-short" />
  </div></section>;
}
function Card({ tall = false }: { tall?: boolean }) {
  return <div className={"page-skeleton-card" + (tall ? " page-skeleton-card-tall" : "")} aria-hidden="true">
    <Block className="page-skeleton-image" /><div className="page-skeleton-card-copy">
      <Block className="page-skeleton-card-title" /><Block className="page-skeleton-card-line" /><Block className="page-skeleton-card-line page-skeleton-card-line-short" />
    </div>
  </div>;
}
function Form() {
  return <div className="page-skeleton-form" aria-hidden="true">
    <Block className="page-skeleton-eyebrow" /><Block className="page-skeleton-form-title" />
    <div className="page-skeleton-form-grid">{Array.from({length:4},(_,i)=><Block key={i} className="page-skeleton-field" />)}</div>
    <Block className="page-skeleton-field page-skeleton-field-wide" /><Block className="page-skeleton-field page-skeleton-field-message" /><Block className="page-skeleton-submit" />
  </div>;
}
function Gallery() {
  return <div className="page-skeleton-gallery" aria-hidden="true">{Array.from({length:15},(_,i)=><Block key={i} className="page-skeleton-gallery-tile" />)}</div>;
}
function RoomMedia() {
  return <div className="page-skeleton-room-gallery" aria-hidden="true"><Block className="page-skeleton-room-gallery-main" /><div><Block className="page-skeleton-room-gallery-thumb" /><Block className="page-skeleton-room-gallery-thumb" /></div></div>;
}
function Content({variant}:{variant:Exclude<Variant,"home"|"admin">}) {
  if (variant==="contact") return <>
    <div className="page-skeleton-contact-list" aria-hidden="true">{Array.from({length:5},(_,i)=><div className="page-skeleton-contact-row" key={i}><Block className="page-skeleton-contact-label" /><Block className="page-skeleton-contact-value" /></div>)}</div>
    <Block className="page-skeleton-accordion" />
  </>;
  if (variant==="dining") return <div className="page-skeleton-feature" aria-hidden="true"><Block className="page-skeleton-feature-image" /><div className="page-skeleton-feature-copy"><Block className="page-skeleton-eyebrow" /><Block className="page-skeleton-feature-title" /><Block className="page-skeleton-feature-line" /><Block className="page-skeleton-feature-line page-skeleton-feature-line-short" /></div></div>;
  if (variant==="experiences") return <div className="page-skeleton-card-grid page-skeleton-card-grid-three"><Card tall /><Card tall /><Card tall /></div>;
  if (variant==="gallery") return <Gallery />;
  if (variant==="meetings") return <div className="page-skeleton-meetings" aria-hidden="true"><Block className="page-skeleton-eyebrow" /><Block className="page-skeleton-feature-title" /><Block className="page-skeleton-feature-line" /><Block className="page-skeleton-feature-line page-skeleton-feature-line-short" /><Block className="page-skeleton-submit" /></div>;
  if (variant==="reservations") return <Form />;
  if (variant==="rooms") return <>
    <div className="page-skeleton-inventory" aria-hidden="true"><Block className="page-skeleton-card-line" /><Block className="page-skeleton-inventory-link" /></div>
    <div className="page-skeleton-card-grid page-skeleton-card-grid-three"><Card /><Card /><Card /></div>
    <div className="page-skeleton-gallery-heading"><Block className="page-skeleton-feature-title" /></div><RoomMedia />
  </>;
  return <>
    <div className="page-skeleton-room-detail" aria-hidden="true"><RoomMedia /><div className="page-skeleton-room-copy"><Block className="page-skeleton-eyebrow" /><Block className="page-skeleton-feature-title" /><Block className="page-skeleton-feature-line" /><Block className="page-skeleton-feature-line" /><Block className="page-skeleton-feature-line page-skeleton-feature-line-short" /><div className="page-skeleton-room-facts"><Block /><Block /></div><Block className="page-skeleton-submit" /></div></div>
    <div className="page-skeleton-gallery-heading"><Block className="page-skeleton-feature-title" /></div>
  </>;
}
function Home() {
  return <main className="page-skeleton-home" aria-hidden="true">
    <section className="page-skeleton-home-hero"><div className="page-skeleton-home-copy"><Block className="page-skeleton-eyebrow page-skeleton-eyebrow-light" /><Block className="page-skeleton-home-title" /><Block className="page-skeleton-home-title page-skeleton-home-title-short" /><div className="page-skeleton-home-actions"><Block className="page-skeleton-home-button" /><Block className="page-skeleton-home-link" /></div></div></section>
    <section className="page-skeleton-home-section page-skeleton-home-intro"><Block className="page-skeleton-home-image" /><div><Block className="page-skeleton-eyebrow" /><Block className="page-skeleton-home-section-title" /><Block className="page-skeleton-home-text" /><Block className="page-skeleton-home-text" /><Block className="page-skeleton-home-text page-skeleton-home-text-short" /></div></section>
    <section className="page-skeleton-home-section"><Block className="page-skeleton-home-section-title" /><div className="page-skeleton-card-grid page-skeleton-card-grid-three"><Card /><Card /><Card /></div></section>
  </main>;
}
function Admin() {
  return <main className="page-skeleton-admin" aria-hidden="true">
    <div className="page-skeleton-admin-top"><div><Block className="page-skeleton-eyebrow" /><Block className="page-skeleton-admin-title" /></div><Block className="page-skeleton-admin-button" /></div>
    <div className="page-skeleton-admin-stats">{Array.from({length:4},(_,i)=><Block key={i} />)}</div>
    <div className="page-skeleton-admin-table"><div className="page-skeleton-admin-table-row page-skeleton-admin-table-head">{Array.from({length:4},(_,i)=><Block key={i} />)}</div>{Array.from({length:6},(_,i)=><div className="page-skeleton-admin-table-row" key={i}>{Array.from({length:4},(_,j)=><Block key={j} />)}</div>)}</div>
  </main>;
}
export default function PageLoadingSkeleton({variant}:{variant:Variant}) {
  return <div className={"page-skeleton page-skeleton--" + variant} role="status" aria-label="Loading page">
    <Header />
    {variant==="home" ? <Home /> : variant==="admin" ? <Admin /> : <><Hero /><main className="page-skeleton-interior-content page-skeleton-width"><Content variant={variant} /></main></>}
    <span className="page-skeleton-visually-hidden">Loading page content…</span>
  </div>;
}

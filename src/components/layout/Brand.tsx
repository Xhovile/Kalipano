export default function Brand() {
  return <a className="brand" href="/" aria-label="Kalipano Hotel home">
    <svg className="brand-mark" viewBox="0 0 72 48" aria-hidden="true">
      <path d="M36 2a13 13 0 0 1 13 13H23A13 13 0 0 1 36 2Z" fill="#d8a83e" />
      <path d="M4 34c13-16 27-17 42-5-11-3-20 0-28 9H4Z" fill="#1f6847" />
      <path d="M27 38c13-15 27-17 41-5-11-3-20 0-28 9H27Z" fill="#174a35" />
    </svg>
    <span className="brand-copy"><strong>KALIPANO</strong><small>HOTEL <i>by SUNBIRD</i></small></span>
  </a>;
}

export default function Brand() {
  return (
    <a className="brand" href="/" aria-label="Kalipano Hotel home">
      <img
        className="brand-mark"
        src="/kalipano-logo.webp"
        alt=""
        width={48}
        height={48}
        decoding="async"
      />
      <span className="brand-copy">
        <strong>KALIPANO</strong>
        <small>HOTEL <i>by SUNBIRD</i></small>
      </span>
    </a>
  );
}

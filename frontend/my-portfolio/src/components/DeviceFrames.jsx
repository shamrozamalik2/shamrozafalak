// A real screenshot with a hairline edge.
export function Screenshot({ src, alt, caption, eager = false, className = "" }) {
  return (
    <figure className={`frame ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={eager ? "high" : undefined}
        width="1600"
        height="1000"
      />
      {caption && <figcaption className="frame-cap">{caption}</figcaption>}
    </figure>
  );
}

// A phone outline around a real mobile screenshot.
export function PhoneFrame({ src, alt, caption, className = "" }) {
  return (
    <figure className={`phone ${className}`}>
      <div className="phone-body">
        <img src={src} alt={alt} loading="lazy" decoding="async" width="600" height="1298" />
      </div>
      {caption && <figcaption className="frame-cap">{caption}</figcaption>}
    </figure>
  );
}

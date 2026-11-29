import { ImageOff } from "lucide-react";

// A minimal browser window around a real screenshot. Without `src` it shows a clearly labelled
// placeholder instead, so a missing screenshot is never faked.
export function BrowserFrame({ src, alt, label, caption, eager = false, className = "" }) {
  return (
    <figure className={`frame ${className}`}>
      <div className="frame-bar" aria-hidden="true">
        <span />
        <span />
        <span />
        {label && <em>{label}</em>}
      </div>
      {src ? (
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={eager ? "high" : undefined}
          width="1600"
          height="900"
        />
      ) : (
        <div className="frame-empty" role="img" aria-label={`${label}: screenshot coming soon`}>
          <ImageOff size={22} aria-hidden="true" />
          <span className="label">Screenshot coming soon</span>
        </div>
      )}
      {caption && <figcaption className="frame-cap">{caption}</figcaption>}
    </figure>
  );
}

// A phone outline around a real mobile screenshot.
export function PhoneFrame({ src, alt, caption, className = "" }) {
  return (
    <figure className={`phone ${className}`}>
      <div className="phone-body">
        <img src={src} alt={alt} loading="lazy" decoding="async" width="591" height="1280" />
      </div>
      {caption && <figcaption className="frame-cap">{caption}</figcaption>}
    </figure>
  );
}

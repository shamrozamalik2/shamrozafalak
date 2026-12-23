// Uiverse-style rotating circular badge (hand-written in the spirit of uiverse.io's rotating-text
// stamps): text set on an SVG circle path, slowly turning around a centre mark. Static with
// reduced motion (the global reduced-motion rule stops the animation).
export default function CircleBadge({ text, children, className = "" }) {
  return (
    <div className={`circle-badge ${className}`} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="circle-badge-ring">
        <defs>
          <path id="circle-badge-path" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text>
          {/* textLength = the circle's circumference (2πr, r = 46), so the text closes the loop exactly. */}
          <textPath href="#circle-badge-path" startOffset="0" textLength="289" lengthAdjust="spacingAndGlyphs">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="circle-badge-mark">{children}</span>
    </div>
  );
}

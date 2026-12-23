// Adapted from Vengeance UI — Interactive Hover Button (https://www.vengenceui.com).
// Converted to JavaScript and re-coloured with the site tokens. Renders a <button> by default, an <a>
// when given `href`, or any tag via `as` (e.g. "span" when it sits inside another link). On hover the
// dot floods the pill and the label slides out for an arrow version.
import { ArrowRight } from "lucide-react";
import { cn } from "../../lib/cn";

export function InteractiveHoverButton({ children, className, href, as, type, ...props }) {
  const Tag = as ?? (href ? "a" : "button");
  const extra = Tag === "button" ? { type: type ?? "button" } : Tag === "a" ? { href } : {};
  return (
    <Tag className={cn("ihb group", className)} {...extra} {...props}>
      <span className="ihb-base">
        <span className="ihb-dot" aria-hidden="true" />
        <span className="ihb-label">{children}</span>
      </span>
      <span className="ihb-hover" aria-hidden="true">
        <span>{children}</span>
        <ArrowRight size={16} />
      </span>
    </Tag>
  );
}

export default InteractiveHoverButton;

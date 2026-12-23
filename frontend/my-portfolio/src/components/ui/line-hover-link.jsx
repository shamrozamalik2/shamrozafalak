// Adapted from Vengeance UI — Line Hover Link (https://www.vengenceui.com).
// Converted to JavaScript; only the "slide" and "double" variants are kept, and their styles live in
// index.css (.link-hover) instead of an inline <style> tag rendered with every link.
import { forwardRef } from "react";
import { cn } from "../../lib/cn";

export const LineHoverLink = forwardRef(function LineHoverLink({ variant = "slide", className, children, ...props }, ref) {
  return (
    <a ref={ref} className={cn("link-hover", `link-hover--${variant}`, className)} {...props}>
      {children}
    </a>
  );
});

export default LineHoverLink;

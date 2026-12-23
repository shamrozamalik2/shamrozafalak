import { useEffect } from "react";
import MotionLayer from "./MotionLayer";
import NavPill from "./NavPill";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";

// Shell shared by every page: smooth scrolling, header (with the current page marked), footer.
export default function Layout({ current, children }) {
  // The page is drawn after the browser has already looked for the #target in the address, so links
  // such as /projects/#ghl-widgets are finished here.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <MotionLayer />
      <NavPill current={current} />
      <main id="main">{children}</main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

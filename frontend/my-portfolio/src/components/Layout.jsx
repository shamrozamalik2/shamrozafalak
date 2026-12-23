import MotionLayer from "./MotionLayer";
import NavPill from "./NavPill";
import Footer from "./Footer";

// Shell shared by every page: smooth scrolling, header (with the current page marked), footer.
export default function Layout({ current, children }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <MotionLayer />
      <NavPill current={current} />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}

import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother;

const Navbar = () => {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: reducedMotion.matches ? 0 : 0.8,
      smoothTouch: 0,
      speed: 1,
      effects: !reducedMotion.matches,
      autoResize: true,
      ignoreMobileResize: true,
    });
    smoother.paused(true);

    const links = document.querySelectorAll<HTMLAnchorElement>(".header a[data-href]");
    const navigate = (event: Event) => {
      const section = (event.currentTarget as HTMLAnchorElement).dataset.href;
      if (!section || !document.querySelector(section)) return;
      event.preventDefault();
      smoother.scrollTo(section, !reducedMotion.matches, "top top");
    };
    links.forEach(link => link.addEventListener("click", navigate));
    const updateMotion = () => smoother.smooth(reducedMotion.matches ? 0 : 0.8);
    reducedMotion.addEventListener("change", updateMotion);
    return () => {
      links.forEach(link => link.removeEventListener("click", navigate));
      reducedMotion.removeEventListener("change", updateMotion);
      smoother.kill();
    };
  }, []);
  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          AS
        </a>
        <a
          href="mailto:shaikhaamir056@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          shaikhaamir056@gmail.com
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;

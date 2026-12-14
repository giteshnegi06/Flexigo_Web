"use client";
// Smooth scrolling for the whole site.
// - Mouse and trackpad: Lenis momentum scrolling at any window width, kept in sync with GSAP ScrollTrigger.
//   Touch screens keep their native momentum scrolling (Lenis on touch feels laggy).
// - In-page links (like "/#homes" in the header): glide to the section on every device. Next's <Link> would
//   otherwise jump there instantly, so those clicks are caught first.
// "Reduce motion" is honoured: Lenis then follows the wheel 1:1, and in-page links jump.
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type LenisWindow = Window & { __lenis?: Lenis };

// Native smooth scroll lands where a plain jump would: the section's scroll-margin plus the page's
// scroll-padding (globals.css).
function landingGap(el: Element) {
  const own = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  const page = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  return own + page;
}

function onInPageLink(e: MouseEvent) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const link = (e.target as Element | null)?.closest?.("a[href]");
  if (!(link instanceof HTMLAnchorElement) || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
  const url = new URL(link.href);
  if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search || !url.hash) return;
  const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
  if (!el) return;

  e.preventDefault(); // Next's <Link> skips its own instant scroll when the click is already handled.
  if (location.hash !== url.hash) history.pushState(history.state, "", url.hash);
  const lenis = (window as LenisWindow).__lenis;
  if (lenis) {
    lenis.scrollTo(el); // Lenis applies the scroll-margin and scroll-padding itself.
  } else {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = el.getBoundingClientRect().top + window.scrollY - landingGap(el);
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  }
}

export function SmoothScroll() {
  useEffect(() => {
    // Capture phase, so this runs before Next's <Link> click handler.
    document.addEventListener("click", onInPageLink, true);

    // "any-pointer: fine" includes touchscreen laptops that also have a trackpad or mouse.
    if (!window.matchMedia("(any-pointer: fine)").matches) {
      return () => document.removeEventListener("click", onInPageLink, true);
    }
    const lenis = new Lenis({
      lerp: 0.085, // a little more glide than the 0.1 default, without feeling slow
      smoothWheel: true,
      stopInertiaOnNavigate: true, // clicking a link mid-glide does not carry the glide onto the next page
    });
    // Shared so in-page menus (like the property section menu) can scroll smoothly through Lenis.
    (window as LenisWindow).__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    // One animation loop: GSAP's ticker drives Lenis, so ScrollTrigger and Lenis never disagree.
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      document.removeEventListener("click", onInPageLink, true);
      gsap.ticker.remove(tick);
      delete (window as LenisWindow).__lenis;
      lenis.destroy();
    };
  }, []);
  return null;
}

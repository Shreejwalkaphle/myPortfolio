// src/hooks/useLenis.js
import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useLenis() {
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;
    window.__lenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tickerFn = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    // ── Scroll lock helpers ───────────────────────────────────────────────
    //
    // Strategy: lock via `html` overflow hidden only.
    // DO NOT use `position: fixed` on body — it breaks:
    //   1. All child `position: fixed` elements (particles, cursor) lose
    //      their viewport anchoring because body becomes a new containing block.
    //   2. Stacking contexts get confused — cursor z-index stops working.
    //
    // Instead: stop Lenis + set overflow:hidden on html + save scrollY.
    // On unlock: restore html overflow + scrollTo saved position + restart Lenis.
    // This keeps body/html in normal flow so fixed children stay correct.

    window.__lockScroll = () => {
      const scrollY = Math.round(window.scrollY);
      window.__lockedScrollY = scrollY;

      // Stop Lenis from processing any further scroll events
      lenis.stop();

      // Lock html overflow — prevents native scroll without touching position
      // html overflow:hidden does NOT create a new stacking context or
      // affect fixed-position children's containing block
      document.documentElement.style.overflow = "hidden";
    };

    window.__unlockScroll = () => {
      const scrollY = window.__lockedScrollY || 0;

      // Restore html overflow
      document.documentElement.style.overflow = "";

      // Jump native scroll back to where we were
      window.scrollTo({ top: scrollY, behavior: "instant" });

      // Sync Lenis internal position to match, then resume
      lenis.scrollTo(scrollY, { immediate: true });
      lenis.start();

      // Tell ScrollTrigger to recalculate all trigger positions
      ScrollTrigger.refresh();
    };

    return () => {
      gsap.ticker.remove(tickerFn);
      window.__lenis = null;
      window.__lockScroll = null;
      window.__unlockScroll = null;
      lenis.destroy();
    };
  }, []);

  return lenisRef;
}

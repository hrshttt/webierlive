"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export default function HomeScrollManager() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pendingTarget =
      sessionStorage.getItem("webier_scroll_target") ||
      (window.location.hash ? window.location.hash.replace("#", "") : null);

    let lenis: Lenis | undefined;
    let updateTicker: ((time: number) => void) | undefined;

    if (!prefersReducedMotion) {
      lenis = new Lenis({
        duration: 1.0,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1.0,
        touchMultiplier: 1.0,
        syncTouch: false,
      });

      lenis.on("scroll", ScrollTrigger.update);
      (window as Window & { lenis?: Lenis }).lenis = lenis;

      updateTicker = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(updateTicker);
      gsap.ticker.lagSmoothing(500, 33);
    }

    let retryTimer: ReturnType<typeof setTimeout> | undefined;
    if (pendingTarget) {
      sessionStorage.removeItem("webier_scroll_target");
      if (window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname);
      }

      let attempts = 0;
      const tryScrollToTarget = () => {
        const el = document.getElementById(pendingTarget);
        if (el) {
          if (lenis) {
            lenis.scrollTo(el, { offset: -60, duration: 1.0 });
          } else {
            const y = el.getBoundingClientRect().top + window.scrollY - 60;
            window.scrollTo({ top: y, behavior: prefersReducedMotion ? "auto" : "smooth" });
          }
          return;
        }
        attempts += 1;
        if (attempts < 20) {
          retryTimer = setTimeout(tryScrollToTarget, 100);
        }
      };

      retryTimer = setTimeout(tryScrollToTarget, 150);
    }

    return () => {
      if (retryTimer) clearTimeout(retryTimer);
      if (lenis) lenis.destroy();
      if (updateTicker) gsap.ticker.remove(updateTicker);
      delete (window as Window & { lenis?: Lenis }).lenis;
    };
  }, []);

  return null;
}

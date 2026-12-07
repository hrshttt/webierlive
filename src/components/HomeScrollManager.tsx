"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export default function HomeScrollManager() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    // 1. Initialize Lenis with optimized timing and natural physics
    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.0,
      syncTouch: false,
    });

    // 2. Sync Lenis with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // Store globally so Navbar and other components can use Lenis scrollTo
    (window as Window & { lenis?: Lenis }).lenis = lenis;

    // Check if there is a pending scroll target (from cross-page navigation or hash)
    const targetSection =
      sessionStorage.getItem("webier_scroll_target") ||
      (window.location.hash ? window.location.hash.replace("#", "") : null);

    let scrollTimeoutId: ReturnType<typeof setTimeout> | undefined;
    if (targetSection) {
      sessionStorage.removeItem("webier_scroll_target");
      if (window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname);
      }
      scrollTimeoutId = setTimeout(() => {
        const el = document.getElementById(targetSection);
        if (el) {
          lenis.scrollTo(el, { offset: -60, duration: 1.2 });
        }
      }, 400);
    }

    // 3. Drive Lenis with GSAP's Ticker via named function for proper cleanup
    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateTicker);

    // Enable smooth lag recovery (prevents abrupt frame skipping)
    gsap.ticker.lagSmoothing(500, 33);

    return () => {
      if (scrollTimeoutId) clearTimeout(scrollTimeoutId);
      lenis.destroy();
      gsap.ticker.remove(updateTicker);
      delete (window as Window & { lenis?: Lenis }).lenis;
    };
  }, []);

  return null;
}


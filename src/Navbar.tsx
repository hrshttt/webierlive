"use client";
import React, { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const navLinks = ["About", "Services", "Process", "Work", "Impact", "Blog"];

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";

  const navRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  const [isVisible, setIsVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const [isClickNavigating, setIsClickNavigating] = useState(false);
  const lastScrollY = useRef(0);
  const logoClickTimestamps = useRef<number[]>([]);

  const handleLogoClick = (e: React.MouseEvent) => {
    const now = Date.now();
    logoClickTimestamps.current = [
      ...logoClickTimestamps.current.filter((t) => now - t < 2000),
      now,
    ];
    if (logoClickTimestamps.current.length >= 3) {
      logoClickTimestamps.current = [];
      e.preventDefault();
      e.stopPropagation();
      window.dispatchEvent(new CustomEvent("webier:holiday-egg"));
      return;
    }
    scrollToSection("hero", e);
  };

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // --- Helper: Scroll to Section without Hash in URL ---
  const scrollToSection = (sectionId: string, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    setIsMobileMenuOpen(false);
    setIsClickNavigating(true);
    setTimeout(() => {
      setIsClickNavigating(false);
    }, 1200);

    setActiveSection(sectionId);

    if (isHome) {
      const element = document.getElementById(sectionId);
      if (element) {
        const lenis = (window as Window & { lenis?: { scrollTo: (target: HTMLElement, opts?: { offset?: number; duration?: number }) => void } }).lenis;
        if (lenis && typeof lenis.scrollTo === "function") {
          lenis.scrollTo(element, { offset: -60, duration: 1.1 });
        } else {
          const y = element.getBoundingClientRect().top + window.scrollY - 60;
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      }
      if (window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname);
      }
    } else {
      sessionStorage.setItem("webier_scroll_target", sectionId);
      router.push("/");
    }
  };

  // --- 1. Scroll Direction Logic (keep navbar visible while mobile menu is open) ---
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const isScrollingDown = currentScrollY > lastScrollY.current;
      const scrollDifference = Math.abs(currentScrollY - lastScrollY.current);

      if (isClickNavigating || isMobileMenuOpen) {
        setIsVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      if (isScrollingDown) {
        if (currentScrollY > 60 && scrollDifference > 12) {
          setIsVisible((prev) => (prev ? false : prev));
        }
      } else {
        if (scrollDifference > 6) {
          setIsVisible((prev) => (!prev ? true : prev));
        }
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isClickNavigating, isMobileMenuOpen]);

  // --- 2. Active Section Observer ---
  useEffect(() => {
    if (!isHome) return;

    const sections = [
      "hero",
      ...navLinks.filter((l) => l.toLowerCase() !== "blog").map((link) => link.toLowerCase()),
      "contact",
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [isHome]);

  // --- 3. Navbar Show/Hide Animation ---
  useEffect(() => {
    if (!navRef.current) return;
    gsap.to(navRef.current, {
      yPercent: isVisible ? 0 : -140,
      opacity: isVisible ? 1 : 0,
      duration: 0.4,
      ease: "power3.out",
    });
  }, [isVisible]);

  // --- 4. Close Mobile Menu on Escape ---
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMobileMenuOpen]);

  // --- 5. Spotlight Logic ---
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!spotlightRef.current || !navRef.current || window.innerWidth < 768)
      return;

    const navRect = navRef.current.getBoundingClientRect();
    const x = e.clientX - navRect.left;

    gsap.to(spotlightRef.current, {
      x: x,
      opacity: 1,
      scale: 1,
      duration: 0.4,
    });
  };

  const handleMouseLeave = () => {
    if (!spotlightRef.current) return;
    gsap.to(spotlightRef.current, { opacity: 0, scale: 0.5, duration: 0.3 });
  };

  return (
    <>
      {/* Backdrop Scrim when Mobile Menu is Open */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/25 backdrop-blur-xs z-[9990] transition-opacity duration-300"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <div className="fixed top-5 md:top-6 left-0 w-full flex flex-col items-center z-[9999] pointer-events-none px-4">
        {/* --- Main Navbar Pill --- */}
        <nav
          ref={navRef}
          className="pointer-events-auto relative bg-white/90 backdrop-blur-xl border border-black/10 md:border-white/40 shadow-xl shadow-black/5 rounded-full px-3 py-2 md:px-2 md:py-2 flex items-center justify-between md:justify-center md:gap-2 w-full md:w-auto max-w-[480px] md:max-w-none transition-all duration-300 z-50"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          aria-label="Main Navigation"
        >
          {/* Spotlight Effect */}
          <div
            ref={spotlightRef}
            className="absolute top-1/2 left-0 w-16 h-16 bg-[#3533cd]/20 rounded-full blur-xl -translate-y-1/2 -translate-x-1/2 pointer-events-none opacity-0 hidden md:block"
          />

          {/* Logo with Shaded Plush Santa Hat + 3-Tap Easter Egg */}
          <a
            href="/"
            onClick={handleLogoClick}
            className="pl-3 md:pl-6 pr-4 md:pr-6 relative z-10 group/logo cursor-pointer flex items-center gap-2"
            aria-label="Webier Home"
          >
            <span className="relative inline-flex items-baseline font-display font-black text-2xl tracking-tighter text-[#3533CD]">
              <svg
                aria-hidden="true"
                width="22"
                height="18"
                viewBox="0 0 22 18"
                fill="none"
                className="absolute -top-3 -left-2 -rotate-12 pointer-events-none transition-transform duration-300 group-hover/logo:rotate-0 drop-shadow-sm"
              >
                <defs>
                  <linearGradient id="nav-hat-velvet" x1="3" y1="2" x2="18" y2="14" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#EF4444" />
                    <stop offset="55%" stopColor="#DC2626" />
                    <stop offset="100%" stopColor="#7F1D1D" />
                  </linearGradient>
                </defs>
                <path
                  d="M3 13C4 6 9.5 2 16 3C18.2 3.4 19.6 4.8 19.8 6.8L15 13H3Z"
                  fill="url(#nav-hat-velvet)"
                />
                <path d="M5.5 11C6.5 6.8 9.8 4.4 14 4.5C11.8 5.6 9.2 7.8 8 11.5L5.5 11Z" fill="#FCA5A5" opacity="0.35" />
                <circle cx="19.5" cy="7.2" r="2.2" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.6" />
                <rect x="2" y="11.5" width="14" height="3.8" rx="1.9" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.6" />
              </svg>
              W
              <span className="text-[#FFC947] inline-block transition-transform duration-500 group-hover/logo:rotate-[360deg]">
                .
              </span>
            </span>
          </a>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((item) => {
              const isBlogLink = item.toLowerCase() === "blog";
              const sectionId = item.toLowerCase();
              const isActive = isBlogLink
                ? pathname.startsWith("/blog")
                : isHome && activeSection === sectionId;

              if (isBlogLink) {
                return (
                  <MagneticItem key={item}>
                    <Link
                      href="/blog"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="relative px-5 py-3 rounded-full overflow-hidden group/btn block"
                    >
                      <span className="absolute inset-0 bg-[#3533cd] translate-y-[101%] group-hover/btn:translate-y-0 transition-transform duration-500 rounded-full z-0"></span>
                      <div className="relative z-10 flex flex-col h-[20px] overflow-hidden">
                        <span
                          className={`block text-xs font-bold uppercase tracking-widest group-hover/btn:-translate-y-full transition-transform duration-500 h-[20px] flex items-center justify-center ${
                            isActive ? "text-[#3533cd]" : "text-black"
                          }`}
                        >
                          {item}
                        </span>
                        <span className="block text-sm font-serif italic text-white group-hover/btn:-translate-y-full transition-transform duration-500 absolute top-full left-0 w-full h-[20px] flex items-center justify-center">
                          {item}
                        </span>
                      </div>
                      <span
                        className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#3533cd] rounded-full transition-all duration-300 ${
                          isActive
                            ? "opacity-100 scale-100"
                            : "opacity-0 scale-0 group-hover/btn:opacity-0"
                        }`}
                      ></span>
                    </Link>
                  </MagneticItem>
                );
              }

              return (
                <MagneticItem key={item}>
                  <a
                    href={`/#${sectionId}`}
                    onClick={(e) => scrollToSection(sectionId, e)}
                    className="relative px-5 py-3 rounded-full overflow-hidden group/btn block cursor-pointer"
                  >
                    <span className="absolute inset-0 bg-[#3533cd] translate-y-[101%] group-hover/btn:translate-y-0 transition-transform duration-500 rounded-full z-0"></span>
                    <div className="relative z-10 flex flex-col h-[20px] overflow-hidden">
                      <span
                        className={`block text-xs font-bold uppercase tracking-widest group-hover/btn:-translate-y-full transition-transform duration-500 h-[20px] flex items-center justify-center ${
                          isActive ? "text-[#3533cd]" : "text-black"
                        }`}
                      >
                        {item}
                      </span>
                      <span className="block text-sm font-serif italic text-white group-hover/btn:-translate-y-full transition-transform duration-500 absolute top-full left-0 w-full h-[20px] flex items-center justify-center">
                        {item}
                      </span>
                    </div>
                    <span
                      className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#3533cd] rounded-full transition-all duration-300 ${
                        isActive
                          ? "opacity-100 scale-100"
                          : "opacity-0 scale-0 group-hover/btn:opacity-0"
                      }`}
                    ></span>
                  </a>
                </MagneticItem>
              );
            })}
          </ul>

          {/* Desktop CTA */}
          <div className="pl-4 pr-2 hidden md:block">
            <a
              href="/#contact"
              onClick={(e) => scrollToSection("contact", e)}
              className="block relative overflow-hidden bg-black text-white px-6 py-2.5 rounded-full text-[10px] uppercase font-bold tracking-widest group hover:shadow-lg transition-all cursor-pointer"
            >
              <span className="relative z-10 group-hover:text-[#3533cd] transition-colors">
                Let's Talk
              </span>
              <div className="absolute inset-0 bg-white translate-y-[101%] group-hover:translate-y-0 transition-transform duration-300"></div>
            </a>
          </div>

          {/* Mobile Controls: Quick CTA + Kinetic Pill Hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={(e) => scrollToSection("contact", e)}
              className="px-4 py-2 rounded-full bg-black text-white text-[10px] font-mono font-bold uppercase tracking-widest hover:bg-[#3533CD] transition-colors cursor-pointer"
            >
              Let's Talk
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? "Close Menu" : "Open Menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="relative z-50 w-10 h-10 flex items-center justify-center cursor-pointer"
            >
              <div className="relative w-5 h-3.5 flex flex-col justify-between items-center">
                <span
                  className={`block h-[2px] rounded-full transition-all duration-300 origin-center ${
                    isMobileMenuOpen
                      ? "w-5 bg-[#3533CD] translate-y-[6px] rotate-45"
                      : "w-5 bg-black"
                  }`}
                />
                <span
                  className={`block h-[2px] rounded-full transition-all duration-300 ${
                    isMobileMenuOpen
                      ? "w-0 opacity-0"
                      : "w-3 self-end bg-[#3533CD]"
                  }`}
                />
                <span
                  className={`block h-[2px] rounded-full transition-all duration-300 origin-center ${
                    isMobileMenuOpen
                      ? "w-5 bg-[#3533CD] -translate-y-[6px] -rotate-45"
                      : "w-5 bg-black"
                  }`}
                />
              </div>
            </button>
          </div>
        </nav>

        {/* --- Mobile Editorial Menu Drawer (Matches Webier Aesthetic) --- */}
        <div
          id="mobile-nav-drawer"
          aria-hidden={!isMobileMenuOpen}
          className={`md:hidden relative z-[60] mt-3 w-full max-w-[480px] rounded-[28px] bg-[#fcfcfc]/95 backdrop-blur-2xl border border-black/10 shadow-[0_28px_65px_-15px_rgba(53,51,205,0.22)] overflow-hidden origin-top transition-all duration-300 ${
            isMobileMenuOpen
              ? "pointer-events-auto opacity-100 translate-y-0 scale-100 visible"
              : "pointer-events-none opacity-0 -translate-y-2 scale-95 invisible"
          }`}
        >
          {/* Nav Links */}
          <div className="flex flex-col p-3 pt-4 gap-1">
            {navLinks.map((link, idx) => {
              const isBlogLink = link.toLowerCase() === "blog";
              const sectionId = link.toLowerCase();
              const isActive = isBlogLink
                ? pathname.startsWith("/blog")
                : isHome && activeSection === sectionId;
              const num = String(idx + 1).padStart(2, "0");

              if (isBlogLink) {
                return (
                  <Link
                    key={link}
                    href="/blog"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`group flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-200 ${
                      isActive
                        ? "bg-[#3533CD]/8 text-[#3533CD]"
                        : "hover:bg-black/[0.04] text-black"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-[10px] tracking-widest text-black/35 group-hover:text-[#3533CD]">
                        {num}
                      </span>
                      <span className="font-display text-xl font-black uppercase tracking-tight">
                        {link}
                      </span>
                    </div>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
                        isActive
                          ? "bg-[#3533CD] text-white"
                          : "bg-black/5 text-black/50 group-hover:bg-[#3533CD] group-hover:text-white"
                      }`}
                    >
                      <ArrowUpRight size={15} />
                    </span>
                  </Link>
                );
              }

              return (
                <button
                  key={link}
                  type="button"
                  onClick={(e) => scrollToSection(sectionId, e)}
                  className={`w-full text-left group flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-[#3533CD]/8 text-[#3533CD]"
                      : "hover:bg-black/[0.04] text-black"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-[10px] tracking-widest text-black/35 group-hover:text-[#3533CD]">
                      {num}
                    </span>
                    <span className="font-display text-xl font-black uppercase tracking-tight">
                      {link}
                    </span>
                  </div>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
                      isActive
                        ? "bg-[#3533CD] text-white"
                        : "bg-black/5 text-black/50 group-hover:bg-[#3533CD] group-hover:text-white"
                    }`}
                  >
                    <ArrowUpRight size={15} />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Drawer Footer CTA */}
          <div className="p-4 pt-2 bg-[#f6f6fa]/80 border-t border-black/5">
            <button
              type="button"
              onClick={(e) => scrollToSection("contact", e)}
              className="w-full flex items-center justify-between px-5 py-4 rounded-2xl bg-[#3533CD] hover:bg-black text-white transition-colors duration-300 shadow-lg shadow-[#3533CD]/20 cursor-pointer"
            >
              <div className="text-left">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/70">
                  Free US Site &amp; SEO Audit
                </p>
                <p className="font-display text-base font-black uppercase tracking-wide">
                  Start a Project
                </p>
              </div>
              <span className="w-9 h-9 rounded-full bg-white text-[#3533CD] flex items-center justify-center">
                <ArrowUpRight size={16} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

// --- Micro-Component: Magnetic Effect ---
interface MagneticItemProps {
  children: React.ReactNode;
}

const MagneticItem = ({ children }: MagneticItemProps) => {
  const magnetic = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const el = magnetic.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { height, width, left, top } = el.getBoundingClientRect();
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);
      xTo(x * 0.2);
      yTo(y * 0.2);
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <li ref={magnetic} className="relative block list-none">
      {children}
    </li>
  );
};

export default Navbar;

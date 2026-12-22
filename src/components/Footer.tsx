"use client";
import React, { useRef, useState } from "react";
import { Instagram, Linkedin } from "lucide-react";
import Link from "next/link";
import RealisticPineTree from "./RealisticPineTree";

/* -----------------------------------------------
   TYPE DEFINITIONS
----------------------------------------------- */

interface FooterLink {
  label: string;
  href: string;
}

interface FooterColumnProps {
  title: string;
  links: FooterLink[];
}

interface MagneticSocialIconProps {
  icon: React.ReactNode;
  link: string;
  label: string;
}

interface Position {
  x: number;
  y: number;
}

/* -----------------------------------------------
   MAIN FOOTER
----------------------------------------------- */

const Footer = () => {
  const socialLinks = {
    instagram: "https://www.instagram.com/webier.in/",
    linkedin: "https://www.linkedin.com/company/webierdev/",
  };

  return (
    <footer className="relative bg-[#3533cd] text-white pb-24 overflow-hidden">
      {/* TICKER */}
      <div className="w-full py-6 bg-black/20 border-b border-white/10 backdrop-blur-sm overflow-hidden">
        <div className="flex gap-12 animate-marquee whitespace-nowrap">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center gap-12">
              <span className="font-display text-4xl font-bold uppercase tracking-tight text-white/90">
                {i % 2 === 0 ? "Let's Create Impact" : "Merry Christmas"}
              </span>
              <button
                type="button"
                aria-label="Holiday surprise star"
                onClick={() => window.dispatchEvent(new CustomEvent("webier:holiday-egg"))}
                className="cursor-pointer hover:scale-125 transition-transform"
              >
                <StarIcon golden={i % 2 === 1} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 md:px-12 mt-28">
        {/* GRID */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-20">
          {/* LEFT TEXT */}
          <div className="flex flex-col gap-8 max-w-xl">
            <p className="font-display text-6xl md:text-7xl font-black leading-[0.9]">
              Webier <br />
              Studio.
            </p>

            <p className="font-sans text-white/80 text-xl leading-relaxed max-w-md font-light">
              We exist to eliminate the gap between{" "}
              <span className="font-bold">human intent</span> and{" "}
              <span className="font-bold">digital execution</span>.
            </p>
          </div>

          {/* RIGHT COLUMNS */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-16">
            <FooterColumn
              title="Navigation"
              links={[
                { label: "Work", href: "/#work" },
                { label: "Services", href: "/#services" },
                { label: "Web design", href: "/services/web-design" },
                { label: "Pricing", href: "/pricing" },
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
                { label: "Process", href: "/#process" },
                { label: "Impact", href: "/#impact" },
              ]}
            />
            <FooterColumn
              title="Insights"
              links={[
                { label: "All Articles", href: "/blog" },
                { label: "SEO Strategy", href: "/blog?category=SEO" },
                { label: "Next.js & Dev", href: "/blog?category=Development" },
                { label: "Design Guide", href: "/blog?category=Design" },
              ]}
            />
            <FooterColumn
              title="Socials"
              links={[
                { label: "Instagram", href: socialLinks.instagram },
                { label: "LinkedIn", href: socialLinks.linkedin },
              ]}
            />
          </div>
        </div>

        {/* SOCIAL ICONS + INTERACTIVE CHRISTMAS TREE */}
        <div className="flex items-end justify-between mt-20">
          <div className="flex gap-6">
            <MagneticSocialIcon
              icon={<Instagram size={20} />}
              link={socialLinks.instagram}
              label="Follow Webier Studio on Instagram"
            />
            <MagneticSocialIcon
              icon={<Linkedin size={20} />}
              link={socialLinks.linkedin}
              label="Connect with Webier Studio on LinkedIn"
            />
          </div>

          <RealisticPineTree
            className="hidden sm:block w-24 h-32 md:w-28 md:h-36 relative z-20"
            ariaLabel="Decorated Christmas tree — click for snow swirl and Santa sleigh"
          />
        </div>
      </div>

      {/* WINTER SNOWDRIFT + WATERMARK */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 70"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-10 md:h-14 pointer-events-none opacity-20"
      >
        <path
          d="M0,40 C240,10 480,65 720,35 C960,5 1200,55 1440,25 L1440,70 L0,70 Z"
          fill="#FFFFFF"
        />
      </svg>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full flex justify-center opacity-10 pointer-events-none select-none" aria-hidden="true">
        <div className="font-display font-black text-[22vw] tracking-tighter text-white leading-none translate-y-[20%]">
          WEBIER
        </div>
      </div>
    </footer>
  );
};

/* -----------------------------------------------
   FOOTER COLUMN Component
----------------------------------------------- */

const FooterColumn = ({ title, links }: FooterColumnProps) => (
  <div className="flex flex-col gap-6">
    <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">
      {title}
    </span>

    {links.map((item) => {
      const isExternal = item.href.startsWith("http");

      if (isExternal) {
        return (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl md:text-3xl font-bold text-white/90 hover:text-white transition"
          >
            {item.label}
          </a>
        );
      }

      const isHashLink = item.href.startsWith("/#");

      if (isHashLink) {
        return (
          <a
            key={item.label}
            href={item.href}
            onClick={(e) => {
              const targetId = item.href.replace("/#", "");
              const el = document.getElementById(targetId);
              if (el) {
                e.preventDefault();
                const lenis = (window as any).lenis;
                if (lenis && typeof lenis.scrollTo === "function") {
                  lenis.scrollTo(el, { offset: -60, duration: 1.2 });
                } else {
                  const y = el.getBoundingClientRect().top + window.pageYOffset - 60;
                  window.scrollTo({ top: y, behavior: "smooth" });
                }
                if (window.location.hash) {
                  window.history.replaceState(null, "", window.location.pathname);
                }
              }
            }}
            className="text-2xl md:text-3xl font-bold text-white/90 hover:text-white transition cursor-pointer"
          >
            {item.label}
          </a>
        );
      }

      return (
        <Link
          key={item.label}
          href={item.href}
          className="text-2xl md:text-3xl font-bold text-white/90 hover:text-white transition"
        >
          {item.label}
        </Link>
      );
    })}
  </div>
);

/* -----------------------------------------------
   STAR ICON (STATIC)
----------------------------------------------- */

const StarIcon = ({ golden = false }: { golden?: boolean }) => (
  <svg
    width="24"
    height="24"
    fill="currentColor"
    className={golden ? "text-[#FFC947]" : "text-white/50"}
  >
    <path d="M12 0L14.6 9.4 24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6L12 0z" />
  </svg>
);

/* -----------------------------------------------
   MAGNETIC SOCIAL ICON (Updated Force)
----------------------------------------------- */

const MagneticSocialIcon = ({ icon, link, label }: MagneticSocialIconProps) => {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const [pos, setPos] = useState<Position>({ x: 0, y: 0 });

  // Define Magnetic Strength (Lower is weaker)
  const magneticStrength = 0.2; // Pehle 0.5 tha, ab 0.2 kar diya hai.

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      ref={ref}
      onMouseMove={(e: React.MouseEvent<HTMLAnchorElement>) => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();

        // Calculate distance from center
        const xDistance = e.clientX - (rect.left + rect.width / 2);
        const yDistance = e.clientY - (rect.top + rect.height / 2);

        setPos({
          x: xDistance * magneticStrength,
          y: yDistance * magneticStrength,
        });
      }}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
      // Added 'duration-200' for smoother return
      className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-[#3533cd] transition-all duration-200 ease-out"
    >
      {icon}
    </a>
  );
};

export default Footer;
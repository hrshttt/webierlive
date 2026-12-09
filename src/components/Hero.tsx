"use client";
import React, { useLayoutEffect, useRef, useEffect } from "react";
import gsap from "gsap";
import RealisticPineTree from "./RealisticPineTree";

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameId = useRef<number | null>(null);

  // Canvas & Physics Logic
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    // Physics Configuration
    const GRID_SPACING = 48; // Optimized from 40 to reduce dot count and physics calculations by ~30%
    const MOUSE_RADIUS = 200;
    const MOUSE_FORCE = 1.5;
    const SPRING_STIFFNESS = 0.08;
    const FRICTION = 0.9;

    // Dot Configuration
    const BASE_RADIUS = 1.5;
    const MAX_RADIUS = 4.5;

    const mouse = { x: -1000, y: -1000 };

    class Dot {
      x: number;
      y: number;
      originX: number;
      originY: number;
      vx: number;
      vy: number;

      constructor(x: number, y: number) {
        this.x = this.originX = x;
        this.y = this.originY = y;
        this.vx = 0;
        this.vy = 0;
      }

      update() {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < MOUSE_RADIUS * MOUSE_RADIUS) {
          const dist = Math.sqrt(distSq);
          const angle = Math.atan2(dy, dx);
          const force = (MOUSE_RADIUS - dist) / MOUSE_RADIUS;
          const push = force * MOUSE_FORCE;

          this.vx -= Math.cos(angle) * push;
          this.vy -= Math.sin(angle) * push;
        }

        const dxOrigin = this.originX - this.x;
        const dyOrigin = this.originY - this.y;

        this.vx += dxOrigin * SPRING_STIFFNESS;
        this.vy += dyOrigin * SPRING_STIFFNESS;

        this.vx *= FRICTION;
        this.vy *= FRICTION;

        this.x += this.vx;
        this.y += this.vy;
      }

      draw(context: CanvasRenderingContext2D, index: number) {
        const dX = this.x - this.originX;
        const dY = this.y - this.originY;
        const displacement = Math.sqrt(dX * dX + dY * dY);
        const factor = Math.min(displacement / 30, 1);
        const size = BASE_RADIUS + (MAX_RADIUS - BASE_RADIUS) * factor;

        // Winter luxury palette: Royal Blue, Champagne Gold, and subtle Cranberry sparkle
        let r = 53;
        let g = 51;
        let b = 205;
        if (index % 7 === 0) {
          r = 200;
          g = 30;
          b = 61;
        } else if (index % 3 === 0) {
          r = 245;
          g = 188;
          b = 45;
        }

        const red = Math.round(r * factor);
        const green = Math.round(g * factor);
        const blue = Math.round(b * factor);
        const a = 0.15 + 0.85 * factor;

        context.fillStyle = `rgba(${red}, ${green}, ${blue}, ${a})`;
        context.beginPath();
        context.arc(this.x, this.y, size, 0, Math.PI * 2);
        context.fill();
      }
    }

    let dots: Dot[] = [];
    let isRunning = false;
    let lastMouseMoveTime = 0;

    const init = () => {
      dots = [];
      const cols = Math.floor(width / GRID_SPACING) + 2;
      const rows = Math.floor(height / GRID_SPACING) + 2;
      const offsetX = (width - (cols - 1) * GRID_SPACING) / 2;
      const offsetY = (height - (rows - 1) * GRID_SPACING) / 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * GRID_SPACING + offsetX;
          const y = r * GRID_SPACING + offsetY;
          dots.push(new Dot(x, y));
        }
      }
      drawFrame();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.beginPath();
      ctx.fillStyle = "rgba(0, 0, 0, 0.15)";
      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        ctx.moveTo(dot.x + BASE_RADIUS, dot.y);
        ctx.arc(dot.x, dot.y, BASE_RADIUS, 0, Math.PI * 2);
      }
      ctx.fill();
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Batch-draw static dots in a single canvas pass
      ctx.beginPath();
      ctx.fillStyle = "rgba(0, 0, 0, 0.15)";
      
      const activeDots: Dot[] = [];
      let totalEnergy = 0;
      
      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        dot.update();
        
        const dX = dot.x - dot.originX;
        const dY = dot.y - dot.originY;
        const displacementSq = dX * dX + dY * dY;
        totalEnergy += displacementSq;
        
        if (displacementSq > 0.05) {
          activeDots.push(dot);
        } else {
          ctx.moveTo(dot.x + BASE_RADIUS, dot.y);
          ctx.arc(dot.x, dot.y, BASE_RADIUS, 0, Math.PI * 2);
        }
      }
      ctx.fill();
      
      // Draw active glowing winter dots
      for (let i = 0; i < activeDots.length; i++) {
        activeDots[i].draw(ctx, i);
      }
      
      const now = performance.now();
      const mouseRecentlyActive = now - lastMouseMoveTime < 600;

      // If dots have settled and mouse isn't interacting, pause the loop to save 100% idle CPU/GPU
      if (!mouseRecentlyActive && activeDots.length === 0 && totalEnergy < 0.2) {
        isRunning = false;
        animationFrameId.current = null;
        drawFrame();
        return;
      }
      
      animationFrameId.current = requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (!isRunning) {
        isRunning = true;
        animationFrameId.current = requestAnimationFrame(animate);
      }
    };

    // --- Performance Optimization: Intersection Observer ---
    let isHeroVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isHeroVisible = entry.isIntersecting;
        if (!entry.isIntersecting && animationFrameId.current) {
          cancelAnimationFrame(animationFrameId.current);
          animationFrameId.current = null;
          isRunning = false;
        }
      },
      { threshold: 0 }
    );

    if (canvasRef.current) {
      observer.observe(canvasRef.current);
    }

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      init();
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isHeroVisible) return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      lastMouseMoveTime = performance.now();
      startAnimation();
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
      lastMouseMoveTime = 0;
    };

    handleResize();

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      observer.disconnect();
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []);

  // Text Animations (LCP-safe: keeps primary headline & copy immediately visible for FCP/LCP)
  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(".hero-title-char", {
        scale: 1.06,
        y: 8,
        duration: 0.75,
        ease: "power4.out",
        stagger: 0.04,
        onComplete: () => {
          gsap.set(".hero-title-char", { clearProps: "transform,willChange" });
        },
      })
        .from(
          ".hero-tagline",
          {
            y: 12,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.6"
        )
        .from(
          ".hero-desc-container",
          {
            x: -10,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.6"
        )
        .from(
          ".hero-meta",
          {
            y: -6,
            duration: 0.6,
            stagger: 0.05,
            ease: "power3.out",
          },
          "-=0.6"
        );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative w-full h-screen flex flex-col items-center justify-center bg-[#f6f6fa] overflow-hidden text-primary"
    >
      {/* Canvas Layer */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-0"
      />

      {/* Content Layer */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-6 md:pt-16 lg:pt-20 pointer-events-none select-none">
        {/* Top Meta Details */}
        <div className="absolute top-28 w-full max-w-[90vw] flex justify-between font-display text-[10px] sm:text-xs md:text-sm font-semibold tracking-widest uppercase opacity-50 hero-meta">
          <span>Next.js &amp; SEO Studio</span>
          <span>Serving US Businesses</span>
        </div>

        {/* Massive Headline - SEO Optimized with 3D Plush Santa Hat */}
        <div className="relative flex flex-col items-center mix-blend-multiply md:mt-6">
          {/* Realistic Shaded Plush Santa Hat perched naturally on the W */}
          <svg
            aria-hidden="true"
            viewBox="0 0 96 76"
            fill="none"
            className="absolute -top-8 -left-4 sm:-top-11 sm:-left-6 md:-top-16 md:-left-8 w-14 h-12 sm:w-20 sm:h-16 md:w-28 md:h-22 -rotate-12 pointer-events-none z-20 drop-shadow-[0_6px_10px_rgba(127,29,29,0.22)]"
          >
            <defs>
              <linearGradient id="hero-hat-velvet" x1="16" y1="12" x2="72" y2="54" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#EF4444" />
                <stop offset="48%" stopColor="#DC2626" />
                <stop offset="100%" stopColor="#7F1D1D" />
              </linearGradient>
              <radialGradient id="hero-hat-fur" cx="45%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="75%" stopColor="#F1F5F9" />
                <stop offset="100%" stopColor="#CBD5E1" />
              </radialGradient>
            </defs>
            {/* Hat fold shadow */}
            <path
              d="M14 54C16 26 38 10 66 14C76 15.5 82 22 83 30L64 54H14Z"
              fill="url(#hero-hat-velvet)"
            />
            {/* Soft fabric highlight fold */}
            <path
              d="M24 46C28 28 42 18 59 19C50 23 39 33 34 48L24 46Z"
              fill="#FCA5A5"
              opacity="0.32"
            />
            {/* Crease line */}
            <path
              d="M54 22C63 23 68 29 66 37"
              stroke="#7F1D1D"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.55"
            />
            {/* Fluffy pom-pom */}
            <circle cx="83" cy="31" r="8.5" fill="url(#hero-hat-fur)" stroke="#CBD5E1" strokeWidth="1" />
            {/* Plush shearling trim cuff */}
            <rect
              x="9"
              y="49"
              width="60"
              height="16"
              rx="8"
              fill="url(#hero-hat-fur)"
              stroke="#CBD5E1"
              strokeWidth="1.2"
            />
          </svg>
          <h1
            aria-label="Webier Studio — Premium Web Design, SEO & AI Systems Agency"
            className="font-display font-bold text-[18vw] leading-[0.8] tracking-tighter text-blue-800 transform scale-x-125 origin-center hero-title overflow-visible whitespace-nowrap"
          >
            <span className="sr-only">Webier Studio — Premium Web Design, SEO & AI Systems Agency for US Businesses</span>
            {/* aria-hidden ensures screen readers read the label above, not individual letters */}
            {["W", "E", "B", "I", "E", "R"].map((char, i) => (
              <span
                key={i}
                aria-hidden="true"
                className="hero-title-char inline-block will-change-transform"
              >
                {char}
              </span>
            ))}
          </h1>
        </div>

        {/* Sub-content Container */}
        <div className="mt-12 md:mt-16 flex flex-row items-start text-left gap-4 md:gap-8 max-w-4xl mix-blend-multiply px-4 w-full justify-center">
          <h2 className="hero-tagline font-display font-bold text-[10px] sm:text-xs md:text-xl text-accent2 tracking-[0.15em] md:tracking-[0.25em] uppercase w-[35%] md:w-1/3 text-right pt-1 md:pt-2">
            Beyond Digital
            <br />
            Boundaries
          </h2>

          <div className="block w-[1px] h-16 md:h-20 bg-black/20 hero-desc-container"></div>

          <div className="hero-desc-container w-[65%] md:w-2/3 pl-2 md:pl-4">
            <p className="font-display font-medium text-xs sm:text-sm md:text-2xl text-black leading-relaxed">
              High-performance Next.js websites, technical SEO, and AI systems built for US businesses that want faster rankings and measurable conversions.
            </p>
          </div>
        </div>
      </div>

      {/* Realistic Botanical Winter Pine Trees + Hidden Gift Easter Egg */}
      <div className="hidden sm:flex items-end gap-2 absolute bottom-0 left-3 md:left-8 z-20">
        <RealisticPineTree className="w-28 h-36 md:w-40 md:h-52" />
        {/* Tucked-in Wrapped Christmas Gift Box Easter Egg */}
        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent("webier:open-gift"))}
          aria-label="Open Webier Studio secret Christmas gift"
          className="mb-1 cursor-pointer group focus:outline-none transition-transform duration-300 hover:-translate-y-1"
        >
          <svg
            width="42"
            height="42"
            viewBox="0 0 42 42"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-8 h-8 md:w-10 md:h-10 drop-shadow-md"
          >
            <defs>
              <linearGradient id="gift-box-red" x1="6" y1="14" x2="36" y2="38" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#EF4444" />
                <stop offset="100%" stopColor="#991B1B" />
              </linearGradient>
              <linearGradient id="gift-ribbon-gold" x1="16" y1="8" x2="26" y2="38" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
            </defs>
            <ellipse cx="21" cy="39" rx="16" ry="3" fill="#CBD5E1" opacity="0.6" />
            <rect x="6" y="17" width="30" height="21" rx="2.5" fill="url(#gift-box-red)" />
            <rect x="4" y="12" width="34" height="6.5" rx="2" fill="#DC2626" stroke="#991B1B" strokeWidth="0.6" />
            <rect x="18.5" y="12" width="5" height="26" fill="url(#gift-ribbon-gold)" />
            <rect x="6" y="24" width="30" height="4.5" fill="url(#gift-ribbon-gold)" />
            {/* Bow */}
            <path
              d="M21 12C17 6 11 7 13 11.5C14.5 13 18.5 12.5 21 12ZM21 12C25 6 31 7 29 11.5C27.5 13 23.5 12.5 21 12Z"
              fill="#FBBF24"
              stroke="#B45309"
              strokeWidth="0.8"
            />
          </svg>
        </button>
      </div>

      <RealisticPineTree
        className="hidden sm:block absolute bottom-0 right-3 md:right-8 z-20 w-24 h-32 md:w-36 md:h-46"
        ariaLabel="Snowy Christmas spruce — click for a holiday surprise"
      />
    </section>
  );
};

export default Hero;

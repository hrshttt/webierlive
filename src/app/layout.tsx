import type { Metadata, Viewport } from "next";
import Script from "next/script";
import dynamic from "next/dynamic";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import "./globals.css";

const HolidayAtmosphere = dynamic(
  () => import("../components/HolidayAtmosphere"),
  { ssr: false }
);

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#3533CD",
  colorScheme: "light",
};

// ---------------------------------------------------------------------------
// SEO METADATA — Webier Studio
// ---------------------------------------------------------------------------
export const metadata: Metadata = {
  // ── Core ──────────────────────────────────────────────────────────────────
  metadataBase: new URL("https://www.webierstudio.com"),
  title: {
    default: "Web Design & Development for US Businesses | Webier Studio",
    template: "%s | Webier Studio",
  },
  description:
    "Explore custom websites for US businesses, from Missouri vacation rentals to B2B catalogs. Compare USD pricing, see our projects and request a free site audit.",
  keywords: [
    "web design agency USA",
    "web development company",
    "Next.js development agency",
    "SEO agency for small businesses",
    "AI chatbot integration",
    "hospitality web design",
    "short term rental website design",
    "React web development USA",
    "web design for restaurants",
    "affordable web design agency",
    "custom website development",
    "branding agency USA",
    "mobile app development",
    "UI UX design agency",
    "Webier Studio",
    "website design for small business",
    "best web design agency",
    "hire web developer USA",
    "website redesign services",
    "ecommerce website design",
    "landing page design",
    "startup website design",
    "React developer for hire",
    "website maintenance services",
    "Google Ads management agency",
    "digital marketing agency USA",
    "fast website development",
    "conversion rate optimization",
    "website speed optimization",
    "Airbnb website design",
    "vacation rental website design",
    "restaurant website design",
    "SaaS website design",
    "web agency for startups",
    "professional website design",
  ],
  authors: [{ name: "Webier Studio", url: "https://www.webierstudio.com" }],
  creator: "Webier Studio",
  publisher: "Webier Studio",

  // ── Canonical ─────────────────────────────────────────────────────────────
  alternates: {
    canonical: "https://www.webierstudio.com",
  },

  // ── Robots ────────────────────────────────────────────────────────────────
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // ── Open Graph ────────────────────────────────────────────────────────────
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.webierstudio.com",
    siteName: "Webier Studio",
    title: "Webier Studio — Web Design, SEO & AI Systems for US Businesses",
    description:
      "We build high-performance websites, SEO strategies, and AI-powered systems that help US businesses grow online. Premium design. Real results.",
    images: [
      {
        url: "https://www.webierstudio.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Webier Studio — Web Design & AI Systems for US Businesses",
        type: "image/png",
      },
    ],
  },

  // ── Twitter / X Card ─────────────────────────────────────────────────────
  twitter: {
    card: "summary_large_image",
    site: "@webierstudio",
    creator: "@webierstudio",
    title: "Webier Studio — Web Design, SEO & AI Systems",
    description:
      "High-performance websites, SEO, and AI-powered systems for US businesses. Fast. Conversion-focused. Premium.",
    images: ["https://www.webierstudio.com/og-image.png"],
  },

  // ── Verification (add your codes here when ready) ─────────────────────────
  verification: {
    google: "PYZGdyjSiSCAgF1s9-x66uIuKBYLstj5ctaXg98j2Zs",
    // bing: 'YOUR_BING_VERIFICATION_CODE', // Register at https://www.bing.com/webmasters and add your code
  },

  // ── App / PWA ─────────────────────────────────────────────────────────────
  applicationName: "Webier Studio",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/png" },
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  // ── Category ─────────────────────────────────────────────────────────────
  category: "Web Design & Digital Agency",
};

// ---------------------------------------------------------------------------
// STRUCTURED DATA (JSON-LD Schemas)
// ---------------------------------------------------------------------------

/** Schema 1 — LocalBusiness / ProfessionalService */
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.webierstudio.com/#business",
  name: "Webier Studio",
  url: "https://www.webierstudio.com",
  logo: "https://www.webierstudio.com/webierLogo.webp",
  image: "https://www.webierstudio.com/og-image.png",
  email: "contact@webierstudio.com",
  description:
    "Webier Studio is a premium web design, SEO, and AI systems agency serving US businesses. We build high-performance websites using React and Next.js that drive real business results.",
  foundingDate: "2025",
  areaServed: [
    {
      "@type": "Country",
      name: "United States",
    },
    {
      "@type": "Country",
      name: "United Kingdom",
    },
    {
      "@type": "Country",
      name: "United Arab Emirates",
    },
    {
      "@type": "Country",
      name: "India",
    },
  ],
  priceRange: "$$",
  currenciesAccepted: "USD",
  openingHours: "Mo-Fr 09:00-18:00",
  sameAs: [
    "https://www.instagram.com/webier.in/",
    "https://www.linkedin.com/company/webierdev/",
  ],
  knowsAbout: [
    "Next.js Development",
    "React Web Applications",
    "Technical SEO Optimization",
    "Answer Engine Optimization (AEO)",
    "Generative Engine Optimization (GEO)",
    "Programmatic SEO",
    "Core Web Vitals Optimization",
    "UI/UX Design",
    "AI Chatbot Integration",
    "Direct Booking Hospitality Websites",
    "Conversion Rate Optimization (CRO)",
    "Headless CMS Architecture",
    "GSAP Animation",
    "Web Performance Engineering"
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Webier Studio Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Web Development",
          description:
            "High-performance websites built with React & Next.js for speed, security, and conversions.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Mobile App Development",
          description:
            "Cross-platform mobile apps for iOS and Android using React Native.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "UI/UX Design",
          description:
            "Human-centered interface design that converts visitors into customers.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "SEO & Performance Optimization",
          description:
            "Boost search rankings with technical SEO, Core Web Vitals optimization, and content strategy.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Branding & Visual Identity",
          description:
            "Logo, color system, typography, and brand guidelines designed with precision.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "AI Chatbot Integration",
          description:
            "AI-powered chatbots and automation systems to streamline your business operations.",
        },
      },
    ],
  },
};

/** Schema 2 — WebSite (enables Sitelinks Search Box) */
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.webierstudio.com/#website",
  name: "Webier Studio",
  url: "https://www.webierstudio.com",
  description:
    "Premium web design, SEO, and AI-powered systems for US businesses.",
  publisher: {
    "@id": "https://www.webierstudio.com/#business",
  },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://www.webierstudio.com/blog?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
};

/** Schema 3 — Organization (Triggers Knowledge Panel in Google) */
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.webierstudio.com/#organization",
  name: "Webier Studio",
  url: "https://www.webierstudio.com",
  logo: {
    "@type": "ImageObject",
    url: "https://www.webierstudio.com/webierLogo.webp",
  },
  email: "contact@webierstudio.com",
  description:
    "Premium web design, SEO, and AI-powered systems agency serving US businesses. Building high-performance websites using React and Next.js.",
  foundingDate: "2025",
  contactPoint: {
    "@type": "ContactPoint",
    email: "contact@webierstudio.com",
    contactType: "customer service",
    availableLanguage: ["English", "Hindi"],
  },
  sameAs: [
    "https://www.instagram.com/webier.in/",
    "https://www.linkedin.com/company/webierdev/",
  ],
};

// ---------------------------------------------------------------------------
// ROOT LAYOUT
// ---------------------------------------------------------------------------
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-US" dir="ltr">
      <head>
        <meta name="language" content="English" />

        {/* ── Preconnect / DNS Prefetch for 3rd-party scripts ──────────── */}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.chatbase.co" />

        {/* ── Preload Critical Fonts for Performance ───────────────────── */}
        <link
          rel="preload"
          href="/fonts/Satoshi-Regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/ClashDisplay-Bold.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />

        {/* ── PWA Manifest, RSS Feed & AI Discovery ─────────────────────── */}
        <link rel="manifest" href="/site.webmanifest" />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Webier Studio Journal — RSS Feed"
          href="/rss.xml"
        />
        <link
          rel="alternate"
          type="text/plain"
          title="Webier Studio — llms.txt"
          href="/llms.txt"
        />
        <link
          rel="alternate"
          type="text/plain"
          title="Webier Studio — Full AI Summary"
          href="/llms-full.txt"
        />

        {/* ── Structured Data (JSON-LD) ────────────────────────────────── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body className="bg-bg text-[#1a1a1a] min-h-screen relative font-sans selection:bg-[#3533cd] selection:text-white">
        {children}
        <HolidayAtmosphere />
        <Analytics />
        <SpeedInsights />
        {/* ── 3rd-Party Scripts (deferred) ─────────────────────────────── */}
        {process.env.NODE_ENV === "production" && (
          <Script
            id="vtag-ai-js"
            strategy="lazyOnload"
            src="https://r2.leadsy.ai/tag.js"
            data-pid="17gkBAUsVsoePvCag"
            data-version="062024"
          />
        )}
        <Script
          id="chatbase-init"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              (function(){
                if(!window.chatbase||window.chatbase("getState")!=="initialized"){
                  window.chatbase=(...arguments)=>{if(!window.chatbase.q){window.chatbase.q=[]}window.chatbase.q.push(arguments)};
                  window.chatbase=new Proxy(window.chatbase,{get(target,prop){if(prop==="q"){return target.q}return(...args)=>target(prop,...args)}})
                }
                const loadChatbase=function(){
                  if(window._cbLoaded) return;
                  window._cbLoaded = true;
                  const script=document.createElement("script");
                  script.src="https://www.chatbase.co/embed.min.js";
                  script.id="q2NRpEmksjnS4e5lI29r-";
                  script.domain="www.chatbase.co";
                  document.body.appendChild(script);
                };
                if('requestIdleCallback' in window){
                  window.requestIdleCallback(function(){ setTimeout(loadChatbase, 2500); });
                } else {
                  setTimeout(loadChatbase, 3500);
                }
                window.addEventListener('scroll', loadChatbase, { once: true, passive: true });
              })();
            `,
          }}
        />
        {/* Google Analytics via native Next.js Script (deferred for faster LCP/TBT) */}
        <Script
          strategy="lazyOnload"
          src="https://www.googletagmanager.com/gtag/js?id=G-VVVMWE8Q0G"
        />
        <Script
          id="google-analytics"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-VVVMWE8Q0G', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
      </body>
    </html>
  );
}

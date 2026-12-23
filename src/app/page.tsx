import dynamic from "next/dynamic";
import Navbar from "../Navbar";
import Hero from "../components/Hero";
import HomeScrollManager from "../components/HomeScrollManager";
import InsightsPreview from "../components/InsightsPreview";
import { homeFaqs } from "../data/faqs";

const Philosophy = dynamic(() => import("../components/Philosophy"));
const Services = dynamic(() => import("../components/Services"));
const Process = dynamic(() => import("../components/Process"));
const Projects = dynamic(() => import("../components/Projects"));
const Achievements = dynamic(() => import("../components/Achievements"));
const HomeFAQ = dynamic(() => import("../components/HomeFAQ"));
const Contact = dynamic(() => import("../components/Contact"));
const Footer = dynamic(() => import("../components/Footer"));

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.webierstudio.com/#faq",
  mainEntity: homeFaqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

const portfolioSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": "https://www.webierstudio.com/#projects",
  name: "Webier Studio Selected Works",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "East Pointe",
      url: "https://www.webierstudio.com/work/east-pointe",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Korden Technologies",
      url: "https://www.webierstudio.com/work/korden-technologies",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Sozo Corporate",
      url: "https://www.webierstudio.com/work/sozo-corporate",
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Coast Road Capital",
      url: "https://www.webierstudio.com/work/coast-road-capital",
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema) }}
      />
      <HomeScrollManager />
      <Navbar />
      <main>
        <Hero />
        <Philosophy />
        <Services />
        <Process />
        <Projects />
        <Achievements />
        <InsightsPreview />
        <HomeFAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

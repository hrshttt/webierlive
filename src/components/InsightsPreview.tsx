import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { blogPosts } from "../data/blogPosts";

const featuredSlugs = [
  "luxury-hospitality-website-design-secrets-2026",
  "how-much-does-a-website-cost-2026-pricing-guide",
  "b2b-website-design-features-generate-qualified-leads-2026",
];

export default function InsightsPreview() {
  const featuredGuides = featuredSlugs
    .map((slug) => blogPosts.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section
      id="insights"
      className="relative w-full bg-white text-[#1a1a1a] py-24 md:py-32 px-4 md:px-12 lg:px-24 border-t border-black/5"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col items-center text-center md:flex-row md:justify-between md:items-end md:text-left gap-6 border-b border-black/10 pb-8 mb-12">
          <div>
            <h2 className="font-display text-5xl md:text-7xl lg:text-9xl font-black uppercase tracking-tighter text-[#3533CD] leading-[0.85]">
              Featured <br />
              <span
                className="text-transparent"
                style={{ WebkitTextStroke: "1px #0f172a" }}
              >
                Insights
              </span>
            </h2>
          </div>

          <Link
            href="/blog"
            className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-black/15 hover:border-[#3533CD] text-black hover:text-[#3533CD] font-helvetica font-bold text-sm tracking-tight transition-colors duration-300"
          >
            Explore All {blogPosts.length} Guides
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {featuredGuides.map((post) => (
            <article
              key={post.id}
              className="group bg-[#f6f6fa] hover:bg-white rounded-3xl border border-black/5 hover:border-[#3533cd]/25 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="flex flex-col h-full justify-between p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#3533cd]/10 text-[#3533cd] border border-[#3533cd]/20">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-black/50">
                      <Clock size={12} /> {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-helvetica font-bold tracking-tight text-xl md:text-2xl leading-snug text-black group-hover:text-[#3533cd] transition-colors mb-3">
                    {post.title}
                  </h3>

                  <p className="font-sans text-sm text-black/65 font-light leading-relaxed line-clamp-3 mb-6">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-black/5 pt-4">
                  <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-black/45">
                    <Calendar size={12} /> {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#3533cd]">
                    Read Guide
                    <ArrowRight
                      size={14}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


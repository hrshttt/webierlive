import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "../../components/Contact";
import CaseStudyVideo from "../../components/CaseStudyVideo";
import pages from "../../data/pages.json";

type Props = { params: { path: string[] } };
const origin = "https://www.webierstudio.com";

export const dynamicParams = false;
export function generateStaticParams() {
  return pages.map(({ path }) => ({ path: path.split("/") }));
}

function findPage({ params }: Props) {
  const page = pages.find(entry => entry.path === params.path.join("/"));
  if (!page) notFound();
  return page;
}

export function generateMetadata(props: Props): Metadata {
  const { title, description, path, asset } = findPage(props);
  const url = origin + "/" + path;
  const images = [asset ? "/" + asset + "-poster.webp" : "/og-image.png"];
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title, description, url, images, type: "website", siteName: "Webier Studio" },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default function StudioPage(props: Props) {
  const { path, title, description, sections, related, asset, url } = findPage(props);
  const next = pages.find(entry => entry.path === related);
  const audit = path === "free-website-audit";
  const service = path.startsWith("services/");
  const category = asset ? "Case study" : service ? "Services" : path.startsWith("industries/") ? "Industries" : "Studio";
  const pageUrl = origin + "/" + path;

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": service ? "Service" : asset ? "CreativeWork" : "WebPage",
        "@id": pageUrl + "#main",
        name: title,
        description,
        url: pageUrl,
        ...(service && { provider: { "@id": origin + "/#organization" } }),
        ...(asset && {
          creator: { "@id": origin + "/#organization" },
          image: origin + "/" + asset + "-poster.webp",
          ...(url && { sameAs: url, isBasedOn: url }),
        }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: origin },
          ...(asset
            ? [
                { "@type": "ListItem", position: 2, name: "Work", item: origin + "/#work" },
                { "@type": "ListItem", position: 3, name: title, item: pageUrl },
              ]
            : [{ "@type": "ListItem", position: 2, name: title, item: pageUrl }]),
        ],
      },
      ...(asset
        ? [
            {
              "@type": "VideoObject",
              name: title + " website preview",
              description,
              thumbnailUrl: [origin + "/" + asset + "-poster.webp"],
              contentUrl: origin + "/" + asset + "-opt.mp4",
              uploadDate: "2026-12-23T00:00:00Z",
              publisher: { "@id": origin + "/#organization" },
            },
          ]
        : []),
    ],
  };

  return (
    <main className="max-w-6xl mx-auto px-6 md:px-12 pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav className="flex flex-wrap items-center gap-5 py-7 border-b border-black/15 font-bold">
        <Link href="/" className="mr-auto font-display text-3xl text-accent2">WEBIER</Link>
        <Link href="/#work">Work</Link>
        <Link href="/pricing">Pricing</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/contact">Contact</Link>
      </nav>
      <header className="pt-16 md:pt-24">
        <p className="uppercase tracking-widest text-accent2 font-mono text-sm">{category} / Webier Studio</p>
        <h1 className="font-display font-bold text-5xl md:text-8xl tracking-tight leading-none my-8">{title}</h1>
        <p className="text-xl md:text-2xl max-w-3xl leading-relaxed">{description}</p>
      </header>
      {asset && (
        <CaseStudyVideo
          src={"/" + asset + "-opt.mp4"}
          poster={"/" + asset + "-poster.webp"}
          title={title}
          url={url}
        />
      )}
      {sections.map(([heading, copy]) => (
        <section key={heading} className="grid md:grid-cols-2 gap-6 border-t border-black/15 mt-12 pt-8">
          <h2 className="font-display font-bold text-3xl">{heading}</h2>
          <p className="text-lg leading-relaxed">{copy}</p>
        </section>
      ))}
      {next ? (
        <aside className="flex flex-wrap gap-4 items-center my-14 font-bold">
          <Link href="/contact" className="bg-accent2 text-white hover:bg-accent2/90 px-6 py-4 rounded-full transition-colors">
            Discuss a project
          </Link>
          {url && (
            <a
              className="group inline-flex items-center gap-2 px-6 py-4 rounded-full border border-slate-300/80 bg-white/70 hover:bg-white hover:border-accent2/40 hover:text-accent2 transition-colors"
              href={url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit {title}
              <ArrowUpRight
                size={16}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
              />
            </a>
          )}
          {next.path !== "contact" && <Link className="underline ml-1" href={"/" + next.path}>{next.title}</Link>}
        </aside>
      ) : (
        <>
          <ContactForm audit={audit} />
          <p className="text-center mt-6"><a href="mailto:contact@webierstudio.com">contact@webierstudio.com</a></p>
        </>
      )}
      <nav aria-label="Explore Webier" className="mt-20 pt-10 border-t border-black/15 grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {pages.filter(item => item.path !== path).map(item => (
          <Link key={item.path} prefetch={false} className="hover:underline" href={"/" + item.path}>{item.title}</Link>
        ))}
      </nav>
    </main>
  );
}

import Image from "next/image";
import { permanentRedirect } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getContent } from "@/lib/content";
import { pageMeta, urlFor } from "@/lib/seo";
import { guides } from "@/content/guides";
import JsonLd from "@/components/JsonLd";

type P = { params: Promise<{ locale: string }> };

export function generateStaticParams() { return [{ locale: "en" }]; }

const META = {
  title: "Drylining Guides — Costs, MF Ceilings & Stud Walls | Frameon",
  description: "Plain-English drylining guides from a London team: MF ceiling and stud partition costs per m², how MF ceilings work and metal vs timber stud walls.",
};

export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  if (locale !== "en") return {};
  return pageMeta({ locale, path: "/guides", title: META.title, description: META.description, available: ["en"], image: guides[0].image });
}

export default async function Guides({ params }: P) {
  const { locale } = await params;
  // Guides are written in English; other languages get the English page.
  if (locale !== "en") permanentRedirect("/guides");
  setRequestLocale(locale);
  const t = getContent(locale);
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t.servicePage.breadcrumbHome, item: urlFor(locale, "/") },
      { "@type": "ListItem", position: 2, name: "Guides", item: urlFor(locale, "/guides") },
    ],
  };
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: guides.map((g, i) => ({ "@type": "ListItem", position: i + 1, url: urlFor(locale, `/guides/${g.slug}`), name: g.h1 })),
  };
  return (
    <>
      <JsonLd data={crumbs} />
      <JsonLd data={list} />
      <section className="wrap page-top" style={{ paddingBottom: 64, display: "flex", flexDirection: "column", gap: 24 }}>
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">{t.servicePage.breadcrumbHome}</Link><span>/</span>
          <span style={{ color: "var(--color-brass)" }} aria-current="page">Guides</span>
        </nav>
        <h1 className="display" style={{ margin: 0, fontSize: "clamp(36px, 4.6vw, 64px)" }}>Drylining guides</h1>
        <p className="lead muted" style={{ margin: 0, maxWidth: 640 }}>Straight answers on prices, systems and build-ups, from the team that frames and boards London homes and offices every week.</p>
      </section>
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <div className="guide-grid">
          {guides.map((g) => (
            <Link key={g.slug} href={`/guides/${g.slug}`} className="guide-card">
              <div className="guide-card-media"><Image src={g.image} alt={g.imageAlt} fill sizes="(max-width: 900px) 100vw, 50vw" /></div>
              <div className="guide-card-body">
                <h2 className="h3" style={{ fontSize: 22, margin: 0 }}>{g.h1}</h2>
                <p className="muted" style={{ margin: 0 }}>{g.summary}</p>
                <span className="mono" style={{ color: "var(--color-brass-light)" }}>Read guide →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

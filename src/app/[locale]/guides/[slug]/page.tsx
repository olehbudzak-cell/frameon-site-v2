import Image from "next/image";
import { notFound, permanentRedirect } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getContent, gbp } from "@/lib/content";
import { imageRights, pageMeta, urlFor } from "@/lib/seo";
import { guides, guideBySlug } from "@/content/guides";
import { serviceBySlug, CONTACT } from "@/content/services";
import Faq, { faqJsonLd } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import MfDiagram from "@/components/MfDiagram";

/** Renders [text](/path) inside guide copy as internal links. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\(\/[^)]*\))/g);
  return <>{parts.map((p, i) => {
    const m = p.match(/^\[([^\]]+)\]\((\/[^)]*)\)$/);
    return m ? <Link key={i} href={m[2]} className="inline-link">{m[1]}</Link> : p;
  })}</>;
}

type P = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() { return guides.map((g) => ({ locale: "en", slug: g.slug })); }

export async function generateMetadata({ params }: P) {
  const { locale, slug } = await params;
  const g = guideBySlug(slug);
  if (!g || locale !== "en") return {};
  const m = pageMeta({ locale, path: `/guides/${slug}`, title: g.metaTitle, description: g.metaDescription, available: ["en"], image: g.image });
  return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: g.published, modifiedTime: g.updated } };
}

export default async function GuidePage({ params }: P) {
  const { locale, slug } = await params;
  const g = guideBySlug(slug);
  if (!g) notFound();
  // Guides are written in English; other languages get the English page.
  if (locale !== "en") permanentRedirect(`/guides/${slug}`);
  setRequestLocale(locale);
  const t = getContent(locale);
  const svc = serviceBySlug(g.service)!;
  const svcTitle = t.servicesText[g.service].title;
  const pageUrl = urlFor(locale, `/guides/${slug}`);
  const others = guides.filter((x) => x.slug !== slug);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${pageUrl}#article`,
    mainEntityOfPage: pageUrl,
    headline: g.h1,
    description: g.metaDescription,
    inLanguage: "en-GB",
    datePublished: g.published,
    dateModified: g.updated,
    image: { "@type": "ImageObject", contentUrl: `${CONTACT.site}${g.image}`, ...imageRights() },
    author: { "@type": "Organization", "@id": `${CONTACT.site}/#business`, name: "Frameon Drylining", url: CONTACT.site },
    publisher: { "@type": "Organization", name: "Frameon Drylining", url: CONTACT.site, logo: { "@type": "ImageObject", url: `${CONTACT.site}/logo.png` } },
    about: { "@id": `${urlFor("en", `/services/${g.service}`)}#service` },
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t.servicePage.breadcrumbHome, item: urlFor(locale, "/") },
      { "@type": "ListItem", position: 2, name: "Guides", item: urlFor(locale, "/guides") },
      { "@type": "ListItem", position: 3, name: g.h1, item: pageUrl },
    ],
  };

  return (
    <article>
      <JsonLd data={articleLd} />
      <JsonLd data={crumbs} />
      <JsonLd data={faqJsonLd(g.faq)} />

      <section className="wrap page-top" style={{ paddingBottom: 72 }}>
        <div className="svc-hero">
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">{t.servicePage.breadcrumbHome}</Link><span>/</span>
              <Link href="/guides">Guides</Link><span>/</span>
              <span style={{ color: "var(--color-brass)" }} aria-current="page">{g.h1}</span>
            </nav>
            <h1 className="display" style={{ margin: 0, fontSize: "clamp(34px, 4.2vw, 60px)" }}>{g.h1}</h1>
            <p className="lead muted" style={{ margin: 0, maxWidth: 600 }}>{g.lead}</p>
            <p className="mono muted" style={{ margin: 0 }}>Updated <time dateTime={g.updated}>{new Date(g.updated).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</time> · Frameon Drylining, London</p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link className="btn btn-primary" href={`/services/${g.service}`}>{svcTitle}{svc.rate ? ` from ${gbp(svc.rate)}/${svc.unit === "m" ? "m" : "m²"}` : ""}</Link>
              <a className="btn btn-ghost" href={CONTACT.whatsapp} target="_blank" rel="noopener">WhatsApp</a>
            </div>
          </div>
          <div className="media">
            <Image src={g.image} alt={g.imageAlt} width={1200} height={1500} priority sizes="(max-width: 1000px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <section style={{ background: "var(--color-graphite)", borderBlock: "1px solid var(--color-smoke)" }}>
        <div className="wrap section guide-body">
          {g.sections.map((s) => (
            <section key={s.h2} className="guide-sec" data-reveal>
              <h2 className="h2" style={{ fontSize: "clamp(26px, 2.8vw, 40px)" }}>{s.h2}</h2>
              {s.paras && <div className="prose">{s.paras.map((p) => <p key={p.slice(0, 32)}><Rich text={p} /></p>)}</div>}
              {s.list && <ul className="list guide-list">{s.list.map((i) => <li key={i}><Rich text={i} /></li>)}</ul>}
              {s.diagram === "mf-section" && <MfDiagram />}
              {s.table && (
                <div className="guide-table-wrap">
                  <table className="guide-table">
                    <caption>{s.table.caption}</caption>
                    <thead><tr>{s.table.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
                    <tbody>{s.table.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}</tr>)}</tbody>
                  </table>
                </div>
              )}
              {s.after && <div className="prose">{s.after.map((p) => <p key={p.slice(0, 32)}><Rich text={p} /></p>)}</div>}
              {s.gallery && (
                <div className="guide-gallery">
                  {s.gallery.map((im) => (
                    <figure key={im.src}>
                      <div className="guide-gallery-media"><Image src={im.src} alt={im.caption} fill sizes="(max-width: 900px) 100vw, 440px" /></div>
                      <figcaption className="mono muted">{im.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </section>
          ))}
          <div className="guide-cta" data-reveal>
            <h2 className="h3" style={{ margin: 0 }}>Want an exact price?</h2>
            <p className="muted" style={{ margin: 0 }}>Send photos, rough sizes and your postcode. We reply the same day. New clients get 15% off.</p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a className="btn btn-primary" href={CONTACT.whatsapp} target="_blank" rel="noopener">Send on WhatsApp</a>
              <Link className="btn btn-ghost" href="/quote">{t.nav.getPrice}</Link>
              <Link className="btn btn-ghost" href={`/services/${g.service}`}>{svcTitle}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="light">
        <div className="wrap section two-col">
          <h2 className="h2" style={{ fontSize: "clamp(28px, 3.2vw, 44px)" }}>Questions</h2>
          <Faq items={g.faq} />
        </div>
      </section>

      <section className="wrap section">
        <h2 className="h3" style={{ marginBottom: 24 }}>More guides</h2>
        <ul className="guide-links">
          {others.map((o) => <li key={o.slug}><Link href={`/guides/${o.slug}`}>{o.h1}</Link><span className="muted">{o.summary}</span></li>)}
        </ul>
      </section>
    </article>
  );
}

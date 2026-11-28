import { setRequestLocale } from "next-intl/server";
import { getContent } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { CONTACT } from "@/content/services";
import { consentText } from "@/lib/consent";
import { CookieSettingsButton } from "@/components/CookieConsent";

/** Privacy text: the cookie lines come from the consent module, the rest from the locale file. */
const bodyFor = (locale: string, body: string[]) => { const c = consentText(locale); return [c.intro, body[1], c.ga, ...body.slice(2)]; };

type P = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  const t = getContent(locale).privacy;
  return pageMeta({ locale, path: "/privacy", title: t.metaTitle, description: consentText(locale).intro });
}

export default async function Privacy({ params }: P) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = getContent(locale).privacy;
  return (
    <section className="wrap section prose" style={{ paddingTop: 170, minHeight: "70svh" }}>
      <h1 className="h2" style={{ marginBottom: 32 }}>{t.h1}</h1>
      {bodyFor(locale, t.body).map((p) => <p key={p}>{p}</p>)}
      <h2 id="photos" className="h3" style={{ margin: "40px 0 16px", scrollMarginTop: 120 }}>Photos</h2>
      <p>All photos on this site show our own work and belong to Frameon Drylining. Please do not reuse them without written permission. To ask about using a photo, email {CONTACT.email}.</p>
      <p><CookieSettingsButton label={consentText(locale).settings} className="btn btn-ghost" /></p>
    </section>
  );
}

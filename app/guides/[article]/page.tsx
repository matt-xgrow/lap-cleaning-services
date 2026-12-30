import { Fragment, type ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { JsonLd } from "../../components/JsonLd";
import { MobileActionBar } from "../../components/MobileActionBar";
import { PageCta } from "../../components/PageCta";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import Link from "../../components/SafeLink";
import { business, guides, SITE_URL } from "../../../lib/site-data";
import { airbnbSuburbLinks } from "../../../lib/airbnb-content";
import { breadcrumbSchema, businessSchema, faqSchema, schemaGraph } from "../../../lib/schema";

const guideMonths = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"] as const;

function formatGuideDate(isoDate: string) {
  const [year, month, day] = isoDate.split("-");
  const monthName = guideMonths[Number(month) - 1];
  return `${Number(day)} ${monthName} ${year}`;
}

function guideSectionId(heading: string) {
  return heading.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

type Props = { params: Promise<{ article: string }> };

export function generateStaticParams() {
  return guides.map((guide) => ({ article: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const guide = guides.find((item) => item.slug === resolvedParams.article);
  if (!guide) return {};
  const seoTitle = guide.slug === "commercial-office-cleaning-scope-gold-coast" ? "Office Cleaning Gold Coast: Weekly Scope Guide | LAP" : undefined;
  return {
    title: seoTitle ? { absolute: seoTitle } : guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      title: seoTitle ?? guide.title,
      description: guide.description,
      url: `/guides/${guide.slug}`,
      type: "article",
      images: [{ url: "/images/lap-cleaner-gold-coast-home.jpg", width: 960, height: 1200, alt: "LAP Cleaning Services Gold Coast guide" }],
    },
    twitter: { card: "summary_large_image", title: seoTitle ?? guide.title, description: guide.description, images: ["/images/lap-cleaner-gold-coast-home.jpg"] },
  };
}

export default async function GuidePage({ params }: Props) {
  const resolvedParams = await params;
  const guide = guides.find((item) => item.slug === resolvedParams.article);
  if (!guide) notFound();
  const url = `${SITE_URL}/guides/${guide.slug}`;
  const faqs = guide.faqs ?? [];
  const schema = schemaGraph(
    businessSchema(),
    breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }, { name: guide.title, path: `/guides/${guide.slug}` }]),
    {
      "@type": "BlogPosting",
      headline: guide.title,
      description: guide.description,
      url,
      mainEntityOfPage: url,
      datePublished: guide.published,
      dateModified: guide.updated,
      author: { "@type": "Organization", name: business.name },
      publisher: { "@id": `${SITE_URL}/#business` },
      image: `${SITE_URL}/images/lap-cleaner-gold-coast-home.jpg`,
      inLanguage: "en-AU",
    },
    ...(faqs.length ? [faqSchema(faqs)] : []),
  );

  return (
    <>
      <JsonLd data={schema} />
      <SiteHeader />
      <main>
        <article className="guide-article">
          <header className="content-shell">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Guides", href: "/guides" }, { label: guide.title }]} />
            <span className="section-kicker">LAP cleaning guide · Updated {formatGuideDate(guide.updated)}</span>
            <h1>{guide.title}</h1>
            <p>{guide.intro}</p>
          </header>
          <div className="article-body content-shell">
            <aside>
              <strong>In this guide</strong>
              {guide.sections.map(([heading]) => <a key={heading} href={`#${guideSectionId(heading)}`}>{heading}</a>)}
              {faqs.length ? <a href="#frequently-asked-questions">Frequently asked questions</a> : null}
            </aside>
            <div>
              {guide.sections.map(([heading, copy], index) => (
                <section key={heading} id={guideSectionId(heading)}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h2>{heading}</h2>
                  {guide.rich ? <RichCopy text={copy} /> : <p>{copy}</p>}
                </section>
              ))}
              {faqs.length ? (
                <section id="frequently-asked-questions">
                  <h2>Frequently asked questions</h2>
                  <div className="faq-list">
                    {faqs.map((item, index) => (
                      <details key={item.question} open={index === 0}>
                        <summary><span>{item.question}</span><span aria-hidden="true">+</span></summary>
                        <p>{item.answer}</p>
                      </details>
                    ))}
                  </div>
                </section>
              ) : null}
              <section>
                <h2>The useful next step</h2>
                <p>A guide can help you prepare, but the quote still needs the real service, Gold Coast suburb, property and timing. Use LAP’s short survey when you are ready to share those details.</p>
              </section>
              {guide.slug === "airbnb-cleaning-turnover-guide-gold-coast" && (
                <section id="airbnb-cleaning-by-suburb">
                  <h2>Airbnb cleaning by suburb</h2>
                  <p>See <Link href="/services/airbnb-cleaning-gold-coast" style={{ textDecoration: "underline" }}>Airbnb cleaners on the Gold Coast</Link> or choose a suburb:</p>
                  <ul style={{ listStyle: "disc", paddingLeft: "1.4em", marginBottom: "1em" }}>
                    {airbnbSuburbLinks.map((link) => <li key={link.href}><Link href={link.href} style={{ textDecoration: "underline" }}>{link.label}</Link></li>)}
                  </ul>
                </section>
              )}
            </div>
          </div>
        </article>
        <PageCta title="Request a quote for the real property." />
      </main>
      <SiteFooter />
      <MobileActionBar />
    </>
  );
}

function RichInline({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let cursor = 0;
  for (const match of text.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g)) {
    const index = match.index ?? 0;
    if (index > cursor) nodes.push(<Fragment key={"t" + index}>{text.slice(cursor, index)}</Fragment>);
    if (match[1] !== undefined) nodes.push(<a key={index} href={match[2]} style={{ textDecoration: "underline" }}>{match[1]}</a>);
    else nodes.push(<strong key={index}>{match[3]}</strong>);
    cursor = index + match[0].length;
  }
  if (cursor < text.length) nodes.push(<Fragment key="end">{text.slice(cursor)}</Fragment>);
  return <>{nodes}</>;
}

function RichCopy({ text }: { text: string }) {
  return <>{text.split("\n\n").map((block, index) => {
    const lines = block.split("\n");
    if (lines.every((line) => line.startsWith("- "))) {
      return <ul key={index} style={{ listStyle: "disc", paddingLeft: "1.4em", marginBottom: "1em" }}>{lines.map((line, i) => <li key={i}><RichInline text={line.slice(2)} /></li>)}</ul>;
    }
    return <p key={index}><RichInline text={block} /></p>;
  })}</>;
}

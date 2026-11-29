import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InnerShell } from "@/components/inner-shell";
import { QuoteButton } from "@/components/quote-button";
import { allCapabilities, capabilityCategories } from "@/lib/capabilities";
import { faqs, processSteps } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

export function generateStaticParams() {
  return allCapabilities.map((item) => ({ slug: item.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = allCapabilities.find((capability) => capability.id === slug);
  if (!item) return {};
  return {
    title: `${item.title} | 0DAY Security`,
    description: item.description.slice(0, 160),
    alternates: { canonical: `${siteConfig.url}/services/${item.id}` },
    openGraph: {
      title: `${item.title} | 0DAY Security`,
      description: item.headline,
      url: `${siteConfig.url}/services/${item.id}`,
    },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = allCapabilities.find((capability) => capability.id === slug);
  if (!item) notFound();

  const category = capabilityCategories.find((cat) => cat.id === item.category);
  const related = allCapabilities.filter((other) => other.category === item.category && other.id !== item.id).slice(0, 3);
  const serviceFaqs = [
    {
      question: `What do we actually deliver for ${item.title}?`,
      answer: `Every engagement ends with a complete evidence pack: ${item.deliverables.join("; ").toLowerCase()}. Findings are manually validated and prioritised by real business impact — never a raw scanner export.`,
    },
    faqs[1],
    faqs[2],
    faqs[7],
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: item.title,
    description: item.description,
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    areaServed: "Worldwide",
    url: `${siteConfig.url}/services/${item.id}`,
  };

  return (
    <InnerShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="page-hero">
        <div className="site-container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{item.title}</span>
          </nav>
          <span className="page-badge">
            <span className="live-dot" aria-hidden="true" />
            {item.categoryLabel}
            {item.badge ? ` · ${item.badge}` : ""}
          </span>
          <h1 className="page-title">{item.title}</h1>
          <p className="page-lead">{item.headline}</p>

          <div className="stat-band">
            <div>
              <span className="stat-value">{item.standards.length} Frameworks</span>
              <span className="stat-label">Standards we test against</span>
            </div>
            <div>
              <span className="stat-value is-purple">{item.deliverables.length} Deliverables</span>
              <span className="stat-label">In every engagement report</span>
            </div>
            <div>
              <span className="stat-value is-green">100% Manual</span>
              <span className="stat-label">Validated findings · zero scanner noise</span>
            </div>
          </div>
        </div>
      </section>

      <div className="page-body-section">
        <div className="site-container">
          <div className="detail-layout">
            <div>
              {/* What this covers */}
              <section className="detail-block" data-reveal>
                <h2>What this covers</h2>
                <p>{item.description}</p>
                <p style={{ marginTop: "14px" }}>{category?.description}</p>
              </section>

              {/* Methodology */}
              <section className="detail-block" data-reveal>
                <h2>Methodology</h2>
                <div className="method-card">
                  <span className="method-name">{item.methodology}</span>
                  <p>
                    Our work is benchmarked against peer-reviewed industry standards, so your report stands up in front
                    of auditors, regulators and enterprise procurement teams.
                  </p>
                  <div className="cap-tags" style={{ marginTop: "16px", marginBottom: 0 }}>
                    {item.standards.map((std) => (
                      <span key={std}>{std}</span>
                    ))}
                  </div>
                </div>
              </section>

              {/* Deliverables */}
              <section className="detail-block" data-reveal>
                <h2>What you receive</h2>
                <div className="cap-deliverables" style={{ borderTop: 0, paddingTop: 0 }}>
                  <ul>
                    {item.deliverables.map((deliverable) => (
                      <li key={deliverable} style={{ fontSize: "14.5px" }}>{deliverable}</li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* How we work */}
              <section className="detail-block" data-reveal>
                <h2>How we work</h2>
                <ol className="process-grid" style={{ marginTop: "28px" }}>
                  {processSteps.map((step) => (
                    <li key={step.number} className="process-step">
                      <span className="process-number">{step.number}</span>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </li>
                  ))}
                </ol>
              </section>

              {/* FAQ */}
              <section className="detail-block" data-reveal>
                <h2>Common questions</h2>
                <div className="detail-faq">
                  {serviceFaqs.map((faq) => (
                    <details key={faq.question} className="faq-item">
                      <summary>
                        {faq.question}
                        <span className="faq-toggle" aria-hidden="true" />
                      </summary>
                      <p>{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            </div>

            {/* Sticky sidebar */}
            <aside className="detail-aside">
              <div className="aside-card is-cta" data-reveal>
                <span className="research-eyebrow">Free scoping</span>
                <h3>Scope this engagement</h3>
                <p>
                  Tell us about your environment and timeline. A principal researcher — not a salesperson — will scope
                  the work with you.
                </p>
                <QuoteButton service={item.serviceValue} className="hero-cta">
                  Get a free scoping call <span aria-hidden="true">↗</span>
                </QuoteButton>
              </div>

              <div className="aside-card" data-reveal>
                <ul className="fact-list">
                  <li>
                    <span className="fact-key">Category</span>
                    <span className="fact-value">{item.categoryLabel}</span>
                  </li>
                  <li>
                    <span className="fact-key">Methodology</span>
                    <span className="fact-value">{item.methodology}</span>
                  </li>
                  <li>
                    <span className="fact-key">Standards</span>
                    <span className="fact-value">{item.standards.join(" · ")}</span>
                  </li>
                  <li>
                    <span className="fact-key">Focus areas</span>
                    <span className="fact-value" style={{ textTransform: "capitalize" }}>{item.tags.slice(0, 5).join(", ")}</span>
                  </li>
                </ul>
              </div>

              <div className="aside-card" data-reveal>
                <span className="research-eyebrow">Proof, not promises</span>
                <h3>Research-backed testing</h3>
                <p>
                  The same team behind 10+ published CVEs and 100+ Hall of Fame recognitions runs this engagement.
                </p>
                <p style={{ marginTop: "14px" }}>
                  <Link href="/research" className="text-link">See our CVE track record →</Link>
                </p>
              </div>
            </aside>
          </div>

          {/* Related domains */}
          {related.length > 0 && (
            <section style={{ marginTop: "30px" }}>
              <div className="research-section-head" data-reveal>
                <span className="research-eyebrow">Keep exploring</span>
                <h2>Related {item.categoryLabel} domains</h2>
              </div>
              <div className="cap-grid">
                {related.map((rel) => (
                  <article key={rel.id} className="cap-card" data-reveal>
                    <div>
                      <div className="cap-card-top">
                        <span className="cap-cat" data-cat={rel.category}>{rel.categoryLabel}</span>
                        <span className="cap-method">{rel.methodology.split("·")[0]?.trim()}</span>
                      </div>
                      <h3>{rel.title}</h3>
                      <p className="cap-headline">{rel.headline}</p>
                      <p className="cap-desc">{rel.description.slice(0, 180)}…</p>
                    </div>
                    <div className="cap-card-footer">
                      <Link href={`/services/${rel.id}`} className="cap-scope-btn">View details ↗</Link>
                      <Link href="/research" className="cap-cve-link">Related CVEs →</Link>
                    </div>
                  </article>
                ))}
              </div>
              <p style={{ marginTop: "34px" }} data-reveal>
                <Link href="/services" className="text-link">← Browse all 36+ domains</Link>
              </p>
            </section>
          )}
        </div>
      </div>
    </InnerShell>
  );
}

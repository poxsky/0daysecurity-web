import type { Metadata } from "next";
import Link from "next/link";
import { InnerShell } from "@/components/inner-shell";
import { QuoteForm } from "@/components/quote-form";
import { faqs } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Contact Us | ${siteConfig.name}`,
  description:
    "Contact 0DAY Security for a free scoping call: VAPT, red teaming, cloud security and ISO 27001 / SOC 2 readiness. Call, email, or send the quote form.",
  alternates: { canonical: `${siteConfig.url}/contact` },
  openGraph: {
    title: `Contact Us | ${siteConfig.name}`,
    description: "Free scoping. Clear next steps. Talk directly to principal offensive security researchers.",
    url: `${siteConfig.url}/contact`,
  },
};

const contactFaqs = [faqs[7], faqs[2], faqs[1]];

export default function ContactPage() {
  const { founder } = siteConfig;

  return (
    <InnerShell>
      {/* Hero */}
      <section className="page-hero">
        <div className="site-container">
          <span className="page-badge">
            <span className="live-dot" aria-hidden="true" />
            Contact
          </span>
          <h1 className="page-title">
            Let’s talk <span className="accent">security.</span>
          </h1>
          <p className="page-lead">
            Free scoping, clear next steps — and you talk directly to the researchers who will do the work. Call, email,
            or send the form and we’ll come back with a proposal tailored to your environment.
          </p>
        </div>
      </section>

      <div className="page-body-section">
        <div className="site-container">
          <div className="contact-layout">
            {/* Direct contact options */}
            <div className="contact-info">
              <div className="contact-info-card" data-reveal>
                <span className="fact-key">Call us</span>
                <a className="contact-big" href={siteConfig.phone.href}>{siteConfig.phone.display}</a>
                <p>For urgent scoping questions and ongoing engagements.</p>
              </div>

              <div className="contact-info-card" data-reveal>
                <span className="fact-key">Email us</span>
                <a className="contact-big" href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(siteConfig.emailSubject)}`}>
                  {siteConfig.email}
                </a>
                <p>Send your scope, RFP or audit requirements — we reply personally, never through a sales bot.</p>
              </div>

              <div className="contact-info-card" data-reveal>
                <span className="fact-key">Founder, direct</span>
                <a className="contact-big" href={founder.linkedin} target="_blank" rel="noopener noreferrer">
                  {founder.name} ↗
                </a>
                <p>{founder.role}. Connect on LinkedIn or write to {founder.directEmail}.</p>
              </div>

              <div className="contact-info-card" data-reveal>
                <span className="fact-key">What happens next</span>
                <p style={{ marginTop: 0 }}>
                  1 · We read your enquiry and reply with clarifying questions if needed.
                  <br />
                  2 · A free scoping call to agree objectives, boundaries and timeline.
                  <br />
                  3 · A fixed proposal — what we’d test, how long, and what it costs.
                </p>
              </div>

              <div className="contact-info-card" data-reveal>
                <span className="fact-key">Responsible disclosure</span>
                <p style={{ marginTop: 0 }}>
                  Found a vulnerability in our own systems? We practise what we preach — see our{" "}
                  <a href="/.well-known/security.txt" className="nvd-link">security.txt</a> or read the{" "}
                  <Link href="/privacy" className="nvd-link">privacy notice</Link>.
                </p>
              </div>
            </div>

            {/* Quote form */}
            <div className="contact-form-card" data-reveal>
              <span className="research-eyebrow">{siteConfig.name} / Let’s talk</span>
              <h2>Get a quote</h2>
              <p>Tell us what you need — testing, audits, compliance or advisory. Scoping is free.</p>
              <QuoteForm service="vapt" idPrefix="contact-quote" />
            </div>
          </div>

          {/* Short FAQ */}
          <section style={{ marginTop: "70px" }}>
            <div className="research-section-head" data-reveal>
              <span className="research-eyebrow">Before you ask</span>
              <h2>Quick answers</h2>
            </div>
            <div className="detail-faq" data-reveal>
              {contactFaqs.map((faq) => (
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
      </div>
    </InnerShell>
  );
}

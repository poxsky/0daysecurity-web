import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { InnerShell } from "@/components/inner-shell";
import { QuoteButton } from "@/components/quote-button";
import { StatCounter } from "@/components/stat-counter";
import { about, processSteps, whyUs } from "@/lib/content";
import { revealDelay } from "@/lib/reveal";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `About Us | ${siteConfig.name}`,
  description:
    "0DAY Security is an offensive security firm built by working hackers: CVE-credited researchers with 100+ Hall of Fame recognitions, delivering VAPT, red teaming and audit-ready compliance.",
  alternates: { canonical: `${siteConfig.url}/about` },
  openGraph: {
    title: `About Us | ${siteConfig.name}`,
    description: "We think like attackers. We report like auditors. Meet the offensive security team behind 0DAY Security.",
    url: `${siteConfig.url}/about`,
  },
};

const journey = [
  {
    step: "The craft",
    title: "Hacking for a living, in public",
    text: "Our researchers built their reputations the hard way: finding real zero-days in production systems, disclosing them responsibly, and earning CVE credits and Hall of Fame recognitions from the vendors themselves.",
  },
  {
    step: "The proof",
    title: "10+ CVEs, 100+ Hall of Fames",
    text: "From a CVSS 10.0 root RCE in the DigitalOcean Droplet Agent to recognitions from Google, Webflow and YesWeHack programs — our findings are on the public record, verifiable by anyone.",
  },
  {
    step: "The recognition",
    title: "Top 20 on TryHackMe, speaker at HTB Mumbai",
    text: "Ranked in the global Top 20 (top 0.01%) on TryHackMe, recognised as a Pwn.college expert in binary exploitation, and invited to speak on real-world vulnerability research.",
  },
  {
    step: "The firm",
    title: "0DAY Security — offence and compliance, one team",
    text: "Clients kept asking the people who broke their systems to also get them audit-ready. So we built one team that does both: attacker-grade testing and ISO 27001, SOC 2, DPDP and regulatory readiness, with no hand-offs.",
  },
];

export default function AboutPage() {
  const { founder } = siteConfig;

  return (
    <InnerShell>
      {/* Hero */}
      <section className="page-hero">
        <div className="site-container">
          <span className="page-badge">
            <span className="live-dot" aria-hidden="true" />
            About {siteConfig.name}
          </span>
          <h1 className="page-title">
            We think like <span className="accent">attackers.</span>
            <br />
            We report like auditors.
          </h1>
          <p className="page-lead">{about.body}</p>

          <div className="stat-band">
            <StatCounter end={10} suffix="+" label="Published CVEs" tone="is-purple" />
            <StatCounter end={100} suffix="+" label="Hall of Fame recognitions" tone="is-green" />
            <StatCounter end={36} suffix="+" label="Security domains covered" />
            <StatCounter end={20} prefix="Top " label="TryHackMe global ranking" />
          </div>
        </div>
      </section>

      <div className="page-body-section">
        <div className="site-container">
          {/* Founder */}
          <section className="founder-card" data-reveal>
            <div className="founder-head">
              <div>
                <span className="founder-eyebrow">Founder & Principal Researcher</span>
                <h2 className="founder-name">
                  {founder.name} <span>({founder.pronouns})</span>
                </h2>
                <p className="founder-headline">{founder.headline}</p>
                <p className="founder-headline" style={{ marginTop: "12px" }}>{founder.bio}</p>
              </div>
              <div className="founder-side">
                <a href={founder.linkedin} target="_blank" rel="noopener noreferrer" className="linkedin-btn">
                  Verify on LinkedIn ↗
                </a>
                <span className="founder-direct">
                  Direct: <a href={`mailto:${founder.directEmail}`}>{founder.directEmail}</a>
                </span>
                <span className="founder-direct">{founder.speaking}</span>
              </div>
            </div>
            <div className="achievement-grid">
              {founder.achievements.map((item, index) => (
                <div key={item.label} className="achievement-card" data-reveal style={revealDelay(index * 70)}>
                  <strong>{item.label}</strong>
                  <span>{item.desc}</span>
                </div>
              ))}
            </div>
            <p style={{ marginTop: "22px" }}>
              <Link href="/research" className="text-link">Full research dossier & CVE list →</Link>
            </p>
          </section>

          {/* Journey */}
          <section style={{ marginBottom: "70px" }}>
            <div className="research-section-head" data-reveal>
              <span className="research-eyebrow">How we got here</span>
              <h2>The journey</h2>
            </div>
            <ol className="timeline">
              {journey.map((item, index) => (
                <li key={item.title} data-reveal style={revealDelay(index * 60)}>
                  <span className="timeline-step">{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Why us */}
          <section style={{ marginBottom: "70px" }}>
            <div className="research-section-head" data-reveal>
              <span className="research-eyebrow">Why {siteConfig.name}</span>
              <h2>Proof over promises</h2>
            </div>
            <ul className="why-grid" style={{ marginTop: "34px" }}>
              {whyUs.points.map((point, index) => (
                <li className="why-card" key={point.title} data-reveal style={revealDelay((index % 3) * 90)}>
                  <Icon name={point.icon} className="why-icon" />
                  <h3>{point.title}</h3>
                  <p>{point.description}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* Process */}
          <section>
            <div className="research-section-head" data-reveal>
              <span className="research-eyebrow">How we work</span>
              <h2>Four steps. Zero guesswork.</h2>
            </div>
            <ol className="process-grid" style={{ marginTop: "34px" }}>
              {processSteps.map((step, index) => (
                <li key={step.number} className="process-step" data-reveal style={revealDelay(index * 80)}>
                  <span className="process-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>

      {/* CTA */}
      <section className="page-cta-band">
        <div className="site-container">
          <span className="research-eyebrow">Work with us</span>
          <h2>Someone will test your defences. Make sure it’s us.</h2>
          <p>Start with a free scoping call — you’ll know exactly what we’d test, how long it takes and what it costs, before you commit to anything.</p>
          <div className="page-cta-actions">
            <QuoteButton service="vapt" className="hero-cta">
              Get a free scoping call <span aria-hidden="true">↗</span>
            </QuoteButton>
            <Link href="/contact" className="gateway-quote-btn">Contact us →</Link>
          </div>
        </div>
      </section>
    </InnerShell>
  );
}

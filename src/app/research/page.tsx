import type { Metadata } from "next";
import Link from "next/link";
import { InnerShell } from "@/components/inner-shell";
import { QuoteButton } from "@/components/quote-button";
import { cveList, hallOfFameList } from "@/lib/research";
import { revealDelay } from "@/lib/reveal";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Security Research, CVE Advisories & Founder Profile | 0DAY Security",
  description:
    "Zero-day vulnerability research, coordinated CVE disclosures, and leadership profile of Anmol Singh Rajput (CVE Author, 100+ HoFs, THM Top 20).",
  alternates: {
    canonical: `${siteConfig.url}/research`,
  },
  openGraph: {
    title: "Security Research & Leadership | 0DAY Security",
    description: "Published CVEs (Root RCE CVSS 10.0), 100+ Bug Bounty Hall of Fames, and offensive security research by Anmol Singh Rajput.",
    url: `${siteConfig.url}/research`,
  },
};

export default function ResearchPage() {
  const { founder } = siteConfig;

  return (
    <InnerShell>
      {/* Page hero */}
      <section className="page-hero">
        <div className="site-container">
          <Link href="/" className="page-back">← Back to 0DAY Security</Link>
          <br />
          <span className="page-badge">
            <span className="live-dot" aria-hidden="true" />
            Security research & leadership
          </span>
          <h1 className="page-title">
            Zero-Day Research & <span className="accent">CVE Advisories</span>
          </h1>
          <p className="page-lead">
            Original vulnerability research, coordinated disclosures and the track record behind 0DAY Security —
            credited CVEs, 100+ Hall of Fame recognitions, and researchers ranked among the world’s top offensive talent.
          </p>
          <div className="stat-band">
            <div>
              <span className="stat-value is-purple">10+ Published CVEs</span>
              <span className="stat-label">Including CVSS 10.0 critical root RCE</span>
            </div>
            <div>
              <span className="stat-value is-green">100+ Hall of Fames</span>
              <span className="stat-label">Google · Webflow · YesWeHack & more</span>
            </div>
            <div>
              <span className="stat-value">THM Global Top 20</span>
              <span className="stat-label">Top 0.01% among global ethical hackers</span>
            </div>
          </div>
        </div>
      </section>

      <div className="page-body-section">
        <div className="site-container">
          {/* Founder dossier */}
          <section id="founder" className="founder-card" data-reveal>
            <div className="founder-head">
              <div>
                <span className="founder-eyebrow">Founder & Principal Researcher</span>
                <h2 className="founder-name">
                  {founder.name} <span>({founder.pronouns})</span>
                </h2>
                <p className="founder-headline">{founder.headline}</p>
              </div>
              <div className="founder-side">
                <a href={founder.linkedin} target="_blank" rel="noopener noreferrer" className="linkedin-btn">
                  Verify on LinkedIn ↗
                </a>
                <span className="founder-direct">
                  Direct: <a href={`mailto:${founder.directEmail}`}>{founder.directEmail}</a>
                </span>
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

            <div className="expertise-row">
              <span>Expertise:</span>
              {founder.expertise.map((skill) => (
                <span key={skill} className="expertise-tag">{skill}</span>
              ))}
            </div>
          </section>

          {/* CVE disclosures */}
          <section id="cves" className="cve-list-section">
            <div className="research-section-head" data-reveal>
              <span className="research-eyebrow">Coordinated Vulnerability Disclosures</span>
              <h2>Published CVE Advisories</h2>
              <p>Every CVE below was discovered, responsibly disclosed, and coordinated with vendor engineering teams.</p>
            </div>

            <div className="cve-list">
              {cveList.map((cve, index) => (
                <article key={cve.id} className="research-cve-card" data-reveal style={revealDelay(Math.min(index, 3) * 80)}>
                  <div className="research-cve-top">
                    <span className="research-cve-id">{cve.id}</span>
                    <span className={`research-cve-severity${cve.severity === "CRITICAL" ? " is-critical" : ""}`}>
                      {cve.cvss ? `CVSS ${cve.cvss} ` : ""}{cve.severity}
                    </span>
                  </div>
                  <h3>{cve.title}</h3>
                  <p className="cve-affected">
                    Affected: <strong>{cve.product}</strong> ({cve.versions}) · Vulnerability: <strong>{cve.type}</strong>
                  </p>
                  <p className="cve-description">{cve.description}</p>
                  <div className="research-cve-bottom">
                    <span className="cve-status-line">
                      <span className="status-indicator" aria-hidden="true" />
                      Status: {cve.status}
                    </span>
                    {cve.nvdUrl && (
                      <a href={cve.nvdUrl} target="_blank" rel="noopener noreferrer" className="nvd-link">
                        View on NVD / MITRE ↗
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Hall of Fame */}
          <section id="hall-of-fame" className="hof-band" data-reveal>
            <div className="hof-header">
              <div className="hof-header-left">
                <span className="hof-header-tag">★ 100+ Hall of Fame Recognitions</span>
                <h3>Global Responsible Disclosure Track Record</h3>
                <p>
                  Security vulnerabilities identified, responsibly disclosed, and acknowledged by Fortune 500 tech
                  platforms, Web3 protocols, and global bug bounty platforms.
                </p>
              </div>
              <div className="hof-stats-pill">
                <span className="status-indicator" aria-hidden="true" />
                Verified & Coordinated Disclosures
              </div>
            </div>

            <div className="hof-grid">
              {hallOfFameList.map((hof, index) => (
                <div key={hof.name} className="hof-card" data-reveal style={revealDelay(Math.min(index % 3, 2) * 80)}>
                  <div>
                    <div className="hof-card-top">
                      <div className="hof-badge-icon" aria-hidden="true">★</div>
                      <span className="hof-category-tag">{hof.category}</span>
                    </div>
                    <h3 className="hof-name">{hof.name}</h3>
                    <p className="hof-platform">{hof.platform}</p>
                    <div className="hof-badge-pill">★ {hof.badge}</div>
                    {hof.scope && (
                      <p className="cve-meta">
                        Scope: <span style={{ color: "#bbb" }}>{hof.scope}</span>
                      </p>
                    )}
                  </div>
                  <div className="hof-card-bottom">
                    <span className="hof-hunter">
                      Hunter: <strong>{hof.hunter || "Anmol Singh Rajput"}</strong>
                    </span>
                    <span className="hof-status-dot">
                      <span aria-hidden="true" />
                      {hof.status || "Verified"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* CTA */}
      <section className="page-cta-band">
        <div className="site-container">
          <span className="research-eyebrow">Work with credited researchers</span>
          <h2>Work Directly With Credited Offensive Researchers</h2>
          <p>
            Don’t settle for checkbox scans. Get senior offensive engineers testing your web applications, APIs, cloud,
            and network perimeter.
          </p>
          <div className="page-cta-actions">
            <QuoteButton service="vapt" className="hero-cta">
              Get a free scoping call <span aria-hidden="true">↗</span>
            </QuoteButton>
            <a href={founder.linkedin} target="_blank" rel="noopener noreferrer" className="gateway-quote-btn">
              Connect with Anmol on LinkedIn
            </a>
          </div>
        </div>
      </section>
    </InnerShell>
  );
}

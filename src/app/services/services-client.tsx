"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { StatCounter } from "@/components/stat-counter";
import { allCapabilities, capabilityCategories, type CapabilityCategory } from "@/lib/capabilities";
import { useQuote } from "@/lib/quote-context";
import { scrollToElement } from "@/lib/smooth-scroll";

export function ServicesClient() {
  const openQuote = useQuote();
  const [selectedCategory, setSelectedCategory] = useState<CapabilityCategory | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const highlightTimer = useRef<number | undefined>(undefined);

  const filteredCapabilities = useMemo(() => {
    return allCapabilities.filter((item) => {
      const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase().trim();
      return (
        item.title.toLowerCase().includes(q) ||
        item.headline.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.methodology.toLowerCase().includes(q) ||
        item.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        item.standards.some((std) => std.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  // Deep links such as /services#web-api-pentest (used by the homepage and the footer):
  // clear any filter that would hide the card, scroll to it and highlight it briefly.
  // A category hash such as /services#grc-compliance filters the directory instead.
  const applyHash = useCallback(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;

    const category = capabilityCategories.find((cat) => cat.id === hash);
    if (category) {
      setSelectedCategory(category.id);
      setSearchQuery("");
      window.setTimeout(() => {
        const directory = document.getElementById("directory");
        if (directory) scrollToElement(directory);
      }, 60);
      return;
    }

    const capability = allCapabilities.find((item) => item.id === hash);
    if (!capability) return;
    setSelectedCategory("all");
    setSearchQuery("");
    window.setTimeout(() => {
      const card = document.getElementById(capability.id);
      if (!card) return;
      scrollToElement(card);
      card.classList.remove("is-highlighted");
      // Restart the highlight animation even if the same link is clicked twice.
      void card.offsetWidth;
      card.classList.add("is-highlighted");
      window.clearTimeout(highlightTimer.current);
      highlightTimer.current = window.setTimeout(() => card.classList.remove("is-highlighted"), 2500);
    }, 60);
  }, []);

  useEffect(() => {
    // Deferred to the next frame: the initial hash is applied once the first paint is ready,
    // later hash changes arrive through the event listener below.
    const frame = window.requestAnimationFrame(applyHash);
    window.addEventListener("hashchange", applyHash);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", applyHash);
      window.clearTimeout(highlightTimer.current);
    };
  }, [applyHash]);

  const activeCategory = capabilityCategories.find((cat) => cat.id === selectedCategory);

  return (
    <>
      {/* Page hero — same badge, headline and stat band language as the homepage */}
      <section className="page-hero">
        <div className="site-container">
          <span className="page-badge">
            <span className="live-dot" aria-hidden="true" />
            Full capabilities & research directory
          </span>
          <h1 className="page-title">
            Offensive Services & <span className="accent">Advanced Research</span>
          </h1>
          <p className="page-lead">
            A definitive directory of our client-facing offensive assessments, specialized research lab capabilities,
            deep domain testing, and audit-ready governance frameworks.
          </p>

          <div className="stat-band">
            <StatCounter end={36} suffix="+" label="Domains across 4 specialized pillars" />
            <StatCounter end={10} suffix="+" label="Published CVEs, incl. CVSS 10.0 root RCE" tone="is-purple" />
            <StatCounter end={100} suffix="+" label="Hall of Fame recognitions worldwide" tone="is-green" />
            <StatCounter end={100} suffix="%" label="Manually validated findings" />
          </div>
        </div>
      </section>

      {/* Sticky filter + search toolbar */}
      <div className="cap-toolbar">
        <div className="site-container">
          <div className="cap-toolbar-row">
            <div className="cap-pills" role="group" aria-label="Capabilities filter">
              <button
                type="button"
                aria-pressed={selectedCategory === "all"}
                onClick={() => setSelectedCategory("all")}
                className={`cap-pill${selectedCategory === "all" ? " is-active" : ""}`}
              >
                All Domains ({allCapabilities.length})
              </button>
              {capabilityCategories.map((cat) => {
                const count = allCapabilities.filter((item) => item.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={selectedCategory === cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`cap-pill${selectedCategory === cat.id ? " is-active" : ""}`}
                  >
                    {cat.label} ({count})
                  </button>
                );
              })}
            </div>

            <div className="cap-search">
              <label htmlFor="cap-search-input" className="sr-only">Filter capabilities by keyword</label>
              <input
                id="cap-search-input"
                type="search"
                placeholder="Filter by keyword (e.g. Kubernetes, Binary, API, AI)…"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") setSearchQuery("");
                }}
              />
              {searchQuery && (
                <button type="button" className="cap-search-clear" onClick={() => setSearchQuery("")} aria-label="Clear search">
                  ✕
                </button>
              )}
            </div>
          </div>

          {activeCategory && (
            <p className="cap-category-note">
              Showing: <strong>{activeCategory.label}</strong> — {activeCategory.description}
            </p>
          )}
        </div>
      </div>

      {/* Capabilities grid */}
      <section className="page-body-section" id="directory">
        <div className="site-container">
          <p className="cap-count" aria-live="polite">
            Showing <strong>{filteredCapabilities.length}</strong> of {allCapabilities.length} domains
            {searchQuery.trim() && (
              <>
                {" "}for “{searchQuery.trim()}”
              </>
            )}
          </p>

          {filteredCapabilities.length === 0 ? (
            <div className="cap-empty">
              <h3>No matching capabilities found</h3>
              <p>We couldn’t find any security domains matching “{searchQuery}”.</p>
              <button
                type="button"
                className="cap-reset-btn"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
              >
                Reset filters & view all
              </button>
            </div>
          ) : (
            <div className="cap-grid" key={`${selectedCategory}-${searchQuery}`}>
              {filteredCapabilities.map((item) => (
                <article key={item.id} id={item.id} className="cap-card">
                  <div>
                    <div className="cap-card-top">
                      <span className="cap-cat" data-cat={item.category}>{item.categoryLabel}</span>
                      <span className="cap-method">{item.methodology.split("·")[0]?.trim()}</span>
                    </div>

                    <h3>
                      <Link href={`/services/${item.id}`} className="cap-title-link">{item.title}</Link>
                    </h3>
                    <p className="cap-headline">{item.headline}</p>
                    <p className="cap-desc">{item.description}</p>

                    <div className="cap-tags" aria-label="Standards and frameworks">
                      {item.standards.map((std) => (
                        <span key={std}>{std}</span>
                      ))}
                    </div>

                    <div className="cap-deliverables">
                      <span>Key deliverables:</span>
                      <ul>
                        {item.deliverables.map((deliverable) => (
                          <li key={deliverable}>{deliverable}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="cap-card-footer">
                    <button type="button" className="cap-scope-btn" onClick={() => openQuote(item.serviceValue)}>
                      Scope this domain ↗
                    </button>
                    <span style={{ display: "inline-flex", gap: "16px" }}>
                      <Link href={`/services/${item.id}`} className="cap-cve-link">Full details →</Link>
                      <Link href="/research" className="cap-cve-link">CVEs →</Link>
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Scoping CTA */}
      <section className="page-cta-band">
        <div className="site-container">
          <span className="research-eyebrow">Direct access to principal researchers</span>
          <h2>Custom Scope for Regulated & High-Stakes Environments</h2>
          <p>
            Whether you need a one-off VAPT assessment for compliance, an ongoing Red Team adversary emulation, or
            deep-dive zero-day vulnerability research on custom binary protocols — we tailor each engagement directly
            to your threat model and timeline.
          </p>
          <div className="page-cta-actions">
            <button type="button" className="hero-cta" onClick={() => openQuote("vapt")} aria-haspopup="dialog">
              Schedule free scoping call <span aria-hidden="true">↗</span>
            </button>
            <Link href="/research" className="gateway-quote-btn">Inspect research track record & CVEs →</Link>
          </div>
        </div>
      </section>
    </>
  );
}

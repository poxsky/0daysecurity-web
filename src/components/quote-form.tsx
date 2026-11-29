"use client";

import { useState, type FormEvent } from "react";
import { services } from "@/lib/services";
import { siteConfig } from "@/lib/site-config";

/**
 * The quote request form, shared by the quote dialog and the contact page.
 * Posts to /api/quotes and shows the request reference on success.
 * `idPrefix` keeps input ids unique when the dialog and a page form coexist.
 */
export function QuoteForm({
  service,
  idPrefix = "quote",
  onDone,
  doneLabel = "Back to the site",
}: {
  service: string;
  idPrefix?: string;
  onDone?: () => void;
  doneLabel?: string;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");
  const [formKey, setFormKey] = useState(0);

  const id = (name: string) => `${idPrefix}-${name}`;

  async function submitQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = new FormData(event.currentTarget);
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(form.entries())),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Your request could not be saved. Please try again.");
      setReference(result.reference);
      setStatus("success");
    } catch (err) {
      setError(
        err instanceof Error && err.name !== "TimeoutError"
          ? err.message
          : "The connection timed out. Please try again or contact us directly.",
      );
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="quote-success" role="status">
        <span className="success-icon" aria-hidden="true">
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="m8 16 5 5 11-11" /><circle cx="16" cy="16" r="14" />
          </svg>
        </span>
        <p>Thank you for sharing your project. Your scoping request has been saved.</p>
        <div className="request-reference"><span>Your reference</span><strong>{reference}</strong></div>
        <p className="success-note">
          Keep this reference for your enquiry. You can also reach us directly at{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>
        {onDone ? (
          <button type="button" className="submit-quote" onClick={onDone}>{doneLabel} <span aria-hidden="true">↗</span></button>
        ) : (
          <button
            type="button"
            className="submit-quote"
            onClick={() => {
              setStatus("idle");
              setReference("");
              setFormKey((key) => key + 1);
            }}
          >
            Send another request <span aria-hidden="true">↗</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <form key={formKey} onSubmit={submitQuote} className="quote-form">
      <fieldset disabled={status === "sending"}>
        <div className="form-row">
          <label htmlFor={id("name")}>Your name <span aria-hidden="true">*</span>
            <input id={id("name")} name="name" placeholder="Full name" autoComplete="name" required minLength={2} maxLength={100} />
          </label>
          <label htmlFor={id("email")}>Work email <span aria-hidden="true">*</span>
            <input id={id("email")} name="email" type="email" placeholder="you@company.com" autoComplete="email" required maxLength={254} />
          </label>
        </div>
        <label htmlFor={id("company")}>Organisation <span className="field-optional">(optional)</span>
          <input id={id("company")} name="company" placeholder="Your organisation" autoComplete="organization" maxLength={200} />
        </label>
        <label htmlFor={id("service")}>How can we help? <span aria-hidden="true">*</span>
          <select id={id("service")} name="service" defaultValue={service} key={service} required>
            {services.map((item) => <option key={item.value} value={item.value}>{item.name}</option>)}
            <option value="not-sure">Not sure yet — let’s talk</option>
          </select>
        </label>
        <label htmlFor={id("message")}>About your project <span aria-hidden="true">*</span>
          <textarea id={id("message")} name="message" rows={4} placeholder="What would you like help with? Share your scope, goals or timeline." required minLength={20} maxLength={5000} aria-describedby={id("message-hint")} />
        </label>
        <p className="form-hint" id={id("message-hint")}>20–5,000 characters. Please don’t include passwords or sensitive information.</p>
        <div className="form-honeypot" aria-hidden="true">
          <label htmlFor={id("website")}>Website<input id={id("website")} name="website" autoComplete="off" tabIndex={-1} /></label>
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button type="submit" className="submit-quote" disabled={status === "sending"}>
          {status === "sending" ? "Sending your request…" : "Request a quote"}
          {status === "sending" ? <span className="button-spinner" aria-hidden="true" /> : <span aria-hidden="true">↗</span>}
        </button>
        <p className="form-privacy">
          Your details are only used to respond to your enquiry.{" "}
          <a href="/privacy" target="_blank" rel="noopener">Privacy notice</a>
        </p>
      </fieldset>
    </form>
  );
}

"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { HackerTerminal } from "@/components/hacker-terminal";
import { QuoteDialog } from "@/components/quote-dialog";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { QuoteContext } from "@/lib/quote-context";
import { useSmoothScroll } from "@/lib/smooth-scroll";
import { useReveal } from "@/lib/use-reveal";

function isTypingTarget(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

/**
 * Shared chrome for every inner page (services, research, privacy…): the same header, footer,
 * quote dialog and terminal as the homepage, plus smooth scrolling and scroll-reveal animations —
 * so the whole site feels like one product. Server pages pass their content in as `children`.
 */
export function InnerShell({ children }: { children: ReactNode }) {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteService, setQuoteService] = useState("vapt");
  const [terminalOpen, setTerminalOpen] = useState(false);

  useSmoothScroll();
  useReveal();

  const openQuote = useCallback((service = "vapt") => {
    setQuoteService(service);
    setTerminalOpen(false);
    setQuoteOpen(true);
  }, []);

  // Same hidden-terminal shortcut as the homepage: press ` anywhere outside a form field.
  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "`" || event.ctrlKey || event.metaKey || event.altKey) return;
      if (isTypingTarget(event.target) || document.querySelector("dialog[open]")) return;
      event.preventDefault();
      setTerminalOpen(true);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <QuoteContext.Provider value={openQuote}>
      <div id="top">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader onQuote={() => openQuote()} />
        <main id="main-content" className="inner-main">{children}</main>
        <SiteFooter onQuote={() => openQuote()} onTerminal={() => setTerminalOpen(true)} />
        <QuoteDialog open={quoteOpen} service={quoteService} onClose={() => setQuoteOpen(false)} />
        <HackerTerminal open={terminalOpen} onClose={() => setTerminalOpen(false)} onQuote={() => openQuote()} />
      </div>
    </QuoteContext.Provider>
  );
}

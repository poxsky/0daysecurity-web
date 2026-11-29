"use client";

import { useEffect, useRef } from "react";
import { QuoteForm } from "@/components/quote-form";
import { siteConfig } from "@/lib/site-config";

type QuoteDialogProps = {
  open: boolean;
  service: string;
  onClose: () => void;
};

export function QuoteDialog({ open, service, onClose }: QuoteDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="quote-dialog"
      aria-labelledby="quote-dialog-title"
      data-lenis-prevent
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="quote-dialog-inner">
        <button className="dialog-close" type="button" onClick={onClose} aria-label="Close quote request">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
        <p className="dialog-eyebrow">{siteConfig.name.toUpperCase()} / LET’S TALK</p>
        <h2 id="quote-dialog-title">Get a quote.</h2>
        <p className="dialog-intro">Free scoping. Clear next steps.<br />Tell us what you need — testing, audits, compliance or advisory.</p>
        {/* Remounted each time the dialog opens, so every open starts from a clean form. */}
        <QuoteForm key={open ? "open" : "closed"} service={service} onDone={onClose} />
      </div>
    </dialog>
  );
}

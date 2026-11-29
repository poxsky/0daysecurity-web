"use client";

import type { ReactNode } from "react";
import { useQuote } from "@/lib/quote-context";

/** Button that opens the shared quote dialog. Must be rendered inside <InnerShell>. */
export function QuoteButton({
  service = "vapt",
  className,
  children,
}: {
  service?: string;
  className?: string;
  children: ReactNode;
}) {
  const openQuote = useQuote();
  return (
    <button type="button" className={className} onClick={() => openQuote(service)} aria-haspopup="dialog">
      {children}
    </button>
  );
}

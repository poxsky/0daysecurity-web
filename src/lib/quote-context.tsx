"use client";

import { createContext, useContext } from "react";

/** Opens the shared quote dialog, optionally pre-selecting a service (a value from services.ts). */
export type OpenQuote = (service?: string) => void;

export const QuoteContext = createContext<OpenQuote | null>(null);

export function useQuote(): OpenQuote {
  const openQuote = useContext(QuoteContext);
  if (!openQuote) throw new Error("useQuote must be used inside <InnerShell> or <SecuritySite>");
  return openQuote;
}

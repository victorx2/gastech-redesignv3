"use client";

import { LangProvider } from "@/context/LangContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return <LangProvider>{children}</LangProvider>;
}

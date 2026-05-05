"use client";

import { pricingCopy } from "@/content/site";
import { useLang } from "@/context/LangContext";

export function Pricing() {
  const { locale, t } = useLang();
  const copy = pricingCopy[locale];

  return (
    <section id="precios" className="scroll-mt-24 border-b border-gt-warm-200 bg-gradient-to-b from-gt-warm-50 to-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <h2 className="font-display text-3xl font-semibold text-gt-teal-950">{copy.title}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-gt-muted">{copy.body}</p>
        <p className="mx-auto mt-3 max-w-xl text-sm text-gt-muted/90">{copy.note}</p>
        <a
          href="#contacto"
          className="mt-8 inline-flex items-center justify-center rounded-xl bg-gt-amber-500 px-8 py-3 text-sm font-semibold text-gt-teal-950 shadow-lg shadow-gt-amber-500/25 transition hover:bg-gt-amber-400"
        >
          {t.cta.quote}
        </a>
      </div>
    </section>
  );
}

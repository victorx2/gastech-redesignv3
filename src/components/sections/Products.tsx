"use client";

import { products } from "@/content/site";
import { useLang } from "@/context/LangContext";

export function Products() {
  const { locale, t } = useLang();
  const copy = products[locale];

  return (
    <section id="productos" className="scroll-mt-24 border-b border-gt-warm-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="font-display text-3xl font-semibold text-gt-teal-950">{copy.title}</h2>
        <p className="mt-4 max-w-2xl text-gt-muted">{copy.intro}</p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {copy.items.map((p) => (
            <article
              key={p.id}
              className="flex flex-col rounded-2xl border border-gt-warm-200 bg-gradient-to-br from-white to-gt-warm-50/80 p-6"
            >
              <h3 className="font-display text-xl font-semibold text-gt-teal-900">{p.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-gt-muted">{p.short}</p>
              <details className="mt-4 group">
                <summary className="cursor-pointer list-none text-sm font-semibold text-gt-amber-700 marker:content-none [&::-webkit-details-marker]:hidden">
                  <span className="inline-flex items-center gap-1 border-b border-dashed border-gt-amber-600/50 pb-0.5">
                    {t.cta.more}
                    <span className="text-xs transition group-open:rotate-180">▼</span>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-gt-ink">{p.detail}</p>
              </details>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

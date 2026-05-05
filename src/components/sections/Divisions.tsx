"use client";

import { divisions } from "@/content/site";
import { useLang } from "@/context/LangContext";
import { cn } from "@/lib/cn";

export function Divisions() {
  const { locale } = useLang();
  const copy = divisions[locale];

  return (
    <section id="divisiones" className="scroll-mt-24 border-b border-gt-warm-200 bg-gt-warm-50 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="font-display text-3xl font-semibold text-gt-teal-950">{copy.title}</h2>
        <p className="mt-4 max-w-2xl text-gt-muted">{copy.intro}</p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {copy.cards.map((card, idx) => (
            <article
              key={card.id}
              id={`division-${card.id}`}
              className={cn(
                "flex flex-col rounded-2xl border border-gt-warm-200 bg-white p-6 shadow-sm transition hover:shadow-md",
                idx % 2 === 1 && "sm:translate-y-2",
              )}
            >
              <h3 className="font-display text-xl font-semibold text-gt-teal-900">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-gt-muted">{card.summary}</p>

              <details className="mt-5 group rounded-xl border border-gt-warm-100 bg-gt-warm-50/50">
                <summary className="cursor-pointer list-none px-4 py-3 text-sm font-semibold text-gt-teal-800 marker:content-none [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center justify-between gap-2">
                    {locale === "es" ? "Ver alcance" : "Scope"}
                    <span className="text-gt-amber-600 transition group-open:rotate-180">▼</span>
                  </span>
                </summary>
                <ul className="space-y-2 border-t border-gt-warm-100 px-4 py-3 text-sm text-gt-ink">
                  {card.items.map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gt-teal-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </details>

              <a
                href={`#division-${card.id}`}
                className="mt-4 inline-flex text-xs font-semibold uppercase tracking-wide text-gt-teal-700 hover:text-gt-teal-900"
              >
                {locale === "es" ? "Anclar sección" : "Anchor section"}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

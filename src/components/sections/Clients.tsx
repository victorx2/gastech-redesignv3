"use client";

import { clientsCopy } from "@/content/site";
import { useLang } from "@/context/LangContext";

export function Clients() {
  const { locale } = useLang();
  const copy = clientsCopy[locale];

  return (
    <section id="clientes" className="scroll-mt-24 border-b border-gt-warm-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="font-display text-3xl font-semibold text-gt-teal-950">{copy.title}</h2>
        <p className="mt-4 max-w-2xl text-gt-muted">{copy.intro}</p>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {copy.placeholders.map((label) => (
            <div
              key={label}
              className="flex aspect-[5/3] items-center justify-center rounded-2xl border border-dashed border-gt-warm-200 bg-gt-warm-50 text-sm font-medium text-gt-muted"
            >
              {label}
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-gt-warm-200 bg-gt-warm-50/80 p-6 text-center text-sm text-gt-muted">
          {locale === "es"
            ? "Espacio reservado para logos y testimonios — próxima iteración."
            : "Reserved for logos and testimonials — upcoming iteration."}
        </div>
      </div>
    </section>
  );
}

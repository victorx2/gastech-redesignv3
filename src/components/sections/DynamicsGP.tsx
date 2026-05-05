"use client";

import { dynamicsModules } from "@/content/site";
import { useLang } from "@/context/LangContext";

export function DynamicsGP() {
  const { locale } = useLang();
  const copy = dynamicsModules[locale];

  return (
    <section id="dynamics-gp" className="scroll-mt-24 border-b border-gt-warm-200 bg-gt-warm-50 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-semibold text-gt-teal-950">{copy.title}</h2>
          <p className="mt-4 rounded-2xl border border-gt-teal-800/15 bg-white/80 p-5 text-sm leading-relaxed text-gt-muted shadow-sm">
            {copy.partnerBlurb}
          </p>
        </div>

        <div className="mt-10 space-y-2">
          {copy.modules.map((m) => (
            <details
              key={m.code}
              className="group rounded-xl border border-gt-warm-200 bg-white open:border-gt-teal-700/25 open:shadow-md"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="font-display text-base font-semibold text-gt-teal-900">{m.code}</span>
                <span className="text-gt-amber-600 transition group-open:rotate-180">▼</span>
              </summary>
              <div className="border-t border-gt-warm-100 px-4 py-3 text-sm leading-relaxed text-gt-muted">
                {m.body}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { aboutCopy } from "@/content/site";
import { useLang } from "@/context/LangContext";

export function About() {
  const { locale } = useLang();
  const copy = aboutCopy[locale];

  return (
    <section id="nosotros" className="scroll-mt-24 border-b border-gt-warm-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="font-display text-3xl font-semibold text-gt-teal-950">{copy.title}</h2>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gt-muted">{copy.lead}</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-3">
          {copy.bullets.map((b, i) => (
            <li
              key={i}
              className="rounded-2xl border border-gt-warm-200 bg-gt-warm-50/80 p-5 text-sm leading-relaxed text-gt-ink"
            >
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-gt-amber-500 align-middle" />
              {b}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

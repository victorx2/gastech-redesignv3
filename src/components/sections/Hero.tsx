"use client";

import { heroCopy } from "@/content/site";
import { useLang } from "@/context/LangContext";

function DashboardArt() {
  return (
    <div className="dashboard-art relative aspect-[4/3] w-full overflow-hidden rounded-2xl p-4 sm:p-6">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-gt-amber-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-gt-warm-200" />
          <span className="h-2.5 w-2.5 rounded-full bg-gt-warm-200" />
        </div>
        <div className="h-2 w-24 rounded-full bg-gt-warm-100" />
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div className="col-span-2 space-y-3">
          <div className="grid grid-cols-3 gap-2">
            {[72, 45, 88].map((n, i) => (
              <div
                key={i}
                className="rounded-lg border border-gt-warm-100 bg-gradient-to-br from-white to-gt-warm-50 p-3 shadow-sm"
              >
                <div className="mb-2 h-1.5 w-8 rounded-full bg-gt-teal-700/30" />
                <p className="font-display text-xl font-semibold text-gt-teal-900">{n}%</p>
                <p className="mt-1 h-1 w-full rounded bg-gt-warm-100" />
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-gt-warm-100 bg-white/90 p-3 shadow-inner">
            <div className="mb-2 flex items-end gap-1">
              {[40, 55, 35, 70, 50, 65, 45].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-gt-teal-800 to-gt-teal-600 opacity-90"
                  style={{ height: `${h}px` }}
                />
              ))}
            </div>
            <div className="flex justify-between text-[10px] font-medium uppercase tracking-wide text-gt-muted">
              <span>GL</span>
              <span>IV</span>
              <span>PM</span>
              <span>RM</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex-1 rounded-xl border border-dashed border-gt-teal-700/25 bg-gt-warm-50/80 p-2">
            <div className="mb-2 h-1 w-10 rounded-full bg-gt-amber-500/70" />
            <div className="space-y-1.5">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-1.5 rounded bg-gt-warm-200" />
              ))}
            </div>
          </div>
          <div className="rounded-xl bg-gradient-to-br from-gt-teal-900 to-gt-teal-700 p-3 text-white shadow-lg">
            <p className="text-[10px] font-medium uppercase tracking-wider text-white/80">GP</p>
            <p className="font-display text-lg font-semibold">Dynamics</p>
          </div>
        </div>
      </div>
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gt-amber-400/20 blur-2xl"
        aria-hidden
      />
    </div>
  );
}

export function Hero() {
  const { locale, t } = useLang();
  const copy = heroCopy[locale];

  return (
    <section id="inicio" className="hero-grid-bg scroll-mt-24 border-b border-gt-warm-200/60">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:gap-14">
        <div>
          <p className="mb-3 inline-flex items-center rounded-full border border-gt-teal-700/20 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gt-teal-800">
            ERP · Consultoría · Venezuela
          </p>
          <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-gt-teal-950 sm:text-5xl">
            {copy.headline}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-gt-muted">{copy.sub}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contacto"
              className="inline-flex items-center justify-center rounded-xl bg-gt-teal-800 px-6 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-gt-teal-900/15 transition hover:bg-gt-teal-900"
            >
              {t.cta.speak}
            </a>
            <a
              href="#productos"
              className="inline-flex items-center justify-center rounded-xl border border-gt-teal-800/30 bg-white px-6 py-3 text-center text-sm font-semibold text-gt-teal-900 transition hover:border-gt-amber-500/60 hover:bg-gt-warm-50"
            >
              {t.cta.viewProducts}
            </a>
          </div>
        </div>
        <DashboardArt />
      </div>
    </section>
  );
}

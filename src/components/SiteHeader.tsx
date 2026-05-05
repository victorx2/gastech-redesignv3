"use client";

import Link from "next/link";
import { useState } from "react";
import { useLang } from "@/context/LangContext";
import { company } from "@/content/site";
import { cn, telHref } from "@/lib/cn";

const nav = [
  { href: "#inicio", key: "inicio" as const },
  { href: "#divisiones", key: "servicios" as const },
  { href: "#productos", key: "productos" as const },
  { href: "#dynamics-gp", key: "gp" as const },
  { href: "#clientes", key: "clientes" as const },
  { href: "#contacto", key: "contacto" as const },
];

export function SiteHeader() {
  const { locale, setLocale, t } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <header className="glass-header sticky top-0 z-50 border-b border-gt-warm-200/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/#inicio"
          className="font-display text-lg font-semibold tracking-tight text-gt-teal-950"
        >
          {t.brand}
        </Link>

        <a
          href={telHref(company.phones[0])}
          className="hidden font-semibold text-gt-teal-800 sm:inline-flex items-center gap-1.5 text-sm"
        >
          <span className="text-gt-amber-600" aria-hidden>
            ●
          </span>
          {company.phonePrimaryDisplay}
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {nav.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className="rounded-md px-2.5 py-1.5 text-sm font-medium text-gt-muted transition hover:bg-gt-warm-100 hover:text-gt-teal-900"
            >
              {t.nav[item.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="rounded-md border border-gt-warm-200 bg-white px-2 py-1 text-xs font-semibold text-gt-teal-900 shadow-sm transition hover:border-gt-teal-700/40"
            onClick={() => setLocale(locale === "es" ? "en" : "es")}
            aria-label={locale === "es" ? "Switch to English" : "Cambiar a español"}
          >
            {t.langSwitch}
          </button>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md border border-gt-warm-200 bg-white p-2 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">Menú</span>
            <span className="flex flex-col gap-1.5" aria-hidden>
              <span
                className={cn(
                  "block h-0.5 w-5 origin-center rounded bg-gt-teal-900 transition",
                  open && "translate-y-2 rotate-45",
                )}
              />
              <span
                className={cn("block h-0.5 w-5 rounded bg-gt-teal-900 transition", open && "opacity-0")}
              />
              <span
                className={cn(
                  "block h-0.5 w-5 origin-center rounded bg-gt-teal-900 transition",
                  open && "-translate-y-2 -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          "border-t border-gt-warm-200 bg-gt-warm-50/95 lg:hidden",
          open ? "block" : "hidden",
        )}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6">
          <a
            href={telHref(company.phones[0])}
            className="py-2 text-sm font-semibold text-gt-teal-800"
          >
            {company.phonePrimaryDisplay}
          </a>
          {nav.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className="rounded-md px-2 py-2 text-sm font-medium text-gt-muted hover:bg-gt-warm-100"
              onClick={() => setOpen(false)}
            >
              {t.nav[item.key]}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}

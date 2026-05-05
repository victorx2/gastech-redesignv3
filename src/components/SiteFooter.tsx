"use client";

import Link from "next/link";
import { company } from "@/content/site";
import { useLang } from "@/context/LangContext";

export function SiteFooter() {
  const { t } = useLang();
  const rights = t.footer.rights;

  return (
    <footer className="border-t border-gt-warm-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <p className="max-w-3xl text-center font-display text-lg font-medium leading-relaxed text-gt-teal-900 sm:text-left">
          {company.tagline}
        </p>
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-gt-warm-100 pt-8 sm:flex-row">
          <p className="text-sm text-gt-muted">
            © {new Date().getFullYear()} {company.name.toLowerCase()}. {rights}
          </p>
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
            <a href="#inicio" className="text-gt-teal-800 hover:text-gt-teal-950">
              {t.nav.inicio}
            </a>
            <a href="#divisiones" className="text-gt-teal-800 hover:text-gt-teal-950">
              {t.nav.servicios}
            </a>
            <a href="#contacto" className="text-gt-teal-800 hover:text-gt-teal-950">
              {t.nav.contacto}
            </a>
            <Link href="/blog" className="text-gt-teal-800 hover:text-gt-teal-950">
              {t.footer.blog}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

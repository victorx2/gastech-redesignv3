"use client";

import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { thanksPage } from "@/content/site";
import { useLang } from "@/context/LangContext";

export default function ThanksPage() {
  const { locale } = useLang();
  const copy = thanksPage[locale];

  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-4xl font-semibold text-gt-teal-950">{copy.title}</h1>
        <p className="mt-4 max-w-lg text-gt-muted">{copy.body}</p>
        <Link
          href="/#inicio"
          className="mt-8 rounded-xl bg-gt-teal-800 px-6 py-3 text-sm font-semibold text-white hover:bg-gt-teal-900"
        >
          {copy.back}
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}

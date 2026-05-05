"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { company, contactCopy } from "@/content/site";
import { useLang } from "@/context/LangContext";
import { telHref } from "@/lib/cn";

export function Contact() {
  const { locale, t } = useLang();
  const copy = contactCopy[locale];
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      subject: String(fd.get("subject") ?? ""),
      message: String(fd.get("message") ?? ""),
    };

    const mailto = `mailto:${company.email}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(
      `${payload.message}\n\n— ${payload.name} (${payload.email})`,
    )}`;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        router.push("/gracias");
        return;
      }
      setStatus("error");
    } catch {
      window.location.href = mailto;
    }
  }

  return (
    <section id="contacto" className="scroll-mt-24 bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <h2 className="font-display text-3xl font-semibold text-gt-teal-950">{copy.title}</h2>
          <p className="mt-3 text-gt-muted">{copy.intro}</p>

          <aside className="mt-8 space-y-4 rounded-2xl border border-gt-warm-200 bg-gt-warm-50 p-6 text-sm">
            <div>
              <p className="font-semibold text-gt-teal-900">
                {locale === "es" ? "Ubicación" : "Location"}
              </p>
              <p className="mt-1 text-gt-muted">{company.address}</p>
            </div>
            <div>
              <p className="font-semibold text-gt-teal-900">
                {locale === "es" ? "Teléfonos" : "Phones"}
              </p>
              <ul className="mt-1 space-y-1">
                {company.phones.map((ph) => (
                  <li key={ph}>
                    <a className="text-gt-teal-800 hover:underline" href={telHref(ph)}>
                      {ph}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-semibold text-gt-teal-900">Email</p>
              <a className="text-gt-teal-800 hover:underline" href={`mailto:${company.email}`}>
                {company.email}
              </a>
            </div>
            <div>
              <p className="font-semibold text-gt-teal-900">
                {locale === "es" ? "Horario" : "Hours"}
              </p>
              <p className="mt-1 text-gt-muted">{company.hours}</p>
            </div>
          </aside>
        </div>

        <div className="lg:col-span-3">
          <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-gt-warm-200 bg-gt-warm-50/50 p-6 sm:p-8">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gt-teal-900">
                {copy.labels.name}
              </label>
              <input
                id="name"
                name="name"
                required
                autoComplete="name"
                className="mt-1 w-full rounded-lg border border-gt-warm-200 bg-white px-3 py-2 text-sm outline-none ring-gt-teal-700 focus:ring-2"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gt-teal-900">
                {copy.labels.email}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className="mt-1 w-full rounded-lg border border-gt-warm-200 bg-white px-3 py-2 text-sm outline-none ring-gt-teal-700 focus:ring-2"
              />
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gt-teal-900">
                {copy.labels.subject}
              </label>
              <input
                id="subject"
                name="subject"
                required
                className="mt-1 w-full rounded-lg border border-gt-warm-200 bg-white px-3 py-2 text-sm outline-none ring-gt-teal-700 focus:ring-2"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gt-teal-900">
                {copy.labels.message}
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="mt-1 w-full rounded-lg border border-gt-warm-200 bg-white px-3 py-2 text-sm outline-none ring-gt-teal-700 focus:ring-2"
              />
            </div>
            <p className="text-xs text-gt-muted">{copy.privacy}</p>
            {status === "error" && (
              <p className="text-sm text-red-700" role="alert">
                {locale === "es"
                  ? "No se pudo enviar por el servidor. Use el enlace de correo o intente de nuevo."
                  : "Could not send via server. Use email or try again."}
              </p>
            )}
            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full rounded-xl bg-gt-teal-800 py-3 text-sm font-semibold text-white transition hover:bg-gt-teal-900 disabled:opacity-60 sm:w-auto sm:px-8"
            >
              {status === "loading" ? t.cta.sending : t.cta.send}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

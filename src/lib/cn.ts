export function cn(...parts: (string | false | undefined | null)[]) {
  return parts.filter(Boolean).join(" ");
}

/** Dígitos solamente para `href="tel:..."` (E.164 sin + opcional en algunos clientes). */
export function telHref(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return `tel:${digits}`;
}

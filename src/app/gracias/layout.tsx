import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gracias",
  description: "Mensaje recibido — Gastechca",
};

export default function GraciasLayout({ children }: { children: React.ReactNode }) {
  return children;
}

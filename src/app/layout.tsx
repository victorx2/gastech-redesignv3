import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Gastechca | Microsoft Dynamics GP y soluciones empresariales",
    template: "%s | Gastechca",
  },
  description:
    "Consultoría e implementación de Microsoft Dynamics GP, desarrollo, infraestructura y consultoría financiera. Cagua, Aragua, Venezuela.",
  metadataBase: new URL("https://gastechca.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${dmSans.variable} ${fraunces.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans text-gt-ink">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { About } from "@/components/sections/About";
import { Clients } from "@/components/sections/Clients";
import { Contact } from "@/components/sections/Contact";
import { Divisions } from "@/components/sections/Divisions";
import { DynamicsGP } from "@/components/sections/DynamicsGP";
import { Hero } from "@/components/sections/Hero";
import { Pricing } from "@/components/sections/Pricing";
import { Products } from "@/components/sections/Products";
import { TrustStrip } from "@/components/sections/TrustStrip";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <TrustStrip />
        <About />
        <Divisions />
        <Products />
        <DynamicsGP />
        <Clients />
        <Pricing />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}

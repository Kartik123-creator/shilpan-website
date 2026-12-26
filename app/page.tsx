import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Products from "@/components/Products";
import Stats from "@/components/Stats";
import Applications from "@/components/Applications";
import Cta from "@/components/Cta";
import Gallery from "@/components/Gallery";
import JsonLd from "@/components/JsonLd";
import { webPage } from "@/lib/webpage";

export const metadata: Metadata = {
  title: { absolute: "Copper Winding Wire Manufacturer in Gujarat | Shilpan" },
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <JsonLd data={webPage("/", "Copper Winding Wire Manufacturer in Gujarat | Shilpan", "Insulated copper winding wires for pumps and motors from Dahegam, Gandhinagar, Gujarat.")} />
      <Hero />
      <Marquee />
      <About />
      <Products />
      <Stats />
      <Gallery />
      <Applications />
      <Cta />
    </>
  );
}

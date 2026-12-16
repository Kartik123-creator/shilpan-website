import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Products from "@/components/Products";
import Stats from "@/components/Stats";
import Applications from "@/components/Applications";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: { absolute: "Copper Winding Wire Manufacturer in Gujarat | Shilpan" },
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Products />
      <Stats />
      <Applications />
      <Cta />
    </>
  );
}

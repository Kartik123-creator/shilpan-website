import Gallery from "@/components/Gallery";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import About from "@/components/About";
import Stats from "@/components/Stats";
import Process from "@/components/Process";
import Brand from "@/components/Brand";
import Cta from "@/components/Cta";
import JsonLd from "@/components/JsonLd";
import { OG_IMAGE } from "@/lib/og";
import { breadcrumb } from "@/lib/breadcrumb";
import { webPage } from "@/lib/webpage";

export const metadata: Metadata = {
  title: "About Us",
  description: "About Shilpan Wire & Cable, a copper winding wire manufacturer at Vibrant Eureka Industrial Park (Zak), Dahegam, Gandhinagar. Our process, quality and brand.",
  alternates: { canonical: "/about/" },
  openGraph: { url: "/about/", title: "About Shilpan Wire & Cable", images: [OG_IMAGE] },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={webPage("/about/", "About Shilpan Wire & Cable", "Copper winding wire manufacturer at Vibrant Eureka Industrial Park (Zak), Dahegam, Gandhinagar.")} />
      <JsonLd data={breadcrumb("About", "/about/")} />
      <PageHero crumb="About" title="Built on Pure Copper" text="Who we are, how every coil is made, and the brand that carries it." />
      <About />
      <Gallery />
      <Stats />
      <Process />
      <Brand />
      <Cta />
    </>
  );
}

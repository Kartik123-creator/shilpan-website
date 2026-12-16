import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Products from "@/components/Products";
import Features from "@/components/Features";
import Applications from "@/components/Applications";
import Cta from "@/components/Cta";
import JsonLd from "@/components/JsonLd";
import { breadcrumb } from "@/lib/breadcrumb";

export const metadata: Metadata = {
  title: "Products & Services – Copper Winding Wires",
  description: "Insulated copper winding wire, submersible pump winding wire and custom sizes. Polyester insulation, heat resistant up to 125°C. Shilpan Wire & Cable, Gujarat.",
  alternates: { canonical: "/services" },
  openGraph: { url: "/services", title: "Shilpan Wire & Cable – Products & Services" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumb("Services", "/services")} />
      <PageHero crumb="Services" title="Winding Wire for Every Motor" text="Insulated copper winding wires for pumps, motors, transformers and rewinding workshops." />
      <Products />
      <Features />
      <Applications />
      <Cta />
    </>
  );
}

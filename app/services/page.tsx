import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Products from "@/components/Products";
import ComingSoon from "@/components/ComingSoon";
import Features from "@/components/Features";
import Applications from "@/components/Applications";
import Cta from "@/components/Cta";
import JsonLd from "@/components/JsonLd";
import { OG_IMAGE } from "@/lib/og";
import { breadcrumb } from "@/lib/breadcrumb";
import { webPage } from "@/lib/webpage";

export const metadata: Metadata = {
  title: { absolute: "Copper Winding Wire Products & Services | Shilpan" },
  description: "Insulated copper winding wire, submersible pump winding wire and custom sizes from Gujarat. Polyester insulation, heat resistant up to 125°C.",
  alternates: { canonical: "/services/" },
  openGraph: { url: "/services/", title: "Shilpan Wire & Cable – Products & Services", images: [OG_IMAGE] },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={webPage("/services/", "Copper Winding Wire Products", "Insulated copper winding wire, submersible pump winding wire and custom sizes.")} />
      <JsonLd data={breadcrumb("Services", "/services/")} />
      <PageHero crumb="Services" title="Winding Wire for Every Motor" text="Insulated copper winding wires for pumps, motors, transformers and rewinding workshops." />
      <Products />
      <ComingSoon />
      <Features />
      <Applications />
      <Cta />
    </>
  );
}

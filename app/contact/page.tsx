import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { OG_IMAGE } from "@/lib/og";
import { breadcrumb } from "@/lib/breadcrumb";
import { webPage } from "@/lib/webpage";
import { FAQS, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us – Get a Quote",
  description: "Get a copper winding wire quote from Shilpan Wire & Cable. Call +91 99251 95506 or +91 97240 55318, or visit us at Dahegam, Gandhinagar.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: "Contact Shilpan Wire & Cable", images: [OG_IMAGE] },
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE_URL}/contact#faq`,
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={webPage("/contact", "Contact Shilpan Wire & Cable", "Phone, email, WhatsApp and factory address for copper winding wire quotes.")} />
      <JsonLd data={breadcrumb("Contact", "/contact")} />
      <JsonLd data={faqLd} />
      <PageHero crumb="Contact" title="Let's Talk Winding Wire" text="Call, email, WhatsApp or visit our factory in Dahegam. We reply fast." />
      <Contact />
      <Faq />
    </>
  );
}

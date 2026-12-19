import type { Metadata, Viewport } from "next";
import "@fontsource/libre-baskerville/400.css";
import "@fontsource/libre-baskerville/700.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700-italic.css";
import "@fontsource/tinos/700.css";
import "./globals.css";
import { SITE_URL, BUSINESS } from "@/lib/site";
import SvgDefs from "@/components/SvgDefs";
import Overlays from "@/components/Overlays";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Floating from "@/components/Floating";
import GlobalEffects from "@/components/GlobalEffects";

const title = "Copper Winding Wire Manufacturer in Gujarat | Shilpan";
const description =
  "Shilpan Wire & Cable makes insulated copper winding wires for pumps and motors in Dahegam, Gandhinagar. Pure copper, heat resistant up to 125°C.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | Shilpan Wire & Cable" },
  description,
  keywords: [
    "copper winding wire", "insulated copper winding wire", "winding wire manufacturer Gujarat",
    "submersible pump winding wire", "motor winding wire", "copper winding wire Gandhinagar",
    "Shilpan Wire and Cable", "Dahegam",
  ],
  authors: [{ name: BUSINESS.name }],
  alternates: { canonical: "/", languages: { "en-IN": "/", "x-default": "/" } },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    type: "website", url: "/", siteName: BUSINESS.name, locale: "en_IN",
    title: "Shilpan Wire & Cable – Insulated Copper Winding Wires, Gujarat",
    description: "Pure copper winding wires with polyester insulation, heat resistant up to 125°C. Made in Dahegam, Gandhinagar.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shilpan Wire & Cable – Insulated Copper Winding Wires",
    description: "Pure copper winding wires, heat resistant up to 125°C. Dahegam, Gandhinagar, Gujarat.",
  },
  icons: {
    icon: [{ url: "/logo-mark.svg", type: "image/svg+xml" }, { url: "/favicon-32.png", sizes: "32x32", type: "image/png" }],
    apple: "/apple-touch-icon.png",
  },
  other: { "geo.region": "IN-GJ", "geo.placename": "Dahegam, Gandhinagar", "format-detection": "telephone=yes" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0e1a3a" },
    { media: "(prefers-color-scheme: dark)", color: "#070d1f" },
  ],
};

const U = SITE_URL + "/";
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization", "@id": `${U}#organization`, name: BUSINESS.name, alternateName: "Shilpan Winding",
      url: U, logo: `${U}logo.png`, image: `${U}og-image.jpg`, slogan: BUSINESS.tagline, email: BUSINESS.email,
      founder: { "@type": "Person", name: BUSINESS.founder.name, jobTitle: BUSINESS.founder.title },
      foundingDate: "2025",
      contactPoint: BUSINESS.phones.map((p) => ({
        "@type": "ContactPoint", telephone: p.tel, contactType: "sales", name: p.name, areaServed: "IN", availableLanguage: ["en", "gu", "hi"],
      })),
    },
    {
      "@type": "LocalBusiness", "@id": `${U}#business`, name: BUSINESS.name,
      description: "Manufacturer of insulated copper winding wires for submersible pumps, electric motors and transformers.",
      url: U, image: `${U}og-image.jpg`, logo: `${U}logo.png`, telephone: BUSINESS.phones[0].tel, email: BUSINESS.email,
      address: { "@type": "PostalAddress", ...BUSINESS.address },
      hasMap: "https://www.google.com/maps/search/?api=1&query=Zak%2C+Gujarat+382330",
      geo: { "@type": "GeoCoordinates", latitude: 23.0989, longitude: 72.7474 },
      parentOrganization: { "@id": `${U}#organization` },
      knowsAbout: ["Copper winding wire", "Insulated copper winding wire", "Submersible pump winding wire", "Motor winding wire"],
    },
    { "@type": "WebSite", "@id": `${U}#website`, url: U, name: BUSINESS.name, inLanguage: "en-IN", publisher: { "@id": `${U}#organization` } },
  ],
};

// sets theme + js class before paint (no flash)
const themeScript = `document.documentElement.classList.add('js');try{var t=localStorage.getItem('shilpan-theme');if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='light'}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </head>
      <body>
        <SvgDefs />
        <Overlays />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Floating />
        <GlobalEffects />
      </body>
    </html>
  );
}

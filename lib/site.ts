export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://shilpan-website.vercel.app").replace(/\/$/, "");

export const BUSINESS = {
  name: "Shilpan Wire & Cable",
  tagline: "Powering a Better Tomorrow",
  email: "shilpanwiresandcables@gmail.com",
  phones: [
    { name: "Darshan Patel", tel: "+91-99251-95506" },
    { name: "Smit Darji", tel: "+91-97240-55318" },
  ],
  address: {
    streetAddress: "Plot No. 30, Vibrant Eureka Industrial Park, Zak Kadadra Rd.",
    addressLocality: "Dahegam",
    addressRegion: "Gujarat",
    postalCode: "382330",
    addressCountry: "IN",
  },
};

export const FAQS: { q: string; a: string }[] = [
  { q: "What does Shilpan Wire & Cable manufacture?", a: "We manufacture insulated copper winding wires, used mainly in submersible pumps, electric motors, transformers and rewinding workshops." },
  { q: "What temperature can Shilpan winding wire withstand?", a: "Shilpan insulated copper winding wire offers high temperature resistance up to 125°C." },
  { q: "What insulation is used on the wire?", a: "Our wires use high-resistance polyester insulation, giving excellent insulation resistance and enhanced flexibility for long-term durability." },
  { q: "Is Shilpan wire made from pure copper?", a: "Yes. Every coil is manufactured from special winding-grade pure copper wire." },
  { q: "Where is Shilpan Wire & Cable located?", a: "Our factory is at Plot No. 30, Vibrant Eureka Industrial Park, Zak Kadadra Rd., Dahegam, Gandhinagar – 382330, Gujarat, India." },
  { q: "How can I get a price quote?", a: "Call Darshan Patel on +91 99251 95506 or Smit Darji on +91 97240 55318, email shilpanwiresandcables@gmail.com, or use the quote form on this page to send your wire size and quantity on WhatsApp." },
];

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

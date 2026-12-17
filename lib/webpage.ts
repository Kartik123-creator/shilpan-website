import { SITE_URL } from "./site";

/** WebPage node for one route, linked to the site-wide Organization / WebSite / LocalBusiness nodes. */
export const webPage = (path: string, name: string, description: string) => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}${path}#webpage`,
  url: `${SITE_URL}${path}`,
  name,
  description,
  inLanguage: "en-IN",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#business` },
  primaryImageOfPage: `${SITE_URL}/og-image.jpg`,
});

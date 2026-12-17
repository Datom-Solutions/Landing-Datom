import { useEffect } from "react";
import { EMAIL_ADDRESS } from "../../data/translations";

const SOCIAL = [
  "https://www.linkedin.com/company/datom01",
  "https://www.instagram.com/datom01",
  "https://www.facebook.com/datom01/",
];

/**
 * Injects Organization + WebSite JSON-LD using the current origin.
 * Only verified company information is included.
 */
export function StructuredData() {
  useEffect(() => {
    const origin = window.location.origin;
    const data = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": `${origin}/#organization`,
          name: "Datom",
          url: origin,
          logo: `${origin}/brand/datom-logo.jpeg`,
          email: EMAIL_ADDRESS,
          telephone: "+201016567186",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Alexandria",
            addressCountry: "EG",
          },
          sameAs: SOCIAL,
        },
        {
          "@type": "WebSite",
          "@id": `${origin}/#website`,
          url: origin,
          name: "Datom",
          inLanguage: ["en", "ar"],
          publisher: { "@id": `${origin}/#organization` },
        },
      ],
    };

    let script = document.getElementById("datom-structured-data");
    if (!script) {
      script = document.createElement("script");
      script.id = "datom-structured-data";
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }, []);

  return null;
}

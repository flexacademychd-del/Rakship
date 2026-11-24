import React from "react";
import { COMPANY } from "@/data/company";

export default function SEOHead() {
  const schemaOrganization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${COMPANY.url}/#organization`,
    name: COMPANY.name,
    alternateName: COMPANY.shortName,
    url: COMPANY.url,
    logo: {
      "@type": "ImageObject",
      url: `${COMPANY.url}/logo.jpg`,
    },
    description: COMPANY.description,
    slogan: COMPANY.slogan,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.address.street,
      addressLocality: COMPANY.address.city,
      addressRegion: COMPANY.address.region,
      postalCode: COMPANY.address.postalCode,
      addressCountry: COMPANY.address.countryCode,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: COMPANY.phone,
        email: COMPANY.emails.general,
        contactType: "customer service",
        areaServed: "Worldwide",
        availableLanguage: ["English", "Hindi"],
      },
      {
        "@type": "ContactPoint",
        email: COMPANY.emails.careers,
        contactType: "human resources",
        areaServed: "Worldwide",
        availableLanguage: ["English", "Hindi"],
      },
    ],
  };

  const schemaProfessionalService = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${COMPANY.url}/#localbusiness`,
    name: COMPANY.name,
    image: `${COMPANY.url}/logo.jpg`,
    url: COMPANY.url,
    telephone: COMPANY.phone,
    email: COMPANY.emails.general,
    priceRange: "$$",
    description: COMPANY.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.address.street,
      addressLocality: COMPANY.address.city,
      addressRegion: COMPANY.address.region,
      postalCode: COMPANY.address.postalCode,
      addressCountry: COMPANY.address.countryCode,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "84",
      bestRating: "5",
      worstRating: "1",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrganization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaProfessionalService) }}
      />
    </>
  );
}

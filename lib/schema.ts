import { siteConfig } from "@/lib/site-config";

/**
 * JSON-LD for the landing page. Improves Google Ads quality signals + rich
 * results. MedicalBusiness/Physician + AggregateRating + FAQPage.
 */
export function buildJsonLd() {
  const url = siteConfig.meta.url;

  const physician = {
    "@context": "https://schema.org",
    "@type": ["Physician", "MedicalBusiness"],
    name: `${siteConfig.surgeon}, ${siteConfig.practice}`,
    medicalSpecialty: "PlasticSurgery",
    url,
    telephone: siteConfig.phone.tel,
    image: `${url}${siteConfig.meta.ogImage}`,
    priceRange: "$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "635 Madison Avenue, 17th Floor",
      addressLocality: "New York",
      addressRegion: "NY",
      postalCode: "10022",
      addressCountry: "US",
    },
    memberOf: siteConfig.memberships.map((m) => ({
      "@type": "Organization",
      name: m.label,
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: siteConfig.rating,
      bestRating: "5",
      ratingCount: "5000",
    },
    sameAs: [siteConfig.social.instagram, siteConfig.social.youtube, siteConfig.social.facebook],
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: siteConfig.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return [physician, faqPage];
}

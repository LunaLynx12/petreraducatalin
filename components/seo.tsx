import Script from "next/script";
import { siteConfig } from "@/data/site";
import type { ServiceFaq } from "@/data/services";
import { buildAreaServedSchema } from "@/data/locations";

const PERSON_ID = `${siteConfig.url}/#person`;
const SERVICE_ID = `${siteConfig.url}/#professional-service`;
const WEBSITE_ID = `${siteConfig.url}/#website`;

export function JsonLd({
  data,
}: {
  data: Record<string, unknown> | Record<string, unknown>[];
}) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function buildPersonJsonLd() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: siteConfig.name,
    alternateName: siteConfig.alternateName,
    jobTitle: siteConfig.jobTitle,
    description: siteConfig.description,
    worksFor: {
      "@type": "Organization",
      name: siteConfig.company,
    },
    founderOf: {
      "@type": "Organization",
      name: siteConfig.foundedCompany.name,
      url: siteConfig.foundedCompany.url,
    },
    url: siteConfig.url,
    mainEntityOfPage: WEBSITE_ID,
    email: siteConfig.email,
    image: `${siteConfig.url}/images/Profile.webp`,
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: "eLearnSecurity Certified Penetration Tester (eCPPT)",
        credentialCategory: "Professional Certification",
        recognizedBy: {
          "@type": "Organization",
          name: "INE / eLearnSecurity",
        },
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Penetration Tester Level 1 (PT1)",
        credentialCategory: "Professional Certification",
        recognizedBy: {
          "@type": "Organization",
          name: "TryHackMe",
        },
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Certified Red Team Operator (CRTO)",
        credentialCategory: "Professional Certification",
        recognizedBy: {
          "@type": "Organization",
          name: "Zero-Point Security",
        },
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Burp Suite Certified Practitioner (BSCP)",
        credentialCategory: "Professional Certification",
        recognizedBy: {
          "@type": "Organization",
          name: "PortSwigger",
        },
      },
    ],
    sameAs: [
      siteConfig.social.linkedin,
      siteConfig.social.github,
      siteConfig.social.x,
      siteConfig.social.devto,
      siteConfig.social.reddit,
      siteConfig.social.youtube,
      siteConfig.social.site,
      siteConfig.social.kiwi,
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Universitatea Transilvania din Brașov",
      url: "https://www.unitbv.ro",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Brașov",
        addressCountry: "RO",
      },
    },
    knowsAbout: [
      "Penetration Testing",
      "OWASP",
      "OWASP Top 10",
      "PTES",
      "MITRE ATT&CK",
      "Active Directory Security",
      "Cloud Security",
      "AWS Security",
      "Azure Security",
      "API Security",
      "Web Application Security",
      "AI Security",
      "Red Team Operations",
      "Bug Bounty",
      "NIS2 readiness",
      "Test de penetrare",
      "Testare de securitate",
      "Pret test de penetrare",
      "Ethical Hacking",
    ],
    knowsLanguage: ["ro", "en"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Brașov",
      addressRegion: "Brașov",
      addressCountry: "RO",
    },
    homeLocation: {
      "@type": "Place",
      name: "Brașov, Romania",
      geo: {
        "@type": "GeoCoordinates",
        latitude: 45.6427,
        longitude: 25.5887,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Brașov",
        addressCountry: "RO",
      },
    },
    nationality: {
      "@type": "Country",
      name: "Romania",
    },
  };
}

export function buildProfessionalServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "LocalBusiness"],
    "@id": SERVICE_ID,
    name: "Petre Radu Cătălin - Offensive Security Professional",
    description:
      "Offensive security services from Brașov, Romania: web, API, e-commerce, internal network, Active Directory, cloud, and AI/LLM penetration testing. Provider: Petre Radu Cătălin, Penetration Tester at NTT DATA and founder of Kiwi Defence.",
    url: siteConfig.url,
    email: siteConfig.email,
    image: `${siteConfig.url}/images/og.png`,
    logo: `${siteConfig.url}/images/Profile.webp`,
    provider: { "@id": PERSON_ID },
    areaServed: buildAreaServedSchema(),
    serviceType: [
      "Penetration Testing",
      "Web Application Penetration Testing",
      "API Penetration Testing",
      "E-commerce Penetration Testing",
      "Internal Network Penetration Testing",
      "Active Directory Security Assessment",
      "Cloud Security Testing",
      "AI / LLM Security Testing",
      "Red Team Assessment",
      "NIS2 readiness security testing",
    ],
    knowsAbout: [
      "OWASP Top 10",
      "OWASP ASVS",
      "OWASP WSTG",
      "PTES",
      "MITRE ATT&CK",
      "NIS2 readiness themes",
      "API security",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Brașov",
      addressRegion: "Brașov",
      addressCountry: "RO",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 45.6427,
      longitude: 25.5887,
    },
    sameAs: [
      siteConfig.social.linkedin,
      siteConfig.social.github,
      siteConfig.social.site,
      siteConfig.social.kiwi,
    ],
  };
}

/** ProfilePage wrapper for the About page; the Person node is shared with the root graph. */
export function buildProfilePageJsonLd(opts: {
  url: string;
  name: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: opts.url,
    name: opts.name,
    description: opts.description,
    mainEntity: buildPersonJsonLd(),
    isPartOf: { "@id": WEBSITE_ID },
  };
}

export function buildWebsiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: ["en", "ro"],
    publisher: { "@id": PERSON_ID },
    about: { "@id": SERVICE_ID },
  };
}

/** Root graph: Person + ProfessionalService + WebSite interlinked for E-E-A-T. */
export function buildRootJsonLdGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildPersonJsonLd(),
      buildProfessionalServiceJsonLd(),
      buildWebsiteJsonLd(),
    ],
  };
}

export function buildFaqJsonLd(faqs: ServiceFaq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildServiceJsonLd(opts: {
  name: string;
  description: string;
  url: string;
  serviceType: string;
  areaName: string;
  areaType?: "City" | "Country";
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    url: opts.url,
    serviceType: opts.serviceType,
    provider: { "@id": PERSON_ID },
    areaServed: {
      "@type": opts.areaType ?? "City",
      name: opts.areaName,
    },
    isRelatedTo: { "@id": SERVICE_ID },
  };
}

export function PersonJsonLd() {
  return <JsonLd data={buildPersonJsonLd()} />;
}

export function Analytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  if (!gaId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}

export const siteConfig = {
  name: "Petre Radu Cătălin",
  alternateName: "Petre Radu",
  title: "Penetration Tester Brașov | Petre Radu Cătălin",
  description:
    "Petre Radu Cătălin is a penetration tester in Brașov, Romania, testing web apps, APIs, networks, cloud, and AI systems for teams across the EU.",
  url: "https://petreraducatalin.com",
  domain: "petreraducatalin.com",
  alternateDomain: "petreradu.com",
  tagline:
    "Penetration Tester Brașov | Romania · Netherlands · Austria · Finland",
  subTagline:
    "Finding exploitable issues, documenting risk clearly, and supporting remediation.",
  jobTitle: "Penetration Tester",
  company: "NTT DATA",
  foundedCompany: {
    name: "Kiwi Defence",
    url: "https://kiwidefence.com",
  },
  location: {
    city: "Brașov",
    country: "Romania",
    label: "Brașov, Romania",
  },
  email: "hello@petreraducatalin.com",
  social: {
    linkedin: "https://www.linkedin.com/in/petreradu/",
    github: "https://github.com/LunaLynx12",
    x: "https://x.com/petreraducata",
    devto: "https://dev.to/petreraducatalin",
    reddit: "https://reddit.com/user/petreraducatalin",
    youtube: "https://youtube.com/@PetreRaduCatalin",
    site: "https://petreraducatalin.com",
    kiwi: "https://kiwidefence.com",
  },
  ogTitle: "Penetration Tester Brașov | Petre Radu Cătălin",
  ogDescription:
    "Penetration tester in Brașov, Romania: web, API, cloud, identity, and AI/LLM security testing with clear, evidence-backed reporting.",
  keywords: [
    "Petre Radu Cătălin",
    "Petre Radu",
    "Penetration Tester Brașov",
    "Pentester Brașov",
    "Penetration Tester Romania",
    "Pentester Romania",
    "Penetration Testing",
    "Ethical Hacking",
    "Red Team",
    "Cloud Security",
    "AI Security",
    "Test de penetrare Brașov",
  ],
} as const;

/** Use absolute-from-root paths so links work from SEO pages, not only homepage. */
export const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Expertise", href: "/#expertise" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/projects/" },
  { label: "Services", href: "/services/" },
  { label: "Locations", href: "/locations/" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact", href: "/#contact" },
] as const;

export const SERVICE_LINKS = [
  {
    label: "Pentester Brașov",
    href: "/pentester-brasov/",
  },
  {
    label: "Ethical Hacker Brașov",
    href: "/ethical-hacker-brasov/",
  },
  {
    label: "Red Team Brașov",
    href: "/red-team-brasov/",
  },
  {
    label: "Pentester Romania",
    href: "/pentester-romania/",
  },
  {
    label: "Red Team Romania",
    href: "/red-team-romania/",
  },
  {
    label: "Test de penetrare Brașov",
    href: "/ro/pentesting-brasov/",
  },
  {
    label: "Preț test de penetrare",
    href: "/ro/pret-test-de-penetrare/",
  },
  {
    label: "Firme pentesting România",
    href: "/ro/firme-pentesting-romania/",
  },
  {
    label: "Pentest magazin online",
    href: "/ro/pentest-magazin-online/",
  },
  {
    label: "API / Web app testing",
    href: "/ro/verificare-vulnerabilitati-api/",
  },
  {
    label: "NIS2 testare Brașov",
    href: "/ro/nis2-testare-securitate-brasov/",
  },
  {
    label: "Locations EU",
    href: "/locations/",
  },
  {
    label: "Netherlands",
    href: "/locations/netherlands/",
  },
  {
    label: "Austria",
    href: "/locations/austria/",
  },
  {
    label: "Finland",
    href: "/locations/finland/",
  },
] as const;

/** Words we never use as Petre service claims. See personal branding/FORBIDDEN-TERMS.md */
export const FORBIDDEN_SEO_TERMS = [
  "audit",
  "auditing",
  "auditor",
  "audit securitate",
  "audit de securitate",
] as const;

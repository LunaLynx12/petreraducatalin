import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig, SERVICE_LINKS } from "@/data/site";
import { keywordLandings } from "@/data/seo-pages";
import redirects from "@/data/redirects.json";
import { ogImages } from "@/lib/metadata";
import { Reveal } from "@/components/reveal";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";

const servicesMetaDescription =
  "Penetration testing services by Petre Radu Cătălin: web applications, APIs, e-commerce, internal networks, cloud, AI/LLM systems, and NIS2 readiness.";

export const metadata: Metadata = {
  title: { absolute: "Penetration Testing Services | Petre Radu Cătălin" },
  description: servicesMetaDescription,
  alternates: { canonical: `${siteConfig.url}/services/` },
  openGraph: {
    type: "website",
    url: `${siteConfig.url}/services/`,
    title: "Penetration Testing Services | Petre Radu Cătălin",
    description: servicesMetaDescription,
    images: ogImages,
  },
};

const extraDescriptions: Record<string, string> = {
  "/ro/pentesting-brasov/":
    "Testare de penetrare pentru firme din Brașov: web, API, rețea internă și Active Directory, cu raport în română și engleză.",
  "/locations/":
    "Where clients work with me: Romania, the Netherlands, Austria, and Finland. Remote-first across the EU, on-site in Romania.",
  "/locations/netherlands/":
    "Penetration testing for teams in Amsterdam, Rotterdam, and The Hague. Remote-first from Brașov, EU-friendly collaboration.",
  "/locations/austria/":
    "Penetration testing for teams in Vienna, Graz, and Linz. Remote-first from Brașov, EU-friendly collaboration.",
  "/locations/finland/":
    "Penetration testing for teams in Helsinki, Espoo, and Tampere. Remote-first from Brașov, EU-friendly collaboration.",
};

const isRedirected = (href: string) =>
  Object.prototype.hasOwnProperty.call(redirects, href);

const hubs = [
  ...SERVICE_LINKS.filter((l) => !isRedirected(l.href)).map((l) => ({
    href: l.href,
    title: l.label,
    text: extraDescriptions[l.href] ?? l.label,
  })),
  ...keywordLandings
    .filter((p) => !isRedirected(p.path))
    .map((p) => ({
      href: p.path,
      title: p.title,
      text: p.metaDescription,
    })),
];

const uniqueHubs = Array.from(
  new Map(hubs.map((h) => [h.href, h])).values()
);

const startingPoints = [
  {
    heading: "Web app, API, or online store",
    text: "If the asset is a product or storefront, start with application testing. Web and API apps usually share one engagement.",
    links: [
      { label: "API penetration testing", href: "/api-penetration-testing/" },
      {
        label: "Testare aplicație web (RO)",
        href: "/ro/testare-securitate-aplicatie-web/",
      },
      {
        label: "E-commerce penetration testing",
        href: "/ecommerce-penetration-testing/",
      },
      {
        label: "Pentest magazin online (RO)",
        href: "/ro/pentest-magazin-online/",
      },
    ],
  },
  {
    heading: "Internal network and identity",
    text: "For office, VPN, or Active Directory environments, the question is what a foothold becomes. Scope the internal path and identity risk here.",
    links: [
      {
        label: "Internal network penetration testing",
        href: "/internal-network-penetration-testing/",
      },
      {
        label: "Testare rețea internă (RO)",
        href: "/ro/testare-securitate-retea-interna/",
      },
      { label: "Red Team Brașov", href: "/red-team-brasov/" },
      { label: "Red Team Romania", href: "/red-team-romania/" },
    ],
  },
  {
    heading: "AI features and LLM applications",
    text: "If you ship a chatbot, RAG assistant, or agent, test prompts, retrieval, tools, and output handling before release.",
    links: [
      {
        label: "AI & LLM security testing",
        href: "/ai-llm-security-testing/",
      },
      {
        label: "Article: testing LLMs for prompt injection",
        href: "/blog/ai-security-testing-llms/",
      },
    ],
  },
  {
    heading: "Location, sector, or procurement",
    text: "When you need a named pentester in a specific market or evidence tied to a compliance theme, use the matching entry point.",
    links: [
      { label: "Pentester Brașov", href: "/pentester-brasov/" },
      { label: "Pentester Romania", href: "/pentester-romania/" },
      { label: "Test de penetrare Brașov (RO)", href: "/ro/pentesting-brasov/" },
      {
        label: "NIS2 security testing Romania",
        href: "/nis2-security-testing-romania/",
      },
      { label: "Locations", href: "/locations/" },
    ],
  },
];

export default function ServicesHubPage() {
  return (
    <article>
      <PageHero
        breadcrumbs={<Breadcrumbs items={[{ name: "Services" }]} />}
        eyebrow="Services hub"
        title={
          <>
            Penetration testing{" "}
            <em className="italic text-clay">services</em>
          </>
        }
        description={
          <>
            Canonical service and keyword pages for Petre Radu Cătălin, the
            penetration tester based in Brașov, Romania. Use these pages when
            you need a named expert. For company platform services, see{" "}
            <a
              href="https://kiwidefence.com"
              className="link-underline text-accent"
              rel="noopener noreferrer"
            >
              Kiwi Defence
            </a>
            .
          </>
        }
        meta={
          <>
            <span>{uniqueHubs.length} pages</span>
            <span aria-hidden="true" className="h-3 w-px bg-line-strong" />
            <span>Web · API · Cloud · Identity · AI · Red team</span>
          </>
        }
      />

      <div className="container max-w-5xl pb-20 md:pb-28">
        <Reveal className="mt-14 md:mt-20">
          <h2 className="max-w-[24ch] text-balance font-serif text-2xl leading-tight tracking-[-0.01em] text-ink md:text-3xl">
            Start with what you need tested
          </h2>
          <p className="mt-4 max-w-[68ch] text-pretty text-base leading-relaxed text-body">
            Most engagements begin with one asset and a deadline: a release, a
            customer security review, or a partner questionnaire. Pick the
            closest starting point, then we scope the rest together.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {startingPoints.map((group) => (
              <div
                key={group.heading}
                className="border border-line bg-surface/60 p-5 md:p-6"
              >
                <h3 className="font-serif text-xl leading-snug text-ink">
                  {group.heading}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">
                  {group.text}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted transition-colors hover:border-line-strong hover:text-accent"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-14 md:mt-20">
          <div className="grid gap-6 border-t border-line pt-8 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                How engagements are scoped
              </p>
              <h2 className="mt-3 max-w-[18ch] text-balance font-serif text-2xl leading-tight tracking-[-0.01em] text-ink md:text-3xl">
                Written scope, manual testing, evidence
              </h2>
            </div>
            <div className="md:col-span-8">
              <ul className="space-y-3 text-base leading-relaxed text-body">
                <li className="border-b border-line pb-3">
                  Targets, test accounts, intensity, and authorization are agreed
                  in writing before any testing starts.
                </li>
                <li className="border-b border-line pb-3">
                  Testing is manual-first. Automation supports coverage, and
                  every finding is validated for exploitability before it enters
                  the report.
                </li>
                <li className="border-b border-line pb-3">
                  Reporting separates the executive summary from engineer-ready
                  reproduction steps and a fix order.
                </li>
                <li>
                  A re-test can verify critical fixes after remediation so the
                  risk is actually closed.
                </li>
              </ul>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[10px] uppercase tracking-[0.16em]">
                <Link
                  href="/#contact"
                  className="link-underline text-accent"
                >
                  Request a scoped proposal
                </Link>
                <Link
                  href="/about/"
                  className="link-underline text-muted transition-colors hover:text-ink"
                >
                  About Petre Radu Cătălin
                </Link>
                <Link
                  href="/blog/"
                  className="link-underline text-muted transition-colors hover:text-ink"
                >
                  Security write-ups
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-14 md:mt-20">
          <h2 className="font-serif text-2xl leading-tight tracking-[-0.01em] text-ink md:text-3xl">
            All service pages
          </h2>
          <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-body">
            Every entry below is a canonical page: service hubs, keyword
            landings, and location pages, with no redirects listed.
          </p>
        </Reveal>

        <div className="mt-6 border-t border-line">
          {uniqueHubs.map((item, i) => (
            <Reveal key={item.href} delay={0.02 * i}>
              <Link
                href={item.href}
                className="group grid gap-3 border-b border-line py-6 md:grid-cols-12 md:gap-8 md:py-7"
              >
                <div className="flex items-baseline gap-3 md:col-span-5">
                  <span className="font-mono text-[10px] text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif text-xl leading-snug text-ink transition-colors group-hover:text-accent md:text-2xl">
                    {item.title}
                  </h3>
                </div>
                <p className="max-w-[62ch] text-sm leading-relaxed text-body md:col-span-6">
                  {item.text}
                </p>
                <div className="flex items-start justify-end md:col-span-1">
                  <ArrowUpRight
                    className="h-4 w-4 text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </article>
  );
}

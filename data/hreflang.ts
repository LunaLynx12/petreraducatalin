import { siteConfig } from "@/data/site";

/**
 * Canonical EN <-> RO pairs for hreflang.
 *
 * Only truly equivalent pages belong here. A page that has no real translation
 * must not claim one, because many-to-one hreflang pairs send conflicting
 * signals. `ro` is optional on purpose.
 */
export const hreflangPairs: Record<
  string,
  { en: string; ro?: string }
> = {
  "/pentester-brasov/": {
    en: "/pentester-brasov/",
    ro: "/ro/pentesting-brasov/",
  },
  "/ro/pentesting-brasov/": {
    en: "/pentester-brasov/",
    ro: "/ro/pentesting-brasov/",
  },
  "/pentester-romania/": {
    en: "/pentester-romania/",
    ro: "/ro/pentester-romania/",
  },
  "/ro/pentester-romania/": {
    en: "/pentester-romania/",
    ro: "/ro/pentester-romania/",
  },
  "/api-penetration-testing/": {
    en: "/api-penetration-testing/",
    ro: "/ro/verificare-vulnerabilitati-api/",
  },
  "/ro/verificare-vulnerabilitati-api/": {
    en: "/api-penetration-testing/",
    ro: "/ro/verificare-vulnerabilitati-api/",
  },
  "/ecommerce-penetration-testing/": {
    en: "/ecommerce-penetration-testing/",
    ro: "/ro/pentest-magazin-online/",
  },
  "/ro/pentest-magazin-online/": {
    en: "/ecommerce-penetration-testing/",
    ro: "/ro/pentest-magazin-online/",
  },
  "/internal-network-penetration-testing/": {
    en: "/internal-network-penetration-testing/",
    ro: "/ro/testare-securitate-retea-interna/",
  },
  "/ro/testare-securitate-retea-interna/": {
    en: "/internal-network-penetration-testing/",
    ro: "/ro/testare-securitate-retea-interna/",
  },
  "/nis2-security-testing-romania/": {
    en: "/nis2-security-testing-romania/",
    ro: "/ro/nis2-testare-securitate-brasov/",
  },
  "/ro/nis2-testare-securitate-brasov/": {
    en: "/nis2-security-testing-romania/",
    ro: "/ro/nis2-testare-securitate-brasov/",
  },
};

/**
 * Absolute hreflang targets for a path. Returns only languages that actually
 * exist: a page with no translation self-references in its own language rather
 * than claiming the other locale.
 */
export function languagesForPath(path: string): { en?: string; ro?: string } {
  const pair = hreflangPairs[path];
  if (pair) {
    return {
      en: `${siteConfig.url}${pair.en}`,
      ro: pair.ro ? `${siteConfig.url}${pair.ro}` : undefined,
    };
  }
  const self = `${siteConfig.url}${path}`;
  return path.startsWith("/ro/") ? { ro: self } : { en: self };
}

/**
 * Build the `alternates.languages` object for a page. Only emits languages for
 * genuine reciprocal translations; x-default points at the English page when
 * one exists, otherwise at the page's own locale.
 */
export function buildLanguageAlternates(path: string): Record<string, string> {
  const { en, ro } = languagesForPath(path);
  const alternates: Record<string, string> = {};
  if (en) alternates.en = en;
  if (ro) alternates.ro = ro;
  alternates["x-default"] = en ?? ro!;
  return alternates;
}

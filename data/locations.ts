export type ServedCity = {
  name: string;
  nameLocal?: string;
  isCapital?: boolean;
  slug: string;
};

export type ServedCountry = {
  name: string;
  nameLocal?: string;
  code: "RO" | "NL" | "AT" | "FI";
  slug: string;
  path: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  h1Accent: string;
  intro: string;
  cities: ServedCity[];
  keywords: string[];
};

export const servedCountries: ServedCountry[] = [
  {
    name: "Romania",
    nameLocal: "România",
    code: "RO",
    slug: "romania",
    path: "/locations/romania/",
    metaTitle: "Penetration Tester Romania | București Cluj Timișoara Brașov",
    metaDescription:
      "Penetration testing for teams in București, Brașov, Cluj-Napoca, and Timișoara. Web, API, Active Directory, cloud, and red team style testing.",
    h1: "Penetration testing",
    h1Accent: "Romania",
    intro:
      "Based in Brașov, I work with teams across Romania, including București, Cluj-Napoca, Timișoara, and Brașov. Remote-first delivery, on-site when it helps.",
    cities: [
      { name: "Bucharest", nameLocal: "București", isCapital: true, slug: "bucharest" },
      { name: "Brașov", nameLocal: "Brașov", slug: "brasov" },
      { name: "Cluj-Napoca", nameLocal: "Cluj-Napoca", slug: "cluj-napoca" },
      { name: "Timișoara", nameLocal: "Timișoara", slug: "timisoara" },
    ],
    keywords: [
      "Penetration Tester Romania",
      "Pentester Romania",
      "Pentester Brașov",
      "Red Team Romania",
    ],
  },
  {
    name: "Netherlands",
    nameLocal: "Nederland",
    code: "NL",
    slug: "netherlands",
    path: "/locations/netherlands/",
    metaTitle: "Penetration Tester Netherlands | Amsterdam, Rotterdam",
    metaDescription:
      "Penetration testing for teams in the Netherlands, including Amsterdam, Rotterdam, and The Hague. Remote from Brașov, with EU timezone overlap.",
    h1: "Penetration testing",
    h1Accent: "Netherlands",
    intro:
      "I support Netherlands companies with remote penetration testing and offensive security work, including teams in Amsterdam (capital), Rotterdam, and The Hague (Den Haag).",
    cities: [
      { name: "Amsterdam", isCapital: true, slug: "amsterdam" },
      { name: "Rotterdam", slug: "rotterdam" },
      { name: "The Hague", nameLocal: "Den Haag", slug: "the-hague" },
    ],
    keywords: [
      "Penetration Tester Netherlands",
      "Pentester Netherlands",
      "Pentester Amsterdam",
      "Offensive Security Netherlands",
    ],
  },
  {
    name: "Austria",
    nameLocal: "Österreich",
    code: "AT",
    slug: "austria",
    path: "/locations/austria/",
    metaTitle: "Penetration Tester Austria | Vienna Graz Linz",
    metaDescription:
      "Penetration testing for teams in Austria, including Vienna (Wien), Graz, and Linz. Remote web, API, Active Directory, and cloud assessments.",
    h1: "Penetration testing",
    h1Accent: "Austria",
    intro:
      "Austrian product and security teams work with me for practical penetration testing with clear remediation. Remote-first collaboration covers Vienna (capital), Graz, and Linz.",
    cities: [
      { name: "Vienna", nameLocal: "Wien", isCapital: true, slug: "vienna" },
      { name: "Graz", slug: "graz" },
      { name: "Linz", slug: "linz" },
    ],
    keywords: [
      "Penetration Tester Austria",
      "Pentester Austria",
      "Pentester Vienna",
      "Offensive Security Austria",
    ],
  },
  {
    name: "Finland",
    nameLocal: "Suomi",
    code: "FI",
    slug: "finland",
    path: "/locations/finland/",
    metaTitle: "Penetration Tester Finland | Helsinki Espoo Tampere",
    metaDescription:
      "Penetration testing for teams in Finland, including Helsinki, Espoo, and Tampere. Remote-first web, API, Active Directory, and cloud security testing.",
    h1: "Penetration testing",
    h1Accent: "Finland",
    intro:
      "Finnish teams get remote-first penetration testing with evidence-backed reporting, including teams in Helsinki (capital), Espoo, and Tampere.",
    cities: [
      { name: "Helsinki", isCapital: true, slug: "helsinki" },
      { name: "Espoo", slug: "espoo" },
      { name: "Tampere", slug: "tampere" },
    ],
    keywords: [
      "Penetration Tester Finland",
      "Pentester Finland",
      "Pentester Helsinki",
      "Offensive Security Finland",
    ],
  },
];

export const allServedCities = servedCountries.flatMap((country) =>
  country.cities.map((city) => ({
    ...city,
    country: country.name,
    countryCode: country.code,
    countrySlug: country.slug,
    countryPath: country.path,
    path: `${country.path}${city.slug}/`,
  }))
);

export function getCountryBySlug(slug: string) {
  return servedCountries.find((c) => c.slug === slug);
}

/**
 * Canonical path for a city link. Brașov has its own dedicated landing page, so
 * its former /locations/romania/brasov/ URL is a redirect and must not be
 * linked to internally.
 */
export function getCityPath(country: ServedCountry, city: ServedCity): string {
  if (country.slug === "romania" && city.slug === "brasov") {
    return "/pentester-brasov/";
  }
  return `${country.path}${city.slug}/`;
}

export function getCity(countrySlug: string, citySlug: string) {
  const country = getCountryBySlug(countrySlug);
  if (!country) return null;
  const city = country.cities.find((c) => c.slug === citySlug);
  if (!city) return null;
  return {
    ...city,
    country,
    path: `${country.path}${city.slug}/`,
  };
}

export function buildAreaServedSchema() {
  const countries = servedCountries.map((c) => ({
    "@type": "Country" as const,
    name: c.name,
  }));
  const cities = allServedCities.map((city) => ({
    "@type": "City" as const,
    name: city.name,
    containedInPlace: {
      "@type": "Country" as const,
      name: city.country,
    },
  }));
  return [...countries, ...cities, { "@type": "AdministrativeArea", name: "European Union" }];
}

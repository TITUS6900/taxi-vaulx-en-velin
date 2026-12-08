import { BUSINESS } from "@/lib/constants";

type SchemaOrg = Record<string, unknown>;

const baseAddress = {
  "@type": "PostalAddress",
  streetAddress: "1 Avenue Maurice Thorez",
  addressLocality: BUSINESS.city,
  postalCode: BUSINESS.postalCode,
  addressRegion: BUSINESS.region,
  addressCountry: BUSINESS.country,
};

const baseGeo = {
  "@type": "GeoCoordinates",
  latitude: BUSINESS.lat,
  longitude: BUSINESS.lng,
};

/** Schéma principal de l'entreprise : service de taxi. */
export function getTaxiServiceSchema(opts?: { areaServed?: string[]; url?: string }): SchemaOrg {
  return {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    "@id": `${BUSINESS.domain}/#taxiservice`,
    name: BUSINESS.name,
    image: `${BUSINESS.domain}/logo.jpg`,
    url: opts?.url ?? BUSINESS.domain,
    telephone: BUSINESS.phoneHref.replace("tel:", ""),
    priceRange: BUSINESS.priceRange,
    address: baseAddress,
    geo: baseGeo,
    areaServed:
      opts?.areaServed?.map((name) => ({ "@type": "City", name })) ?? [
        { "@type": "City", name: "Vaulx-en-Velin" },
        { "@type": "AdministrativeArea", name: "Métropole de Lyon" },
        { "@type": "Airport", name: "Aéroport Lyon-Saint Exupéry" },
      ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Licence de taxi (ADS)",
      identifier: BUSINESS.license,
      recognizedBy: {
        "@type": "Organization",
        name: "Métropole de Lyon",
      },
    },
  };
}

/**
 * Schéma complémentaire signalant l'activité de transport médical conventionné
 * (CPAM), affiché sur la page dédiée au transport sanitaire.
 */
export function getMedicalBusinessSchema(opts?: { url?: string; description?: string }): SchemaOrg {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "@id": `${BUSINESS.domain}/#medicaltransport`,
    name: `${BUSINESS.name} — Transport médical conventionné`,
    url: opts?.url ?? BUSINESS.domain,
    telephone: BUSINESS.phoneHref.replace("tel:", ""),
    address: baseAddress,
    geo: baseGeo,
    priceRange: BUSINESS.priceRange,
    description:
      opts?.description ??
      "Transport de patients assis conventionné CPAM (taxi conventionné) vers les hôpitaux et centres de soins de la Métropole de Lyon, sur prescription médicale.",
    medicalSpecialty: "Transport sanitaire assis (taxi conventionné)",
    isAcceptingNewPatients: true,
  };
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]): SchemaOrg {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${BUSINESS.domain}${item.path}`,
    })),
  };
}

export function getFaqSchema(items: { question: string; answer: string }[]): SchemaOrg {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/**
 * Informations officielles de l'entreprise.
 * BUSINESS = identité commerciale utilisée sur tout le site (marque, zone de
 * service, SEO local). LEGAL_ENTITY = identité de la société exploitante,
 * utilisée uniquement sur la page mentions légales.
 */
export const BUSINESS = {
  name: "IJF TAXI",
  tagline: "Votre taxi à Vaulx-en-Velin, licence Lyon N°202 — disponible 24h/24 et 7j/7",
  license: "N°202",
  licenseAuthority: "Métropole de Lyon",
  licenseZoneText:
    "Prise en charge immédiate ou sur réservation dans la zone unique de Lyon et à l'Aéroport Lyon-Saint Exupéry, et sur réservation préalable vers toutes destinations.",
  phoneDisplay: "06 01 56 05 21",
  phoneHref: "tel:+33601560521",
  whatsappNumber: "33601560521",
  get whatsappHref() {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(
      "Bonjour, je souhaite réserver un taxi à Vaulx-en-Velin."
    )}`;
  },
  emailHref: "mailto:florian.marchetti@outlook.fr",
  domain: "https://taxi-vaulx-en-velin.fr",
  city: "Vaulx-en-Velin",
  postalCode: "69120",
  addressLine: "1 Avenue Maurice Thorez, 69120 Vaulx-en-Velin",
  department: "Rhône",
  region: "Auvergne-Rhône-Alpes",
  country: "FR",
  lat: 45.7819,
  lng: 4.9306,
  openingHours: "Lu-Di 00:00-23:59",
  openingHoursShort: "24h/24 — 7j/7",
  priceRange: "€€",
} as const;

/** Identité légale de la société exploitante (page /mentions-legales). */
export const LEGAL_ENTITY = {
  companyName: "IJF TAXI",
  legalForm: "SASU au capital de 1 000 €",
  registeredAddress: "1 Avenue Maurice Thorez, 69120 Vaulx-en-Velin, France",
  siren: "984 215 020",
  siret: "984 215 020 00012",
  rcs: "RCS Lyon",
  vat: "FR89984215020",
  nafCode: "49.32Z",
  director: "Florian Marchetti (Président)",
  hostName: "Vercel Inc.",
  hostAddress: "440 N Barranca Ave #4133, Covina, CA 91723, USA",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/taxi-conventionne-cpam-vaulx-en-velin", label: "Taxi conventionné CPAM" },
  { href: "/navette-aeroport-lyon-saint-exupery", label: "Navette Aéroport" },
  { href: "/taxi-gares-lyon", label: "Gares de Lyon" },
] as const;

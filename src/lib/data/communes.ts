export type Commune = {
  slug: string;
  name: string;
  postalCode: string;
  distanceKm: number;
  driveMin: number;
  driveMinAirport: number;
  driveMinGare: number;
  area: "Est Lyonnais" | "Côtière & Ain";
  areaDetail: string;
  landmarks: string[];
  metaTitle: string;
  metaDescription: string;
  neighbors: string[];
};

const area = {
  estLyonnais: "Est Lyonnais" as const,
  cotiereAin: "Côtière & Ain" as const,
};

export const communes: Commune[] = [
  {
    slug: "decines-charpieu",
    name: "Décines-Charpieu",
    postalCode: "69150",
    distanceKm: 4,
    driveMin: 8,
    driveMinAirport: 18,
    driveMinGare: 15,
    area: area.estLyonnais,
    areaDetail: "commune limitrophe de Vaulx-en-Velin, au cœur de l'Est lyonnais",
    landmarks: [
      "Groupama Stadium et le quartier de l'OL Vallée",
      "La LDLC Arena pour vos concerts et événements sportifs",
      "Le quartier du Grand Large et ses bords de Rhône",
      "Les lignes de tramway T3 et T7 reliant Décines au reste de l'agglomération",
    ],
    metaTitle: "Taxi Décines-Charpieu (69150) • Stade & LDLC Arena | IJF Taxi",
    metaDescription:
      "Taxi à Décines-Charpieu : Groupama Stadium, LDLC Arena, Grand Large. Licence Lyon N°202, réservation immédiate, disponible 24h/24. Appelez IJF Taxi.",
    neighbors: ["meyzieu", "chassieu", "jonage"],
  },
  {
    slug: "meyzieu",
    name: "Meyzieu",
    postalCode: "69330",
    distanceKm: 9,
    driveMin: 13,
    driveMinAirport: 12,
    driveMinGare: 20,
    area: area.estLyonnais,
    areaDetail: "aux portes de l'aéroport Saint-Exupéry, dans l'Est lyonnais",
    landmarks: [
      "Meyzieu ZI et son tissu d'entreprises industrielles",
      "Le terminus du tramway T3 et la gare Rhônexpress",
      "Un accès direct et rapide à l'Aéroport Lyon-Saint Exupéry",
      "Le plan d'eau de Meyzieu et ses abords de loisirs",
    ],
    metaTitle: "Taxi Meyzieu (69330) • Rhônexpress & Aéroport | IJF Taxi",
    metaDescription:
      "Taxi à Meyzieu, à 12 min de l'aéroport Saint-Exupéry : trajets ZI, Rhônexpress, rendez-vous médicaux CPAM. Licence N°202, réservez par téléphone.",
    neighbors: ["decines-charpieu", "jonage", "genas"],
  },
  {
    slug: "rillieux-la-pape",
    name: "Rillieux-la-Pape",
    postalCode: "69140",
    distanceKm: 8,
    driveMin: 14,
    driveMinAirport: 30,
    driveMinGare: 18,
    area: area.cotiereAin,
    areaDetail: "sur le Plateau Nord, au-dessus de la vallée de la Saône",
    landmarks: [
      "Le Plateau Nord et ses quartiers résidentiels",
      "Les quartiers de Crépieux et Sermenaz",
      "Un accès rapide à l'autoroute A46 et au périphérique Nord de Lyon",
      "La proximité du Grand Parc de Miribel-Jonage",
    ],
    metaTitle: "Taxi Rillieux-la-Pape (69140) • Plateau Nord | IJF Taxi",
    metaDescription:
      "Taxi à Rillieux-la-Pape : Plateau Nord, Crépieux, Sermenaz, accès A46. Transport médical CPAM, gares et aéroport. Licence N°202, dispo 24h/24.",
    neighbors: ["neyron", "miribel", "saint-maurice-de-beynost"],
  },
  {
    slug: "jonage",
    name: "Jonage",
    postalCode: "69330",
    distanceKm: 9,
    driveMin: 13,
    driveMinAirport: 15,
    driveMinGare: 20,
    area: area.estLyonnais,
    areaDetail: "au bord du canal de Jonage, dans l'Est lyonnais",
    landmarks: [
      "Le Canal de Jonage et ses berges aménagées",
      "Le Grand Parc de Miribel-Jonage et ses activités de loisirs",
      "La liaison directe vers l'Est lyonnais via l'autoroute A432",
      "Le centre-bourg et ses commerces de proximité",
    ],
    metaTitle: "Taxi Jonage (69330) • Canal & Grand Parc | IJF Taxi",
    metaDescription:
      "Taxi à Jonage : canal de Jonage, Grand Parc Miribel-Jonage, accès A432. Transport CPAM, gares, aéroport St-Exupéry. Licence N°202, réservez vite.",
    neighbors: ["meyzieu", "decines-charpieu", "genas"],
  },
  {
    slug: "neyron",
    name: "Neyron",
    postalCode: "01700",
    distanceKm: 9,
    driveMin: 15,
    driveMinAirport: 30,
    driveMinGare: 18,
    area: area.cotiereAin,
    areaDetail: "entre Bas et Haut Neyron, à la Porte de la Côtière",
    landmarks: [
      "Les hameaux de Bas Neyron et Haut Neyron",
      "La Porte de la Côtière, point d'entrée du secteur",
      "Une liaison rapide vers Lyon par l'autoroute A42",
      "La proximité immédiate de Rillieux-la-Pape et de la vallée de la Saône",
    ],
    metaTitle: "Taxi Neyron (01700) • Porte de la Côtière | IJF Taxi",
    metaDescription:
      "Taxi à Neyron (Ain) : Bas et Haut Neyron, accès A42 vers Lyon. Transport médical conventionné, gares, aéroport. IJF Taxi, licence N°202, 24h/24.",
    neighbors: ["rillieux-la-pape", "miribel", "saint-maurice-de-beynost"],
  },
  {
    slug: "miribel",
    name: "Miribel",
    postalCode: "01700",
    distanceKm: 10,
    driveMin: 16,
    driveMinAirport: 28,
    driveMinGare: 20,
    area: area.cotiereAin,
    areaDetail: "entre le centre-ville, Les Échets et le Mas Rillier",
    landmarks: [
      "Le centre-ville de Miribel et ses commerces",
      "Le quartier des Échets et le Mas Rillier",
      "La gare TER de Miribel, sur la ligne Lyon-Ambérieu",
      "Un accès direct aux autoroutes A42 et A46",
    ],
    metaTitle: "Taxi Miribel (01700) • Gare TER & Mas Rillier | IJF Taxi",
    metaDescription:
      "Taxi à Miribel : centre-ville, Les Échets, Mas Rillier, gare TER. Transferts gares Lyon, aéroport, rendez-vous CPAM. Licence N°202, réservation rapide.",
    neighbors: ["neyron", "saint-maurice-de-beynost", "beynost", "rillieux-la-pape"],
  },
  {
    slug: "saint-maurice-de-beynost",
    name: "Saint-Maurice-de-Beynost",
    postalCode: "01700",
    distanceKm: 13,
    driveMin: 19,
    driveMinAirport: 32,
    driveMinGare: 23,
    area: area.cotiereAin,
    areaDetail: "sur la Côtière de l'Ain, entre Miribel et Beynost",
    landmarks: [
      "La Côtière de l'Ain et ses coteaux résidentiels",
      "La gare TER de Saint-Maurice-de-Beynost - Beynost",
      "Une liaison rapide vers Lyon et l'Aéroport Saint-Exupéry",
      "La proximité immédiate de Miribel et Beynost",
    ],
    metaTitle: "Taxi Saint-Maurice-de-Beynost (01700) • Côtière | IJF Taxi",
    metaDescription:
      "Taxi à Saint-Maurice-de-Beynost : Côtière de l'Ain, gare TER, liaison Lyon/aéroport. Transport CPAM, licence N°202, disponible 7j/7. Appelez IJF Taxi.",
    neighbors: ["miribel", "beynost", "neyron"],
  },
  {
    slug: "beynost",
    name: "Beynost",
    postalCode: "01700",
    distanceKm: 14,
    driveMin: 20,
    driveMinAirport: 35,
    driveMinGare: 25,
    area: area.cotiereAin,
    areaDetail: "sur l'axe A42 entre Lyon et Genève, en Côtière de l'Ain",
    landmarks: [
      "La zone commerciale Beynost 2",
      "La gare TER de Saint-Maurice-de-Beynost - Beynost",
      "L'autoroute A42, axe direct vers Lyon et vers Genève",
      "Le centre-bourg et ses abords du canal de Miribel",
    ],
    metaTitle: "Taxi Beynost (01700) • Zone commerciale & gare TER | IJF Taxi",
    metaDescription:
      "Taxi à Beynost : zone commerciale Beynost 2, gare TER, axe A42 Lyon-Genève. Transport médical CPAM, aéroport. Licence N°202, dispo 24h/24.",
    neighbors: ["saint-maurice-de-beynost", "miribel", "neyron"],
  },
  {
    slug: "chassieu",
    name: "Chassieu",
    postalCode: "69680",
    distanceKm: 7,
    driveMin: 11,
    driveMinAirport: 15,
    driveMinGare: 16,
    area: area.estLyonnais,
    areaDetail: "entre la zone de Mi-Plaine et Eurexpo Lyon, dans l'Est lyonnais",
    landmarks: [
      "La zone industrielle de Mi-Plaine",
      "Eurexpo Lyon et ses salons professionnels",
      "Le golf de Chassieu",
      "Un accès direct à la Rocade Est et à l'autoroute A43",
    ],
    metaTitle: "Taxi Chassieu (69680) • Eurexpo & Mi-Plaine | IJF Taxi",
    metaDescription:
      "Taxi à Chassieu : Eurexpo Lyon, zone Mi-Plaine, accès Rocade Est/A43. Transferts salons, aéroport, CPAM. IJF Taxi, licence N°202, réservez vite.",
    neighbors: ["decines-charpieu", "genas", "meyzieu"],
  },
  {
    slug: "genas",
    name: "Genas",
    postalCode: "69740",
    distanceKm: 10,
    driveMin: 15,
    driveMinAirport: 12,
    driveMinGare: 18,
    area: area.estLyonnais,
    areaDetail: "entre Azieu, Vurey et la proximité immédiate d'Eurexpo",
    landmarks: [
      "Les quartiers d'Azieu et de Vurey",
      "La proximité immédiate d'Eurexpo Lyon",
      "Un accès rapide à l'Aéroport Lyon-Saint Exupéry",
      "L'accès direct à la Rocade Est vers Lyon et l'Isère",
    ],
    metaTitle: "Taxi Genas (69740) • Azieu, Vurey & Eurexpo | IJF Taxi",
    metaDescription:
      "Taxi à Genas : Azieu, Vurey, proximité Eurexpo et aéroport St-Exupéry. Transport médical CPAM, gares de Lyon. Licence N°202, disponible 24h/24.",
    neighbors: ["chassieu", "meyzieu", "jonage"],
  },
];

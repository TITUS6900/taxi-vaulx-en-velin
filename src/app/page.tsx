import Link from "next/link";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import VehiclesSection from "@/components/VehiclesSection";
import ZoneGrid from "@/components/ZoneGrid";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import { buildMetadata } from "@/lib/seo";
import { BUSINESS } from "@/lib/constants";
import { getMedicalBusinessSchema } from "@/lib/schema";
import { MapPinIcon, MedicalCrossIcon, PlaneIcon, RoadIcon, TrainIcon } from "@/components/icons";

export const metadata: Metadata = buildMetadata({
  title: "Taxi Vaulx-en-Velin (69120) • 24h/7j & Aéroport | IJF Taxi",
  description:
    "Taxi à Vaulx-en-Velin (69120) : transport conventionné CPAM, gares de Lyon et aéroport Saint-Exupéry. Licence Lyon N°202, disponible 24h/24. Appelez-nous !",
  path: "/",
  ogTitle: "IJF Taxi Vaulx-en-Velin — Chauffeur Taxi 24h/7j & Aéroport",
  ogDescription:
    "Taxi conventionné CPAM à Vaulx-en-Velin (Licence Lyon N°202). Navettes Aéroport Lyon Saint-Exupéry, gares Part-Dieu/Perrache et toutes distances 24h/7j.",
});

const QUARTIERS = [
  {
    name: "Carré de Soie",
    detail: "métro ligne A, tramway T3 et Rhônexpress vers l'aéroport Saint-Exupéry",
  },
  {
    name: "Mas du Taureau",
    detail: "quartier résidentiel au cœur de Vaulx-en-Velin",
  },
  {
    name: "La Soie",
    detail: "pôle multimodal et zone d'activités en pleine expansion",
  },
  {
    name: "Le Village",
    detail: "centre historique de Vaulx-en-Velin",
  },
  {
    name: "Hôtel de Ville",
    detail: "quartier administratif et universitaire (ENTPE)",
  },
];

export default function Home() {
  return (
    <>
      <JsonLd data={getMedicalBusinessSchema()} />

      <PageHero
        eyebrow="Vaulx-en-Velin (69120) · Métropole de Lyon"
        h1="Taxi Vaulx-en-Velin — Chauffeur licence Lyon N°202, disponible 24h/24"
        subtitle="Chauffeur de taxi basé à Vaulx-en-Velin, titulaire de la licence Lyon N°202, spécialisé dans le transport médical conventionné CPAM, les transferts vers les gares de Lyon et l'aéroport Lyon-Saint Exupéry, ainsi que les déplacements professionnels et longue distance. Disponible 24h/24 et 7j/7."
        breadcrumbs={[{ name: "Accueil", href: "/" }]}
      />

      <Section id="services" title="Nos services à Vaulx-en-Velin">
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/taxi-conventionne-cpam-vaulx-en-velin"
            className="rounded-2xl border border-border-subtle bg-surface p-6 transition hover:border-cyan-500/40"
          >
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-[#00C6FF] to-[#0052D4] text-white shadow-lg shadow-cyan-500/25">
              <MedicalCrossIcon className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Taxi conventionné CPAM</h3>
            <p className="mt-2 text-sm text-foreground/70">
              Transport médical assis conventionné vers le Médipôle Lyon-Villeurbanne, les
              hôpitaux de l&apos;Est (HCL) et les centres de soins de la Métropole, sur
              prescription médicale.
            </p>
          </Link>

          <Link
            href="/navette-aeroport-lyon-saint-exupery"
            className="rounded-2xl border border-border-subtle bg-surface p-6 transition hover:border-cyan-500/40"
          >
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-[#00C6FF] to-[#0052D4] text-white shadow-lg shadow-cyan-500/25">
              <PlaneIcon className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Navette Aéroport Saint-Exupéry</h3>
            <p className="mt-2 text-sm text-foreground/70">
              Liaison rapide entre Vaulx-en-Velin et l&apos;aéroport Lyon-Saint Exupéry en 15 à 20
              minutes, avec suivi de vol et prise en charge au terminal.
            </p>
          </Link>

          <Link
            href="/taxi-gares-lyon"
            className="rounded-2xl border border-border-subtle bg-surface p-6 transition hover:border-cyan-500/40"
          >
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-[#00C6FF] to-[#0052D4] text-white shadow-lg shadow-cyan-500/25">
              <TrainIcon className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Gares de Lyon</h3>
            <p className="mt-2 text-sm text-foreground/70">
              Transferts vers les gares de Lyon Part-Dieu, Perrache et la gare TGV de
              Saint-Exupéry, à l&apos;heure et sans stress de stationnement.
            </p>
          </Link>
        </div>

        <p className="mt-6 max-w-2xl text-sm text-foreground/60">
          Également disponible pour vos déplacements professionnels et trajets longue distance,
          24h/24 et 7j/7, sur toute la zone de Lyon et au-delà sur réservation préalable.
        </p>
      </Section>

      <Section title="Vaulx-en-Velin, une ville bien desservie">
        <p className="mb-6 max-w-2xl text-sm leading-relaxed text-foreground/70">
          {`${BUSINESS.name} connaît parfaitement les quartiers de Vaulx-en-Velin et ses axes d'accès, pour une prise en charge rapide où que vous soyez dans la commune.`}
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {QUARTIERS.map((quartier) => (
            <div key={quartier.name} className="flex items-start gap-3 rounded-xl bg-surface p-4">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-medical-light text-[#00C6FF]">
                <MapPinIcon className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-white/90">{quartier.name}</span>
                <span className="block text-xs text-foreground/60">{quartier.detail}</span>
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-border-subtle bg-surface p-4 text-sm text-foreground/70">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-medical-light text-[#00C6FF]">
            <RoadIcon className="h-4 w-4" />
          </span>
          <p>
            Vaulx-en-Velin bénéficie d&apos;un accès direct au périphérique Laurent Bonnevay, à la
            Rocade Est (N346) et à l&apos;autoroute A42, facilitant nos liaisons rapides vers Lyon,
            l&apos;Est lyonnais et la Côtière de l&apos;Ain.
          </p>
        </div>
      </Section>

      <VehiclesSection muted />

      <Section title="Pourquoi choisir IJF Taxi ?">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            `Licence de taxi Lyon ${BUSINESS.license} — ${BUSINESS.licenseAuthority}`,
            "Conventionné CPAM pour le transport de patients assis",
            "Disponible 24h/24, 7j/7, y compris jours fériés",
            "Réservation immédiate par téléphone ou WhatsApp",
            "Connaissance fine de Vaulx-en-Velin et de l'Est lyonnais",
            "Véhicule confortable, chauffeur professionnel et ponctuel",
          ].map((point) => (
            <li key={point} className="flex gap-3 rounded-xl bg-surface p-4 text-sm text-foreground/80">
              <span aria-hidden="true" className="text-[#00C6FF]">
                ✓
              </span>
              {point}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="communes-desservies" title="Zones desservies autour de Vaulx-en-Velin">
        <p className="mb-6 max-w-2xl text-sm text-foreground/70">
          {`Basé à Vaulx-en-Velin, ${BUSINESS.name} intervient rapidement dans les communes de l'Est lyonnais et de la Côtière de l'Ain.`}
        </p>
        <ZoneGrid />
      </Section>

      <FAQSection
        items={[
          {
            question: "Comment réserver un taxi conventionné CPAM à Vaulx-en-Velin ?",
            answer:
              "Appelez-nous directement ou écrivez sur WhatsApp avec votre prescription médicale de transport. Nous organisons votre trajet aller-retour vers le Médipôle Lyon-Villeurbanne, les hôpitaux de l'Est ou tout autre centre de soins conventionné.",
          },
          {
            question: "IJF Taxi dessert-il l'aéroport Lyon-Saint Exupéry ?",
            answer:
              "Oui, nous assurons des transferts vers l'aéroport Lyon-Saint Exupéry en 15 à 20 minutes depuis Vaulx-en-Velin, avec suivi de votre numéro de vol et réservation à l'avance recommandée.",
          },
          {
            question: "Intervenez-vous en dehors de Vaulx-en-Velin ?",
            answer:
              "Oui, nous desservons l'ensemble des communes de l'Est lyonnais et de la Côtière de l'Ain : Décines-Charpieu, Meyzieu, Jonage, Chassieu, Genas, Rillieux-la-Pape, Neyron, Miribel, Saint-Maurice-de-Beynost et Beynost (voir la liste ci-dessus).",
          },
          {
            question: "Quels moyens de paiement acceptez-vous ?",
            answer:
              "Nous acceptons les principaux moyens de paiement ainsi que la prise en charge directe de l'Assurance Maladie pour les transports médicaux conventionnés, sous réserve d'éligibilité.",
          },
        ]}
      />

      <CTASection />
    </>
  );
}

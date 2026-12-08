import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import { buildMetadata } from "@/lib/seo";
import { BUSINESS } from "@/lib/constants";
import { getBreadcrumbSchema, getMedicalBusinessSchema } from "@/lib/schema";

const path = "/taxi-conventionne-cpam-vaulx-en-velin";

export const metadata: Metadata = buildMetadata({
  title: "Taxi conventionné CPAM Vaulx-en-Velin (69120) | IJF Taxi",
  description:
    "Taxi conventionné CPAM à Vaulx-en-Velin : Médipôle Lyon-Villeurbanne, hôpitaux de l'Est, clinique du Tonkin. Transport assis sur prescription. Réservez.",
  path,
});

const DESTINATIONS = [
  {
    name: "Médipôle Lyon-Villeurbanne",
    address: "158 Rue Léon Blum, 69100 Villeurbanne",
    distanceKm: 4,
    driveMin: 10,
  },
  {
    name: "Hôpitaux de l'Est (HCL, Bron)",
    address: "59 Boulevard Pinel, 69500 Bron",
    distanceKm: 6,
    driveMin: 12,
  },
  {
    name: "Clinique du Tonkin",
    address: "26 Rue du Tonkin, 69100 Villeurbanne",
    distanceKm: 5,
    driveMin: 11,
  },
  {
    name: "Centres de dialyse & radiothérapie",
    address: "Agglomération lyonnaise (sur prescription)",
    distanceKm: 6,
    driveMin: 13,
  },
];

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          getMedicalBusinessSchema({
            url: `${BUSINESS.domain}${path}`,
            description:
              "Transport de patients assis conventionné CPAM entre Vaulx-en-Velin et les hôpitaux et centres de soins de la Métropole de Lyon, sur prescription médicale.",
          }),
          getBreadcrumbSchema([
            { name: "Accueil", path: "/" },
            { name: "Taxi conventionné CPAM", path },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Transport médical conventionné CPAM"
        h1="Taxi conventionné CPAM à Vaulx-en-Velin"
        subtitle="IJF Taxi assure vos trajets conventionnés CPAM entre Vaulx-en-Velin et les établissements de santé de la Métropole de Lyon : Médipôle Lyon-Villeurbanne, hôpitaux de l'Est (HCL), clinique du Tonkin et centres de dialyse ou de radiothérapie, sur prescription médicale."
        breadcrumbs={[
          { name: "Accueil", href: "/" },
          { name: "Taxi conventionné CPAM", href: path },
        ]}
      />

      <Section title="Vos destinations médicales conventionnées">
        <div className="grid gap-5 sm:grid-cols-2">
          {DESTINATIONS.map((dest) => (
            <div key={dest.name} className="rounded-2xl border border-border-subtle bg-surface p-5">
              <h3 className="text-base font-bold text-white">{dest.name}</h3>
              <p className="mt-1 text-sm text-foreground/70">{dest.address}</p>
              <p className="mt-2 text-sm font-semibold text-[#00C6FF]">
                Environ {dest.distanceKm} km · {dest.driveMin} min depuis Vaulx-en-Velin
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Comment se déroule le transport conventionné ?" muted>
        <ol className="grid gap-4 sm:grid-cols-3">
          {[
            {
              step: "1. Prescription médicale",
              text: "Votre médecin établit une prescription médicale de transport (PMT) précisant le motif du trajet.",
            },
            {
              step: "2. Réservation",
              text: "Vous nous contactez par téléphone ou WhatsApp en précisant l'heure de rendez-vous et l'adresse de prise en charge.",
            },
            {
              step: "3. Trajet aller-retour",
              text: "Nous vous conduisons à votre rendez-vous et assurons, si besoin, le retour à votre domicile à Vaulx-en-Velin ou dans les environs.",
            },
          ].map((item) => (
            <li key={item.step} className="rounded-2xl border border-border-subtle bg-surface p-5">
              <p className="text-sm font-bold text-[#00C6FF]">{item.step}</p>
              <p className="mt-2 text-sm text-foreground/70">{item.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Ce que couvre notre service">
        <ul className="grid gap-3 sm:grid-cols-2">
          {[
            "Prise en charge à domicile ou en établissement, à l'heure convenue",
            "Trajet direct vers le Médipôle Lyon-Villeurbanne, les hôpitaux de l'Est ou la clinique du Tonkin",
            "Retour organisé après consultation, dialyse, séance de radiothérapie ou sortie d'hospitalisation",
            "Facturation conforme à la convention CPAM pour le transport assis",
            "Chauffeur habitué aux accès et zones de dépose des établissements",
            "Disponibilité 24h/24 pour les rendez-vous matinaux ou urgents",
          ].map((point) => (
            <li key={point} className="flex gap-3 rounded-xl bg-surface p-4 text-sm text-foreground/80">
              <span aria-hidden="true" className="text-[#00C6FF]">
                ✓
              </span>
              {point}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-foreground/60">
          Besoin d&apos;un transfert vers une gare ou l&apos;aéroport après un rendez-vous ?
          Consultez nos pages{" "}
          <Link href="/taxi-gares-lyon" className="text-[#00C6FF] hover:underline">
            Gares de Lyon
          </Link>{" "}
          et{" "}
          <Link href="/navette-aeroport-lyon-saint-exupery" className="text-[#00C6FF] hover:underline">
            Navette Aéroport Saint-Exupéry
          </Link>
          .
        </p>
      </Section>

      <FAQSection
        items={[
          {
            question: "Le taxi peut-il déposer directement devant l'établissement de soins ?",
            answer:
              "Oui, nous connaissons les accès et zones de dépose du Médipôle, des hôpitaux de l'Est et de la clinique du Tonkin, et vous déposons au plus près de l'entrée de votre service.",
          },
          {
            question: "Quel document dois-je préparer pour un trajet conventionné ?",
            answer:
              "Munissez-vous de votre prescription médicale de transport (PMT) délivrée par votre médecin, ainsi que de votre carte Vitale et votre pièce d'identité.",
          },
          {
            question: "Peut-on réserver un aller-retour le même jour ?",
            answer:
              "Oui, indiquez-nous l'heure approximative de fin de votre rendez-vous : nous organisons votre retour vers Vaulx-en-Velin ou toute autre commune du secteur.",
          },
        ]}
      />

      <CTASection
        title="Réservez votre taxi conventionné CPAM"
        subtitle="Munissez-vous de votre prescription médicale de transport et contactez-nous pour organiser votre trajet."
      />
    </>
  );
}

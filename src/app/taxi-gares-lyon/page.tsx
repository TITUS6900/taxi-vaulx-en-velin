import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import { buildMetadata } from "@/lib/seo";
import { getBreadcrumbSchema } from "@/lib/schema";

const path = "/taxi-gares-lyon";

const GARES = [
  {
    name: "Gare de Lyon Part-Dieu",
    address: "5 Place Charles Béraudier, 69003 Lyon",
    distanceKm: 5,
    driveMin: 12,
  },
  {
    name: "Gare de Lyon Perrache",
    address: "14 Cours de Verdun Rambaud, 69002 Lyon",
    distanceKm: 9,
    driveMin: 18,
  },
  {
    name: "Gare TGV Saint-Exupéry",
    address: "69125 Colombier-Saugnieu",
    distanceKm: 22,
    driveMin: 25,
  },
];

export const metadata: Metadata = buildMetadata({
  title: "Taxi Gares de Lyon (Part-Dieu, Perrache, TGV) | IJF Taxi",
  description:
    "Taxi depuis Vaulx-en-Velin vers les gares de Lyon Part-Dieu, Perrache et la gare TGV Saint-Exupéry. Licence Lyon N°202, réservation rapide, 24h/24.",
  path,
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Accueil", path: "/" },
          { name: "Gares de Lyon", path },
        ])}
      />

      <PageHero
        eyebrow="Transferts gares & TGV"
        h1="Taxi Gares de Lyon depuis Vaulx-en-Velin"
        subtitle="IJF Taxi assure vos transferts entre Vaulx-en-Velin et les gares de Lyon Part-Dieu, Perrache et la gare TGV de l'aéroport Saint-Exupéry : réservez votre trajet à l'heure et arrivez détendu, sans stress de stationnement."
        breadcrumbs={[
          { name: "Accueil", href: "/" },
          { name: "Gares de Lyon", href: path },
        ]}
      />

      <Section title="Nos trois gares desservies">
        <div className="grid gap-5 sm:grid-cols-3">
          {GARES.map((gare) => (
            <div key={gare.name} className="rounded-2xl border border-border-subtle bg-surface p-5">
              <h3 className="text-base font-bold text-white">{gare.name}</h3>
              <p className="mt-1 text-sm text-foreground/70">{gare.address}</p>
              <p className="mt-2 text-sm font-semibold text-[#00C6FF]">
                Environ {gare.distanceKm} km · {gare.driveMin} min depuis Vaulx-en-Velin
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Pourquoi réserver votre transfert gare avec nous ?" muted>
        <ul className="grid gap-3 sm:grid-cols-2">
          {[
            "Trajet direct depuis Vaulx-en-Velin, sans correspondance",
            "Suivi des horaires pour ajuster l'heure de prise en charge en cas de retard de train",
            "Dépose au plus près des quais et zones de dépose minute",
            "Réservation à l'avance recommandée pour les TGV matinaux",
            "Véhicule confortable, adapté aux bagages",
            "Disponibilité 24h/24, 7j/7",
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

      <FAQSection
        items={[
          {
            question: "Combien de temps pour aller de Vaulx-en-Velin à la gare Part-Dieu ?",
            answer:
              "Comptez environ 12 minutes en conditions normales de circulation entre Vaulx-en-Velin et la gare de Lyon Part-Dieu.",
          },
          {
            question: "Desservez-vous aussi la gare TGV de l'aéroport Saint-Exupéry ?",
            answer:
              "Oui, nous assurons les transferts vers la gare TGV Saint-Exupéry, à environ 25 minutes de Vaulx-en-Velin, avec réservation à l'avance recommandée.",
          },
          {
            question: "Puis-je réserver un aller simple ou uniquement un aller-retour ?",
            answer:
              "Les deux sont possibles : indiquez-nous votre besoin lors de la réservation par téléphone ou WhatsApp.",
          },
        ]}
      />

      <CTASection
        title="Réservez votre taxi vers la gare"
        subtitle="Indiquez-nous votre heure de train : nous calculons l'heure de prise en charge idéale depuis Vaulx-en-Velin."
      />
    </>
  );
}

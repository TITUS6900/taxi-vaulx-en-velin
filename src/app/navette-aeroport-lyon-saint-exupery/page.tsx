import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import VehiclesSection from "@/components/VehiclesSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import { buildMetadata } from "@/lib/seo";
import { getBreadcrumbSchema } from "@/lib/schema";

const path = "/navette-aeroport-lyon-saint-exupery";

export const metadata: Metadata = buildMetadata({
  title: "Navette Aéroport Lyon Saint-Exupéry | Vaulx-en-Velin",
  description:
    "Transfert taxi entre Vaulx-en-Velin et l'aéroport Lyon-Saint Exupéry en 15-20 min. Suivi de vol, licence Lyon N°202. Réservez IJF Taxi dès maintenant.",
  path,
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Accueil", path: "/" },
          { name: "Navette Aéroport Saint-Exupéry", path },
        ])}
      />

      <PageHero
        eyebrow="Transferts gares & aéroport"
        h1="Navette Aéroport Lyon-Saint Exupéry depuis Vaulx-en-Velin"
        subtitle="IJF Taxi assure vos transferts entre Vaulx-en-Velin et l'Aéroport Lyon-Saint Exupéry en 15 à 20 minutes, pour un départ ou un retour de vol sans stress, sans souci de stationnement."
        breadcrumbs={[
          { name: "Accueil", href: "/" },
          { name: "Navette Aéroport Saint-Exupéry", href: path },
        ]}
      />

      <Section title="Votre trajet en un coup d'œil">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-border-subtle bg-surface p-5">
            <h3 className="text-sm font-bold uppercase tracking-wide text-[#00C6FF]">
              Destination
            </h3>
            <p className="mt-2 text-base font-semibold text-white">
              Aéroport Lyon-Saint Exupéry
            </p>
            <p className="text-sm text-foreground/70">69125 Colombier-Saugnieu</p>
          </div>
          <div className="rounded-2xl border border-border-subtle bg-surface p-5">
            <h3 className="text-sm font-bold uppercase tracking-wide text-[#00C6FF]">
              Durée depuis Vaulx-en-Velin
            </h3>
            <p className="mt-2 text-base font-semibold text-white">Environ 15 à 20 minutes</p>
            <p className="text-sm text-foreground/70">
              Via la Rocade Est (N346) et l&apos;autoroute A432, hors conditions de circulation
              exceptionnelles
            </p>
          </div>
        </div>
      </Section>

      <VehiclesSection muted />

      <Section title="Pourquoi réserver votre transfert avec nous ?">
        <ul className="grid gap-3 sm:grid-cols-2">
          {[
            "Trajet direct depuis Vaulx-en-Velin, sans correspondance",
            "Suivi de votre numéro de vol pour ajuster l'heure de prise en charge",
            "Dépose au terminal correspondant à votre compagnie aérienne",
            "Prise en charge à l'arrivée des vols, avec attente incluse",
            "Réservation à l'avance recommandée pour les vols matinaux",
            "Véhicule adapté aux bagages standards et cabine",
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
            question: "Combien de temps avant mon vol dois-je partir de Vaulx-en-Velin ?",
            answer:
              "Le trajet dure environ 15 à 20 minutes depuis Vaulx-en-Velin. Pour un vol international, prévoyez un départ 2h30 à 3h avant l'heure de décollage ; pour un vol national, 2h avant suffit généralement.",
          },
          {
            question: "Suivez-vous les horaires de vol en cas de retard ?",
            answer:
              "Oui, pour une prise en charge à l'aéroport, nous suivons l'état de votre vol et ajustons l'heure d'arrivée du chauffeur en conséquence.",
          },
          {
            question: "Le taxi peut-il transporter plusieurs bagages ou une famille ?",
            answer:
              "Contactez-nous en précisant le nombre de passagers et de bagages afin que nous puissions vous proposer le véhicule le plus adapté.",
          },
        ]}
      />

      <CTASection
        title="Réservez votre navette vers l'aéroport"
        subtitle="Indiquez-nous votre heure de vol : nous calculons l'heure de prise en charge idéale depuis Vaulx-en-Velin."
      />
    </>
  );
}

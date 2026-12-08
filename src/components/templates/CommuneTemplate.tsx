import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import VehiclesSection from "@/components/VehiclesSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import { BUSINESS } from "@/lib/constants";
import { getBreadcrumbSchema } from "@/lib/schema";
import { communes, type Commune } from "@/lib/data/communes";
import { MapPinIcon } from "@/components/icons";

export default function CommuneTemplate({ commune }: { commune: Commune }) {
  const path = `/taxi-${commune.slug}`;
  const neighbors = commune.neighbors
    .map((slug) => communes.find((c) => c.slug === slug))
    .filter((c): c is Commune => Boolean(c));

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Accueil", path: "/" },
          { name: "Communes desservies", path: "/#communes-desservies" },
          { name: `Taxi ${commune.name}`, path },
        ])}
      />

      <PageHero
        eyebrow={`Zone desservie · ${commune.area}`}
        h1={`Taxi ${commune.name} — Réservation avec IJF Taxi`}
        subtitle={`IJF Taxi dessert ${commune.name} (${commune.postalCode}), ${commune.areaDetail}, à environ ${commune.distanceKm} km de Vaulx-en-Velin (${commune.driveMin} min de route). Transport médical conventionné CPAM, gares de Lyon et aéroport Saint-Exupéry, disponible ${BUSINESS.openingHoursShort.toLowerCase()}.`}
        breadcrumbs={[
          { name: "Accueil", href: "/" },
          { name: "Communes desservies", href: "/#communes-desservies" },
          { name: `Taxi ${commune.name}`, href: path },
        ]}
      />

      <Section title={`${commune.name} : repères locaux et accès`}>
        <p className="mb-5 max-w-3xl text-sm leading-relaxed text-foreground/70">
          Notre chauffeur connaît parfaitement {commune.name} et ses environs, {commune.areaDetail}.
          Nous intervenons rapidement auprès des repères suivants :
        </p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {commune.landmarks.map((landmark) => (
            <li key={landmark} className="flex gap-3 rounded-xl bg-surface p-4 text-sm text-foreground/80">
              <span aria-hidden="true" className="text-[#00C6FF]">
                <MapPinIcon className="h-5 w-5" />
              </span>
              {landmark}
            </li>
          ))}
        </ul>
      </Section>

      <Section title={`Vos trajets depuis ${commune.name}`} muted>
        <div className="grid gap-4 sm:grid-cols-3">
          <Link
            href="/taxi-conventionne-cpam-vaulx-en-velin"
            className="rounded-2xl border border-border-subtle bg-surface p-5 transition hover:border-cyan-500/40"
          >
            <h3 className="text-base font-bold text-white">Transport médical CPAM</h3>
            <p className="mt-2 text-sm text-foreground/70">
              Taxi conventionné pour vos rendez-vous médicaux et sorties d&apos;hospitalisation vers
              les hôpitaux de Lyon, sur prescription.
            </p>
          </Link>
          <Link
            href="/navette-aeroport-lyon-saint-exupery"
            className="rounded-2xl border border-border-subtle bg-surface p-5 transition hover:border-cyan-500/40"
          >
            <h3 className="text-base font-bold text-white">Aéroport Saint-Exupéry</h3>
            <p className="mt-2 text-sm text-foreground/70">
              {`Comptez environ ${commune.driveMinAirport} minutes entre ${commune.name} et l'aéroport Lyon-Saint Exupéry.`}
            </p>
          </Link>
          <Link
            href="/taxi-gares-lyon"
            className="rounded-2xl border border-border-subtle bg-surface p-5 transition hover:border-cyan-500/40"
          >
            <h3 className="text-base font-bold text-white">Gares de Lyon</h3>
            <p className="mt-2 text-sm text-foreground/70">
              {`Comptez environ ${commune.driveMinGare} minutes entre ${commune.name} et la gare de Lyon Part-Dieu.`}
            </p>
          </Link>
        </div>
        <p className="mt-6 text-sm text-foreground/60">
          Pour en savoir plus sur nos services depuis Vaulx-en-Velin, consultez notre{" "}
          <Link href="/" className="text-[#00C6FF] hover:underline">
            page d&apos;accueil Taxi Vaulx-en-Velin
          </Link>
          .
        </p>
      </Section>

      <VehiclesSection />

      <Section title={`Pourquoi choisir IJF Taxi à ${commune.name} ?`}>
        <ul className="grid gap-3 sm:grid-cols-2">
          {[
            `Prise en charge rapide à ${commune.name}, à ${commune.distanceKm} km de notre base à Vaulx-en-Velin.`,
            `Licence de taxi Lyon ${BUSINESS.license} (${BUSINESS.licenseAuthority}).`,
            "Conventionnement CPAM pour le transport de patients assis.",
            "Réservation simple par téléphone ou WhatsApp, confirmation immédiate.",
            "Véhicule confortable, chauffeur professionnel connaissant bien le secteur.",
            `Disponibilité ${BUSINESS.openingHoursShort.toLowerCase()}, y compris jours fériés.`,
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
            question: `Combien de temps pour qu'un taxi arrive à ${commune.name} ?`,
            answer: `Notre base se trouve à Vaulx-en-Velin, à environ ${commune.distanceKm} km de ${commune.name} (${commune.driveMin} minutes de route). En général, le chauffeur peut être sur place rapidement après votre appel, selon le trafic et la disponibilité.`,
          },
          {
            question: `Le taxi est-il conventionné CPAM pour un trajet depuis ${commune.name} ?`,
            answer:
              "Oui. IJF Taxi est conventionné avec l'Assurance Maladie pour le transport de patients assis vers les hôpitaux et centres de soins de la Métropole de Lyon, sur présentation d'une prescription médicale de transport.",
          },
          {
            question: `Peut-on réserver un trajet vers l'aéroport ou une gare depuis ${commune.name} ?`,
            answer: `Oui, nous recommandons de réserver votre transfert à l'avance par téléphone ou WhatsApp afin de garantir votre créneau : comptez environ ${commune.driveMinAirport} minutes vers l'aéroport Saint-Exupéry et ${commune.driveMinGare} minutes vers la gare de Lyon Part-Dieu.`,
          },
        ]}
      />

      {neighbors.length > 0 ? (
        <Section title="Communes voisines desservies" muted>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {neighbors.map((neighbor) => (
              <Link
                key={neighbor.slug}
                href={`/taxi-${neighbor.slug}`}
                className="flex items-center gap-2 rounded-xl border border-border-subtle bg-surface px-4 py-3 text-sm font-medium text-foreground/80 transition hover:border-cyan-500/40"
              >
                <MapPinIcon className="h-4 w-4 shrink-0 text-[#00C6FF]" />
                {neighbor.name}
              </Link>
            ))}
          </div>
        </Section>
      ) : null}

      <CTASection
        title={`Un taxi à ${commune.name} en quelques minutes`}
        subtitle={`Appelez IJF Taxi ou écrivez-nous sur WhatsApp pour une prise en charge rapide à ${commune.name} et dans toute la Métropole de Lyon.`}
      />
    </>
  );
}

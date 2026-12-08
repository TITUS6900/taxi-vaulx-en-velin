import Section from "@/components/Section";
import { UsersIcon } from "@/components/icons";

type Vehicle = {
  title: string;
  capacity: string;
  description: string;
};

const VEHICLES: Vehicle[] = [
  {
    title: "Berline Confort",
    capacity: "Jusqu'à 4 passagers",
    description:
      "Confort, sérénité et discrétion pour tous vos trajets personnels, professionnels ou conventionnés CPAM.",
  },
  {
    title: "Van & Minibus",
    capacity: "Jusqu'à 7/8 passagers",
    description:
      "Idéal pour les familles, groupes, bagages volumineux et transferts vers l'aéroport Saint-Exupéry.",
  },
];

export default function VehiclesSection({ muted = false }: { muted?: boolean }) {
  return (
    <Section title="Nos véhicules" muted={muted}>
      <div className="grid gap-6 sm:grid-cols-2">
        {VEHICLES.map((vehicle) => (
          <div key={vehicle.title} className="rounded-2xl border border-border-subtle bg-surface p-6">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-[#0052D4] via-[#0088FF] to-[#00C6FF] text-white shadow-lg shadow-[#0088FF]/25">
              <UsersIcon className="h-6 w-6" />
            </div>
            <h3 className="text-base font-bold text-white">{vehicle.title}</h3>
            <p className="mt-1 text-sm font-semibold text-[#00C6FF]">{vehicle.capacity}</p>
            <p className="mt-2 text-sm text-foreground/70">{vehicle.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

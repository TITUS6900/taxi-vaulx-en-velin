import Link from "next/link";
import { communes, type Commune } from "@/lib/data/communes";
import { MapPinIcon } from "@/components/icons";

export default function ZoneGrid({ items = communes }: { items?: Commune[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
      {items.map((commune) => (
        <Link
          key={commune.slug}
          href={`/taxi-${commune.slug}`}
          className="flex items-start gap-2.5 rounded-xl border border-border-subtle bg-surface px-4 py-3 transition hover:border-cyan-500/40"
        >
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-medical-light text-[#00C6FF]">
            <MapPinIcon className="h-4 w-4" />
          </span>
          <span>
            <span className="block text-sm font-medium text-white/90">{commune.name}</span>
            <span className="block text-xs font-normal text-foreground/50">
              ~{commune.distanceKm} km · {commune.driveMin} min
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}

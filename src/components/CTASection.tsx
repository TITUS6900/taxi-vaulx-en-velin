import { BUSINESS } from "@/lib/constants";

export default function CTASection({
  title = "Réservez votre taxi en un appel",
  subtitle = "Chauffeur licencié, véhicule confortable, prise en charge rapide dans toute la Métropole de Lyon.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden border-t border-slate-800 bg-[#0B101D]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 50% 100%, rgba(0,198,255,0.14), transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-4 py-12 text-center sm:px-6">
        <h2 className="bg-gradient-to-b from-white via-slate-100 to-[#9CA3AF] bg-clip-text text-2xl font-extrabold text-transparent sm:text-3xl">
          {title}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-slate-300">{subtitle}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00C6FF] to-[#0052D4] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:brightness-110"
          >
            Appeler {BUSINESS.phoneDisplay}
          </a>
          <a
            href={BUSINESS.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-500"
          >
            Réserver sur WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

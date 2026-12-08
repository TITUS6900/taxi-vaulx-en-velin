import Link from "next/link";
import { BUSINESS } from "@/lib/constants";
import { ClockIcon, CreditCardIcon, PhoneIcon, ShieldCheckIcon, UsersIcon, WhatsAppIcon } from "@/components/icons";

type Breadcrumb = { name: string; href: string };

const REASSURANCE = [
  { label: "24/7 Disponible", Icon: ClockIcon },
  { label: "8 Places max", Icon: UsersIcon },
  { label: "Tarif garanti", Icon: ShieldCheckIcon },
  { label: "CB Acceptée", Icon: CreditCardIcon },
];

export default function PageHero({
  eyebrow,
  h1,
  subtitle,
  breadcrumbs,
  showActions = true,
}: {
  eyebrow?: string;
  h1: string;
  subtitle: string;
  breadcrumbs: Breadcrumb[];
  showActions?: boolean;
}) {
  return (
    <section className="relative overflow-hidden bg-[#060911]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(0,198,255,0.16), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-14">
        <nav aria-label="Fil d'Ariane" className="mb-4 flex flex-wrap gap-x-1 text-xs text-slate-400">
          {breadcrumbs.map((crumb, index) => (
            <span key={crumb.href} className="flex items-center gap-1">
              {index > 0 && <span aria-hidden="true">/</span>}
              {index === breadcrumbs.length - 1 ? (
                <span aria-current="page" className="font-medium text-slate-200">
                  {crumb.name}
                </span>
              ) : (
                <Link href={crumb.href} className="hover:text-[#00C6FF]">
                  {crumb.name}
                </Link>
              )}
            </span>
          ))}
        </nav>

        {eyebrow ? (
          <p className="mb-3 inline-flex rounded-full border border-cyan-500/30 bg-cyan-950/50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-cyan-300">
            {eyebrow}
          </p>
        ) : null}

        <h1 className="max-w-3xl bg-gradient-to-b from-white via-slate-100 to-[#9CA3AF] bg-clip-text text-3xl font-extrabold leading-tight tracking-tight text-transparent sm:text-4xl">
          {h1}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-300">{subtitle}</p>

        {showActions ? (
          <>
            <div className="mt-7 flex gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#00C6FF] to-[#0052D4] px-4 py-4 text-base font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:brightness-110 sm:flex-none sm:px-8"
              >
                <PhoneIcon className="h-5 w-5" />
                Appeler
              </a>
              <a
                href={BUSINESS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-4 py-4 text-base font-bold text-white shadow-lg transition hover:bg-emerald-500 sm:flex-none sm:px-8"
              >
                <WhatsAppIcon className="h-5 w-5" />
                WhatsApp
              </a>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
              {REASSURANCE.map(({ label, Icon }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/70 px-2 py-3 text-center backdrop-blur-md transition hover:border-cyan-500/40"
                >
                  <Icon className="h-5 w-5 text-[#00C6FF]" />
                  <span className="text-xs font-semibold text-slate-200">{label}</span>
                </div>
              ))}
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
}

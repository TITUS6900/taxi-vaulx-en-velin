import Link from "next/link";
import Logo from "@/components/Logo";
import { BUSINESS, LEGAL_ENTITY } from "@/lib/constants";
import { communes } from "@/lib/data/communes";
import { serviceLinks } from "@/lib/data/services";
import { EmailIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";

export default function Footer() {
  const estLyonnais = communes.filter((c) => c.area === "Est Lyonnais");
  const cotiereAin = communes.filter((c) => c.area === "Côtière & Ain");

  return (
    <footer className="border-t border-border-subtle bg-surface-muted pb-quickbar">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <nav aria-label="Services">
            <p className="text-sm font-bold uppercase tracking-wide text-[#00C6FF]">Services</p>
            <ul className="mt-3 space-y-2 text-sm text-foreground/70">
              <li>
                <Link href="/" className="hover:text-[#00C6FF]">
                  Taxi Vaulx-en-Velin (accueil)
                </Link>
              </li>
              {serviceLinks.map((item) => (
                <li key={item.slug}>
                  <Link href={`/${item.slug}`} className="hover:text-[#00C6FF]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Communes Est Lyonnais">
            <p className="text-sm font-bold uppercase tracking-wide text-[#00C6FF]">
              Communes Est Lyonnais
            </p>
            <ul className="mt-3 space-y-2 text-sm text-foreground/70">
              {estLyonnais.map((commune) => (
                <li key={commune.slug}>
                  <Link href={`/taxi-${commune.slug}`} className="hover:text-[#00C6FF]">
                    Taxi {commune.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Communes Côtière et Ain">
            <p className="text-sm font-bold uppercase tracking-wide text-[#00C6FF]">
              Communes Côtière &amp; Ain
            </p>
            <ul className="mt-3 space-y-2 text-sm text-foreground/70">
              {cotiereAin.map((commune) => (
                <li key={commune.slug}>
                  <Link href={`/taxi-${commune.slug}`} className="hover:text-[#00C6FF]">
                    Taxi {commune.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-[#00C6FF]">
              Informations légales &amp; Contact
            </p>
            <div className="mt-3">
              <Logo withWordmark size={38} />
            </div>
            <p className="mt-3 text-sm text-foreground/70">
              {`${LEGAL_ENTITY.legalForm} — Licence de taxi Lyon ${BUSINESS.license} (${BUSINESS.licenseAuthority}).`}
            </p>
            <p className="mt-1 text-sm text-foreground/70">{BUSINESS.openingHoursShort}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0052D4] via-[#0088FF] to-[#00C6FF] px-3.5 py-2 text-xs font-bold text-white shadow-lg shadow-[#0088FF]/25"
              >
                <PhoneIcon className="h-3.5 w-3.5" />
                {BUSINESS.phoneDisplay}
              </a>
              <a
                href={BUSINESS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-2 text-xs font-bold text-white"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                WhatsApp
              </a>
              <a
                href={BUSINESS.emailHref}
                className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-3.5 py-2 text-xs font-bold text-foreground/80"
              >
                <EmailIcon className="h-3.5 w-3.5" />
                E-mail
              </a>
            </div>
            <ul className="mt-4 space-y-1.5 text-sm text-foreground/70">
              <li>
                <Link href="/mentions-legales" className="hover:text-[#00C6FF]">
                  Mentions légales
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border-subtle pt-6 text-xs text-foreground/60">
          <p>
            {`© ${new Date().getFullYear()} ${BUSINESS.name} — exploité par ${LEGAL_ENTITY.companyName} (${LEGAL_ENTITY.legalForm}). Licence de taxi Lyon ${BUSINESS.license} (${BUSINESS.licenseAuthority}). Tous droits réservés.`}
          </p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMenu } from "@/components/MenuProvider";
import { BUSINESS } from "@/lib/constants";
import { serviceLinks } from "@/lib/data/services";
import { communes } from "@/lib/data/communes";
import { HomeIcon, MapPinIcon, MenuIcon, PhoneIcon, PlaneIcon } from "@/components/icons";

/**
 * Navigation inférieure fixe façon application mobile (5 onglets, bouton
 * "Appeler" central surélevé). L'onglet "Menu" ouvre le même tiroir latéral
 * que le bouton Burger du Header (état partagé via MenuProvider).
 */
export default function BottomNav() {
  const pathname = usePathname();
  const { isOpen, open } = useMenu();

  const isHome = pathname === "/";
  const isServices = serviceLinks.some((l) => pathname === `/${l.slug}`);
  const isCommunes = communes.some((c) => pathname === `/taxi-${c.slug}`);

  const tabClass = (active: boolean) =>
    `flex flex-col items-center justify-center gap-1 py-2 text-[10.5px] font-semibold ${
      active ? "text-[#00C6FF]" : "text-foreground/55"
    }`;

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border-subtle bg-surface/95 backdrop-blur safe-bottom md:hidden"
      aria-label="Navigation principale"
    >
      <div className="mx-auto grid max-w-md grid-cols-5 items-end px-1">
        <Link href="/" className={tabClass(isHome)}>
          <HomeIcon className="h-6 w-6" />
          Accueil
        </Link>

        <Link href="/#services" className={tabClass(isServices)}>
          <PlaneIcon className="h-6 w-6" />
          Services
        </Link>

        <div className="relative flex flex-col items-center justify-end">
          <a
            href={BUSINESS.phoneHref}
            className="absolute -top-7 inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#0052D4] via-[#0088FF] to-[#00C6FF] text-white shadow-lg shadow-[#0088FF]/40 ring-4 ring-surface transition active:scale-95"
            aria-label="Appeler IJF Taxi"
          >
            <PhoneIcon className="h-6 w-6" />
          </a>
          <span className="pt-9 text-[10.5px] font-semibold text-foreground/55">Appeler</span>
        </div>

        <Link href="/#communes-desservies" className={tabClass(isCommunes)}>
          <MapPinIcon className="h-6 w-6" />
          Communes
        </Link>

        <button type="button" onClick={open} className={tabClass(isOpen)}>
          <MenuIcon className="h-6 w-6" />
          Menu
        </button>
      </div>
    </nav>
  );
}

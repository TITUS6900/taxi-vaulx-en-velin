import Image from "next/image";

type LogoProps = {
  size?: number;
  withWordmark?: boolean;
};

/**
 * Macaron rond pur (public/logo.jpg) : fond noir du logo fusionne avec le
 * fond sombre du site, sans cadre ni fond ajoutés.
 */
export default function Logo({ size = 44, withWordmark = false }: LogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className="relative inline-block aspect-square shrink-0 overflow-hidden rounded-full"
        style={{ width: size, height: size }}
      >
        <Image
          src="/logo.jpg"
          alt="Logo IJF Taxi Vaulx-en-Velin"
          fill
          sizes={`${size}px`}
          className="object-cover"
          priority
        />
      </span>
      {withWordmark ? (
        <span className="flex flex-col leading-tight">
          <span className="text-base font-extrabold tracking-tight text-white">IJF TAXI</span>
          <span className="text-[11px] font-medium text-[#00C6FF]">
            Vaulx-en-Velin · Licence N°202
          </span>
        </span>
      ) : null}
    </span>
  );
}

import type { Metadata } from "next";
import { BUSINESS } from "@/lib/constants";

export function buildMetadata({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
}: {
  title: string;
  description: string;
  path: string;
  /** Titre dédié au partage social (WhatsApp, SMS, réseaux), si différent du <title> SEO. */
  ogTitle?: string;
  /** Description dédiée au partage social, si différente de la description SEO. */
  ogDescription?: string;
}): Metadata {
  const url = `${BUSINESS.domain}${path}`;
  const ogImageUrl = `${BUSINESS.domain}/og-image.jpg`;
  const resolvedOgTitle = ogTitle ?? title;
  const resolvedOgDescription = ogDescription ?? description;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      url,
      siteName: "IJF Taxi Vaulx-en-Velin",
      locale: "fr_FR",
      type: "website",
      images: [
        { url: ogImageUrl, width: 1200, height: 630, alt: "Logo IJF Taxi Vaulx-en-Velin" },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: [ogImageUrl],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

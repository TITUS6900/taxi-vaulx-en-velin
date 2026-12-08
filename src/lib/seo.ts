import type { Metadata } from "next";
import { BUSINESS } from "@/lib/constants";

export function buildMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `${BUSINESS.domain}${path}`;
  const logoUrl = `${BUSINESS.domain}/logo.jpg`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: BUSINESS.name,
      locale: "fr_FR",
      type: "website",
      images: [{ url: logoUrl, width: 1671, height: 941, alt: BUSINESS.name }],
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: [logoUrl],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

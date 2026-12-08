import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import NavDrawer from "@/components/NavDrawer";
import CookieConsent from "@/components/CookieConsent";
import { MenuProvider } from "@/components/MenuProvider";
import JsonLd from "@/components/JsonLd";
import { BUSINESS, LEGAL_ENTITY } from "@/lib/constants";
import { getTaxiServiceSchema } from "@/lib/schema";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.domain),
  title: {
    default: `${BUSINESS.name} — Taxi Vaulx-en-Velin (69120), licence Lyon ${BUSINESS.license}`,
    template: `%s`,
  },
  description:
    "IJF Taxi, taxi à Vaulx-en-Velin (69120) : transport médical conventionné CPAM, gares de Lyon et aéroport Saint-Exupéry. Licence Lyon N°202, disponible 24h/24.",
  applicationName: BUSINESS.name,
  manifest: "/manifest.webmanifest",
  keywords: [
    "taxi Vaulx-en-Velin",
    "taxi conventionné CPAM",
    "taxi aéroport Lyon Saint-Exupéry",
    "taxi gare Part-Dieu",
    "taxi Carré de Soie",
    "taxi Est Lyonnais",
  ],
  authors: [{ name: LEGAL_ENTITY.companyName }],
  formatDetection: {
    telephone: true,
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: BUSINESS.domain,
    siteName: "IJF Taxi Vaulx-en-Velin",
    title: "IJF Taxi Vaulx-en-Velin — Chauffeur Taxi 24h/7j & Aéroport",
    description:
      "Taxi conventionné CPAM à Vaulx-en-Velin (Licence Lyon N°202). Navettes Aéroport Lyon Saint-Exupéry, gares Part-Dieu/Perrache et toutes distances 24h/7j.",
    images: [
      {
        url: `${BUSINESS.domain}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Logo IJF Taxi Vaulx-en-Velin",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "IJF Taxi Vaulx-en-Velin — Chauffeur Taxi 24h/7j & Aéroport",
    description:
      "Taxi conventionné CPAM à Vaulx-en-Velin (Licence Lyon N°202). Navettes Aéroport Lyon Saint-Exupéry, gares Part-Dieu/Perrache et toutes distances 24h/7j.",
    images: [`${BUSINESS.domain}/og-image.jpg`],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#060911",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <JsonLd data={getTaxiServiceSchema()} />
        <MenuProvider>
          <Header />
          <main className="flex-1 pb-quickbar">{children}</main>
          <Footer />
          <BottomNav />
          <NavDrawer />
        </MenuProvider>
        <CookieConsent />
      </body>
    </html>
  );
}

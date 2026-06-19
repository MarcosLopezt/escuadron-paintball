import type { Metadata } from "next";
import { Black_Ops_One, Inter } from "next/font/google";
import "./globals.css";

const display = Black_Ops_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const SITE_URL = "https://escuadronpaintball.com.ar";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Escuadrón Paintball | Paintball en Benavidez, Buenos Aires",
    template: "%s | Escuadrón Paintball",
  },
  description:
    "Escuadrón Paintball en Benavidez, Buenos Aires. Especialistas en cumpleaños, eventos grupales y empresas. 4.4★ con 252 reseñas en Google. Reservá tu turno.",
  keywords: [
    "paintball",
    "paintball Benavidez",
    "paintball Buenos Aires",
    "cumpleaños paintball",
    "eventos paintball",
    "paintball Tigre",
    "Escuadrón Paintball",
  ],
  authors: [{ name: "Escuadrón Paintball" }],
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: SITE_URL,
    siteName: "Escuadrón Paintball",
    title: "Escuadrón Paintball | Paintball en Benavidez, Buenos Aires",
    description:
      "Especialistas en cumpleaños y eventos grupales. La batalla te espera. Reservá tu turno en Benavidez, Buenos Aires.",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 630,
        alt: "Batalla de paintball en Escuadrón Paintball",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Escuadrón Paintball | Benavidez, Buenos Aires",
    description:
      "Especialistas en cumpleaños y eventos grupales. La batalla te espera.",
    images: ["/images/hero.jpg"],
  },
  robots: { index: true, follow: true },
  category: "recreation",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: "Escuadrón Paintball",
  description:
    "Cancha de paintball en Benavidez especializada en cumpleaños y eventos grupales.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Sta. Marta 3237",
    addressLocality: "Benavidez",
    addressRegion: "Buenos Aires",
    postalCode: "B1621",
    addressCountry: "AR",
  },
  telephone: "+54 11 3157-4151",
  openingHours: "Mo-Su 10:00-20:00",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.4",
    reviewCount: "252",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-AR" className={`${display.variable} ${body.variable}`}>
      <body className="font-body antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

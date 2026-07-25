import type { Metadata } from "next";
import { displayFont, bodyFont, monoFont } from "@/lib/fonts";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { contacto } from "@/data/contacto";
import { empresa } from "@/data/empresa";
import { redes } from "@/data/redes";
import { testimonios } from "@/data/testimonios";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://kactuspub.cl"),
  title: {
    default: "Fiesta Retro Iquique — Kactus Pub | Música 80's, 90's y 2000's",
    template: "%s | Kactus Pub",
  },
  description:
    "La fiesta retro permanente de Iquique. Todos los sábados, música de los 80's, 90's y 2000's en Kactus Pub. Salón bailable, reservas por WhatsApp y arriendo para eventos privados y corporativos.",
  keywords: [
    "fiesta retro Iquique",
    "música 80 y 90 Iquique",
    "discoteca retro Iquique",
    "salón bailable Iquique",
    "qué hacer el sábado en Iquique",
    "fiesta 80 90 2000 Iquique",
  ],
  openGraph: {
    title: "Fiesta Retro Iquique — Kactus Pub",
    description:
      "La fiesta retro permanente de Iquique: música de los 80's, 90's y 2000's, todos los sábados.",
    url: "https://kactuspub.cl",
    siteName: "Kactus Pub",
    locale: "es_CL",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Kactus Pub — Iquique",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fiesta Retro Iquique — Kactus Pub",
    description:
      "La fiesta retro permanente de Iquique: música de los 80's, 90's y 2000's, todos los sábados.",
    images: ["/og-image.jpg"],
  },
};

/**
 * Datos estructurados Schema.org (JSON-LD), tipo NightClub — le confirma a
 * Google qué tipo de negocio es, su horario, sus redes y su calificación
 * real (calculada desde data/testimonios.ts, nunca inventada), para que
 * aparezca mejor en resultados de búsqueda (rich snippets, Google Maps,
 * etc.). Se arma dinámicamente desde los archivos de data — nunca hay que
 * editar este archivo a mano para actualizar esto.
 */
function StructuredData() {
  const ratingSum = testimonios.reduce((sum, t) => sum + t.rating, 0);
  const ratingAverage = (ratingSum / testimonios.length).toFixed(1);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NightClub",
    name: empresa.nombre,
    description:
      "Fiesta retro permanente en Iquique: música de los 80's, 90's y 2000's todos los sábados.",
    image: "https://kactuspub.cl/og-image.jpg",
    url: "https://kactuspub.cl",
    telephone: `+${contacto.whatsappNumber}`,
    email: contacto.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Iquique",
      addressCountry: "CL",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: contacto.scheduleSchema.dayOfWeek,
      opens: contacto.scheduleSchema.opens,
      closes: contacto.scheduleSchema.closes,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: ratingAverage,
      reviewCount: testimonios.length,
    },
    sameAs: redes
      .filter((r) => r.href.startsWith("http"))
      .map((r) => r.href),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}
    >
      <head>
        <StructuredData />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

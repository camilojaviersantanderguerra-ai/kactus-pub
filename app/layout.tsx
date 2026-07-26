import type { Metadata } from "next";
import Script from "next/script";
import { displayFont, bodyFont, monoFont } from "@/lib/fonts";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { contacto } from "@/data/contacto";
import { empresa } from "@/data/empresa";
import { redes } from "@/data/redes";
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
  // Meta tag de verificación de dominio (kactuspub.cl) para Meta Business
  // Manager — necesaria para Aggregated Event Measurement / eventos de
  // conversión priorizados en iOS14+. ID del dominio en Meta: 2246109892874422.
  other: {
    "facebook-domain-verification": "rkhoxyas52o7o6cimkshhlz285cjk8",
  },
};

/**
 * Datos estructurados Schema.org (JSON-LD), tipo NightClub — le confirma a
 * Google qué tipo de negocio es, su horario, sus redes y su calificación
 * real de Google Business Profile (data/empresa.ts), para que aparezca
 * mejor en resultados de búsqueda (rich snippets, Google Maps, etc.). Se
 * arma dinámicamente desde los archivos de data — nunca hay que editar
 * este archivo a mano para actualizar esto.
 */
function StructuredData() {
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
      ratingValue: empresa.googleRating.valor,
      reviewCount: empresa.googleRating.reseñas,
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

/**
 * Meta Pixel (conjunto de datos "Kactus Pub - Pixel Sitio Web", ID
 * 1326072976350014) — reemplaza al pixel legado "Mistic Eventos
 * Producciones" que nunca llegó a instalarse (0 eventos recibidos desde su
 * creación en 2024). Se usa next/script con strategy="afterInteractive"
 * (mejor práctica de Next.js para scripts de terceros: no bloquea el
 * render inicial) en vez de una etiqueta <script> plana. Dispara PageView
 * automáticamente en cada carga/navegación.
 */
function MetaPixel() {
  return (
    <>
      <Script id="meta-pixel-base" strategy="afterInteractive">
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '1326072976350014');
          fbq('track', 'PageView');
        `}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src="https://www.facebook.com/tr?id=1326072976350014&ev=PageView&noscript=1"
          alt=""
        />
      </noscript>
    </>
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
        <MetaPixel />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

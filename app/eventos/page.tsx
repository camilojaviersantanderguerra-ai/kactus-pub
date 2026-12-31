import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTAButton } from "@/components/ui/CTAButton";
import { TarjetaEspacio } from "@/components/ui/TarjetaEspacio";
import { Cotizador } from "@/components/ui/Cotizador";
import { FaqJsonLd } from "@/components/ui/FaqJsonLd";
import { FAQ } from "@/components/sections/FAQ";
import { espacios, extrasArriendo, faqArriendo, pasosArriendo, usosArriendo } from "@/data/arriendo";
import { contacto, whatsappHrefEventos } from "@/data/contacto";

export const metadata: Metadata = {
  title: "Arriendo de local para eventos en Iquique",
  description:
    "Arrienda Kactus para tu evento privado o de empresa en Iquique: salón de 300 m² con pista y escenario desde $400.000, terraza de 200 m² desde $200.000. De domingo a viernes.",
  alternates: { canonical: "/eventos" },
  openGraph: {
    title: "Arrienda Kactus para tu evento en Iquique",
    description: "Salón de 300 m² y terraza de 200 m² en Patricio Lynch 1340. De domingo a viernes.",
    url: "https://kactuspub.cl/eventos",
    images: ["/eventos/pista-baile-vacia.jpg"],
  },
};

const fotos = [
  { src: "/eventos/salon-hacia-escenario.jpg", alt: "Salón de Kactus con mesas montadas, mirando al escenario" },
  { src: "/galeria/terraza-con-publico.jpg", alt: "Terraza de Kactus con público y pantalla" },
  { src: "/eventos/terraza-de-dia.jpg", alt: "Tarima de la terraza de Kactus de día" },
  { src: "/galeria/consola-sonido.jpg", alt: "Consola de sonido de Kactus" },
];

export default function EventosPage() {
  return (
    <>
      <FaqJsonLd items={faqArriendo} />

      <section className="relative flex min-h-[78svh] items-end overflow-hidden bg-base pt-32">
        <Image src="/eventos/pista-baile-vacia.jpg" alt="Salón de Kactus listo para un evento" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-base via-black/60 to-black/40" />
        <div className="relative mx-auto flex w-full max-w-7xl flex-col items-start gap-6 px-6 pb-16">
          <h1 className="fluid-h1 max-w-4xl font-display font-bold text-ink">Tu evento, en la pista de Kactus</h1>
          <p className="max-w-xl font-body text-lg text-ink/85">
            Arriendo para eventos privados y de empresa en {contacto.address}. De domingo a viernes.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <CTAButton href="#cotizar">Cotizar mi evento</CTAButton>
            <CTAButton href={whatsappHrefEventos} variant="outline-green" external pixelEvent="Lead">
              Escribir por WhatsApp
            </CTAButton>
          </div>
        </div>
      </section>

      <section id="espacios" className="scroll-mt-16 bg-base py-20 sm:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6">
          <SectionHeading kicker="Espacios y valores base" title="Elige tu espacio" description={extrasArriendo} />
          <div className="grid gap-6 md:grid-cols-2">
            {espacios.map((e) => (
              <TarjetaEspacio key={e.nombre} espacio={e} />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {fotos.map((f) => (
              <div key={f.src} className="relative aspect-square overflow-hidden rounded-2xl border border-hairline">
                <Image src={f.src} alt={f.alt} fill sizes="(min-width: 1024px) 290px, 45vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-base-soft py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2">
          <div className="flex flex-col gap-7">
            <SectionHeading title="Para qué lo arriendan" />
            <ul className="flex flex-wrap gap-2.5">
              {usosArriendo.map((u) => (
                <li key={u} className="rounded-full border border-white/15 px-4 py-2 font-body text-sm text-ink">
                  {u}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-7">
            <SectionHeading title="Cómo funciona" />
            <ol className="flex flex-col gap-6">
              {pasosArriendo.map((p, i) => (
                <li key={p.titulo} className="flex gap-5">
                  <span className="font-display text-2xl font-bold text-neon-green">{i + 1}</span>
                  <div>
                    <h3 className="font-body text-lg font-semibold text-ink">{p.titulo}</h3>
                    <p className="font-body text-ink-muted">{p.texto}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="cotizar" className="scroll-mt-16 bg-base py-20 sm:py-28">
        <div className="mx-auto flex max-w-4xl flex-col gap-10 px-6">
          <SectionHeading title="Cotiza tu evento" description="Déjanos tus datos y te llamamos para ver fechas y armar tu propuesta." />
          <Cotizador />
        </div>
      </section>

      <FAQ items={faqArriendo} />
    </>
  );
}

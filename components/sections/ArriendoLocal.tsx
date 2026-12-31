"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTAButton } from "@/components/ui/CTAButton";
import { TarjetaEspacio } from "@/components/ui/TarjetaEspacio";
import { espacios, extrasArriendo } from "@/data/arriendo";
import { whatsappHrefEventos } from "@/data/contacto";
import { fadeUp } from "@/lib/animaciones";

/**
 * Resumen del arriendo en la portada: segunda audiencia del sitio (eventos
 * privados y de empresa). El detalle y el formulario viven en /eventos.
 */
export function ArriendoLocal() {
  return (
    <section id="arriendo" className="scroll-mt-16 bg-base py-20 sm:py-28">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={fadeUp}
        className="mx-auto flex max-w-7xl flex-col items-center gap-12 px-6"
      >
        <SectionHeading
          kicker="De domingo a viernes"
          title="Arrienda Kactus para tu evento"
          description="Cumpleaños, aniversarios, fiestas de empresa y reencuentros, en un local que ya tiene la pista, el sonido y la historia."
          align="center"
        />
        <div className="grid w-full gap-6 md:grid-cols-2">
          {espacios.map((e) => (
            <TarjetaEspacio key={e.nombre} espacio={e} />
          ))}
        </div>
        <p className="max-w-2xl text-center font-body text-sm text-ink-muted">{extrasArriendo}</p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <CTAButton href="/eventos#cotizar" variant="gold">
            Cotizar mi evento
          </CTAButton>
          <CTAButton href={whatsappHrefEventos} variant="outline-green" external pixelEvent="Lead">
            Escribir por WhatsApp
          </CTAButton>
        </div>
      </motion.div>
    </section>
  );
}

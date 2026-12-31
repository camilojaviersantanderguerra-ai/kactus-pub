"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTAButton } from "@/components/ui/CTAButton";
import { whatsappHrefCumple } from "@/data/contacto";
import { fadeUp } from "@/lib/animaciones";

const beneficios = [
  "El cumpleañero entra gratis",
  "Le cantamos con la torta mecánica de Kactus",
  "Mesa más grande para tu grupo, avisando con anticipación",
  "Un sector decorado con un detalle de Feliz Cumpleaños",
];

/** Cumpleaños dentro del Sábado Retro (no confundir con el arriendo del local). */
export function Cumpleanos() {
  return (
    <section id="cumpleanos" className="scroll-mt-16 bg-base-soft py-20 sm:py-28">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeUp}
        className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center lg:gap-16"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-hairline sm:aspect-[16/11] lg:aspect-[5/6]">
          <Image
            src="/galeria/torta-cumpleanos-kactus.jpg"
            alt="Torta mecánica de cumpleaños de Kactus Pub"
            fill
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-7">
          <SectionHeading
            kicker="Los sábados"
            title="Celebra tu cumpleaños bailando"
            description="Junta a tu grupo y ven a celebrar en plena Fiesta Retro. Nosotros ponemos la torta, la música y la pista."
          />
          <ul className="flex flex-col gap-3.5">
            {beneficios.map((b) => (
              <li key={b} className="flex items-start gap-3 font-body text-ink">
                <Check size={20} className="mt-0.5 shrink-0 text-neon-green" />
                {b}
              </li>
            ))}
          </ul>
          <div>
            <CTAButton href={whatsappHrefCumple} variant="gold" external>
              Avisar mi cumpleaños
            </CTAButton>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

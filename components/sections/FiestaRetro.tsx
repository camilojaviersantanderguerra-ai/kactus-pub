"use client";

import { motion } from "framer-motion";
import { Music2, Clock, Users2 } from "lucide-react";
import { fiestaRetro } from "@/data/fiesta-retro";
import { contacto } from "@/data/contacto";
import { CTAButton } from "@/components/ui/CTAButton";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const gridContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

/**
 * Sección "Fiesta Retro Iquique" — contenido SEO, complementario a Eventos.
 * Eventos es la tarjeta visual/conversión; esta sección es el texto largo
 * que Google indexa para posicionar a Kactus Pub en búsquedas de "fiesta
 * retro Iquique", "música 80 90 Iquique", etc. Usa H2/H3 reales (no solo
 * texto grande) para que la jerarquía tenga sentido semántico.
 */
export function FiestaRetro() {
  return (
    <section id="fiesta-retro-iquique" className="bg-base-soft py-24 sm:py-32">
      <div className="mx-auto flex max-w-4xl flex-col gap-14 px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
          className="flex flex-col gap-4 text-center"
        >
          <span className="fluid-eyebrow font-mono text-[11px] uppercase text-neon-green">
            <span className="eyebrow-rule" />
            Todos los sábados, sin excepción
          </span>
          <h2 className="fluid-h2 font-display font-bold text-ink">Fiesta Retro Iquique</h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={gridContainer}
          className="flex flex-col gap-10"
        >
          <motion.div variants={fadeUp} className="flex flex-col gap-3">
            <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
              ¿Qué es la Fiesta Retro de Kactus Pub?
            </h3>
            <p className="font-body text-[1rem] text-ink-muted sm:text-lg">{fiestaRetro.queEs}</p>
          </motion.div>

          <motion.div variants={fadeUp} className="flex flex-col gap-3">
            <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
              La fiesta retro permanente de Iquique
            </h3>
            <p className="font-body text-[1rem] text-ink-muted sm:text-lg">
              {fiestaRetro.porQuePermanente}
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="grid gap-6 sm:grid-cols-3">
            <div className="flex flex-col gap-2 rounded-2xl border border-hairline bg-base p-6">
              <Music2 className="text-neon-purple" size={22} />
              <h3 className="font-display text-base font-bold text-ink">Qué música</h3>
              <p className="font-body text-sm text-ink-muted">80's, 90's y 2000's, con DJ en vivo.</p>
            </div>
            <div className="flex flex-col gap-2 rounded-2xl border border-hairline bg-base p-6">
              <Clock className="text-neon-green" size={22} />
              <h3 className="font-display text-base font-bold text-ink">Horario</h3>
              <p className="font-body text-sm text-ink-muted">{contacto.schedule}</p>
            </div>
            <div className="flex flex-col gap-2 rounded-2xl border border-hairline bg-base p-6">
              <Users2 className="text-gold" size={22} />
              <h3 className="font-display text-base font-bold text-ink">A quién le encanta</h3>
              <p className="font-body text-sm text-ink-muted">{fiestaRetro.edades}</p>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="flex flex-col gap-5">
            <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
              Preguntas frecuentes sobre la Fiesta Retro
            </h3>
            <div className="flex flex-col gap-5">
              {fiestaRetro.faq.map((item) => (
                <div key={item.pregunta} className="border-b border-hairline pb-5">
                  <p className="font-body text-[1rem] font-semibold text-ink">{item.pregunta}</p>
                  <p className="mt-1.5 font-body text-sm text-ink-muted">{item.respuesta}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="flex flex-col items-center gap-4 pt-2 text-center">
            <p className="font-body text-sm text-ink-muted">
              Mira fotos reales de nuestra Fiesta Retro en la{" "}
              <a href="#galeria" className="text-neon-green underline underline-offset-4">
                galería
              </a>
              , o reserva tu mesa directo por WhatsApp.
            </p>
            <CTAButton href="#contacto" variant="gold">
              Reservar mi mesa
            </CTAButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

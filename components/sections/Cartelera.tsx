"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CountdownTimer } from "@/components/ui/CountdownTimer";
import { CTAButton } from "@/components/ui/CTAButton";
import { siempreIncluye, valoresSabado, type FiestaEspecial } from "@/data/cartelera";
import { contacto, whatsappCon, whatsappHref } from "@/data/contacto";
import { abiertoAhora, fechaChile, fechaLarga, fiestaVigente, proximoSabado } from "@/lib/fechas";
import { fadeUp } from "@/lib/animaciones";
import { cn } from "@/lib/utils";

interface Estado {
  fiesta: FiestaEspecial | null;
  sabado: { fecha: string; abre: Date };
  valoresVigentes: boolean;
  objetivo: Date;
  yaAbrio: boolean;
  abierto: boolean;
}

function calcular(): Estado {
  const ahora = new Date();
  const fiesta = fiestaVigente(ahora);
  const sabado = proximoSabado(ahora);
  const hoy = fechaChile(ahora);
  const abreFiesta = fiesta ? new Date(fiesta.abre) : null;
  return {
    fiesta,
    sabado,
    valoresVigentes: hoy >= valoresSabado.desde && sabado.fecha <= valoresSabado.hasta,
    objetivo: abreFiesta ?? sabado.abre,
    yaAbrio: abreFiesta ? abreFiesta.getTime() <= ahora.getTime() : false,
    abierto: !fiesta && abiertoAhora(ahora),
  };
}

/**
 * Cartelera: próxima fecha, cuenta regresiva y valores. Todo sale de
 * data/cartelera.ts y se calcula con la hora de Chile, así que ni las fiestas
 * pasadas ni los precios vencidos quedan publicados.
 */
export function Cartelera() {
  const [estado, setEstado] = useState<Estado | null>(null);
  useEffect(() => setEstado(calcular()), []);

  const fiesta = estado?.fiesta ?? null;
  const mostrarValores = estado === null || estado.valoresVigentes;

  return (
    <section id="cartelera" className="scroll-mt-16 bg-base py-20 sm:py-28">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 px-6">
        <SectionHeading
          kicker="Cartelera y valores"
          title={fiesta ? fiesta.nombre : estado?.abierto ? "Estamos abiertos" : "Tu próximo sábado"}
          description={
            fiesta
              ? fiesta.cuando
              : estado?.abierto
                ? `Hoy hasta las 04:30, en ${contacto.address}. ¡Te esperamos!`
                : estado
                ? `Abrimos el ${fechaLarga(estado.sabado.fecha)} desde las 22:30, en ${contacto.address}.`
                : `Sábados desde las 22:30, en ${contacto.address}.`
          }
          align="center"
        />

        {estado && !estado.yaAbrio && !estado.abierto && <CountdownTimer target={estado.objetivo} />}

        {fiesta && (
          <div className="flex w-full max-w-3xl flex-col items-center gap-6 rounded-3xl border border-gold/50 bg-base-soft px-6 py-10 text-center sm:px-10">
            <div className="flex flex-col gap-1">
              <span className="font-display text-5xl font-extrabold text-gold sm:text-6xl">{fiesta.valor}</span>
              <span className="font-body text-ink-muted">{fiesta.valorDetalle}</span>
            </div>
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3">
              {fiesta.detalles.map((d) => (
                <li key={d} className="flex items-center gap-2 font-body text-sm text-ink">
                  <Check size={16} className="shrink-0 text-neon-green" />
                  {d}
                </li>
              ))}
            </ul>
            <CTAButton href={whatsappCon(fiesta.mensajeWhatsapp)} variant="gold" external>
              Escribir por WhatsApp
            </CTAButton>
          </div>
        )}

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          className="flex w-full max-w-5xl flex-col gap-6"
        >
          <div className="text-center">
            <h3 className="font-display text-2xl font-bold text-ink">{valoresSabado.titulo}</h3>
            {mostrarValores && (
              <p className="mt-2 font-body text-ink-muted">{valoresSabado.vigencia}</p>
            )}
          </div>

          {mostrarValores ? (
            <div className="grid gap-5 sm:grid-cols-2">
              {valoresSabado.tramos.map((t) => (
                <div
                  key={t.hora}
                  className={cn(
                    "flex flex-col gap-2 rounded-3xl border bg-base-soft p-8",
                    t.destacado ? "border-neon-green/60" : "border-hairline"
                  )}
                >
                  <span className="font-body text-sm font-semibold text-ink">{t.hora}</span>
                  <span
                    className={cn(
                      "font-display text-4xl font-extrabold sm:text-5xl",
                      t.destacado ? "text-neon-green" : "text-ink"
                    )}
                  >
                    {t.valor}
                  </span>
                  <span className="font-body text-sm text-ink-muted">{t.detalle}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center font-body text-ink-muted">
              Escríbenos por WhatsApp y te contamos los valores del próximo sábado.
            </p>
          )}

          <ul className="flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-8">
            {siempreIncluye.map((b) => (
              <li key={b} className="flex items-center gap-2 font-body text-sm text-ink">
                <Check size={18} className="shrink-0 text-neon-green" />
                {b}
              </li>
            ))}
          </ul>

          <div className="mt-2 flex justify-center">
            <CTAButton href={whatsappHref} variant={fiesta ? "outline-green" : "gold"} external>
              Reservar mesa para un sábado
            </CTAButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

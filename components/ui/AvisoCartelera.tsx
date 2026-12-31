"use client";

import { useEffect, useState } from "react";
import { abiertoAhora, fechaLarga, fiestaVigente, proximoSabado } from "@/lib/fechas";

/** Línea del hero con lo próximo que viene: fiesta especial o próximo sábado abierto. */
export function AvisoCartelera() {
  const [texto, setTexto] = useState("Mira los valores y la próxima fecha");

  useEffect(() => {
    const ahora = new Date();
    const fiesta = fiestaVigente(ahora);
    setTexto(
      fiesta
        ? `${fiesta.nombre} · ${fiesta.valor} en puerta`
        : abiertoAhora(ahora)
          ? "Estamos abiertos ahora, hasta las 04:30"
          : `Próxima fiesta: ${fechaLarga(proximoSabado(ahora).fecha)}`
    );
  }, []);

  return (
    <a
      href="#cartelera"
      className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-black/50 px-5 py-2.5 font-body text-sm font-semibold text-gold transition-colors hover:bg-gold/10"
    >
      <span className="h-2 w-2 shrink-0 rounded-full bg-neon-green" aria-hidden />
      {texto}
    </a>
  );
}

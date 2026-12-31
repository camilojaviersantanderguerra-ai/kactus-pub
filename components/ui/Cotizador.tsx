"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { usosArriendo } from "@/data/arriendo";
import { whatsappCon } from "@/data/contacto";

const campo =
  "w-full rounded-xl border border-white/15 bg-base px-4 py-3 font-body text-ink outline-none transition-colors placeholder:text-ink-muted/70 focus:border-neon-green [color-scheme:dark]";
const etiqueta = "flex flex-col gap-2 font-body text-sm font-semibold text-ink";

/**
 * Cotizador de arriendo. No guarda datos: arma el mensaje y lo abre en
 * WhatsApp con el código WEB-EMP, para saber que la consulta vino de la web.
 */
export function Cotizador() {
  const [f, setF] = useState({ nombre: "", telefono: "", tipo: usosArriendo[0], fecha: "", personas: "", espacio: "Aún no lo sé" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setF({ ...f, [k]: e.target.value });

  const esSabado = f.fecha !== "" && new Date(`${f.fecha}T12:00:00Z`).getUTCDay() === 6;

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    if (esSabado) return;
    const fecha = f.fecha ? f.fecha.split("-").reverse().join("-") : "por definir";
    const texto = [
      "Hola Kactus, quiero cotizar un evento (WEB-EMP).",
      `Nombre: ${f.nombre}`,
      `Teléfono: ${f.telefono}`,
      `Evento: ${f.tipo}`,
      `Espacio: ${f.espacio}`,
      `Fecha: ${fecha}`,
      `Personas: ${f.personas || "por definir"}`,
    ].join("\n");
    window.fbq?.("track", "Lead");
    window.open(whatsappCon(texto), "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={enviar} className="grid gap-5 rounded-3xl border border-hairline bg-base-soft p-6 sm:grid-cols-2 sm:p-9">
      <label className={etiqueta}>
        Nombre
        <input required autoComplete="name" value={f.nombre} onChange={set("nombre")} className={campo} placeholder="Tu nombre y apellido" />
      </label>
      <label className={etiqueta}>
        Teléfono
        <input required type="tel" autoComplete="tel" value={f.telefono} onChange={set("telefono")} className={campo} placeholder="+56 9" />
      </label>
      <label className={etiqueta}>
        Tipo de evento
        <select value={f.tipo} onChange={set("tipo")} className={campo}>
          {[...usosArriendo, "Otro"].map((u) => (
            <option key={u}>{u}</option>
          ))}
        </select>
      </label>
      <label className={etiqueta}>
        Espacio
        <select value={f.espacio} onChange={set("espacio")} className={campo}>
          {["Aún no lo sé", "Salón interior", "Terraza", "Local completo"].map((u) => (
            <option key={u}>{u}</option>
          ))}
        </select>
      </label>
      <label className={etiqueta}>
        Fecha tentativa
        <input type="date" value={f.fecha} onChange={set("fecha")} className={campo} aria-describedby="aviso-sabado" />
      </label>
      <label className={etiqueta}>
        Cantidad de personas
        <input type="number" min={1} inputMode="numeric" value={f.personas} onChange={set("personas")} className={campo} placeholder="Aproximada" />
      </label>
      <p id="aviso-sabado" role="status" className={`font-body text-sm sm:col-span-2 ${esSabado ? "text-gold" : "text-ink-muted"}`}>
        {esSabado
          ? "Los sábados no se arrienda porque es nuestra Fiesta Retro. Elige otro día, de domingo a viernes."
          : "Se abre WhatsApp con tus datos listos para enviar. Después te llamamos nosotros."}
      </p>
      <button
        type="submit"
        disabled={esSabado}
        className="btn-sheen inline-flex items-center justify-center rounded-full bg-gold px-7 py-3.5 font-body text-sm font-semibold text-base transition-colors hover:bg-gold-hover disabled:opacity-40 sm:col-span-2 sm:justify-self-start"
      >
        <span className="inline-flex items-center gap-2">
          Enviar por WhatsApp <Send size={16} />
        </span>
      </button>
    </form>
  );
}

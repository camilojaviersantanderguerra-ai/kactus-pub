"use client";

import { MapPin, MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { contacto, whatsappHref, whatsappHrefEventos } from "@/data/contacto";

/** Barra fija en celular con las dos acciones que más importan: escribir y llegar. */
export function BarraMovil() {
  const esEventos = usePathname() === "/eventos";
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-3 border-t border-white/10 bg-base/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl lg:hidden">
      <a
        href={esEventos ? whatsappHrefEventos : whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => window.fbq?.("track", esEventos ? "Lead" : "Contact")}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-gold py-3 font-body text-sm font-semibold text-base"
      >
        <MessageCircle size={18} /> WhatsApp
      </a>
      <a
        href={contacto.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 py-3 font-body text-sm font-semibold text-ink"
      >
        <MapPin size={18} /> Cómo llegar
      </a>
    </div>
  );
}

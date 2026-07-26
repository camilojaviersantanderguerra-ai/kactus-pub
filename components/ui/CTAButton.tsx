"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import type { CTAButtonProps } from "@/types";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

const variantStyles = {
  // CTA de mayor jerarquía: reservar mesa, cotizar evento.
  // Nota: se retiró el glow de sombra en hover — con el sheen de luz barriendo
  // la superficie ya hay feedback suficiente; sumar glow además lo saturaba.
  gold: "bg-gold text-base hover:bg-gold-hover",
  // CTA secundario, sobre fondos oscuros
  "outline-green":
    "border border-neon-green/70 text-neon-green bg-transparent hover:bg-neon-green/10",
  "outline-purple":
    "border border-neon-purple/70 text-neon-purple bg-transparent hover:bg-neon-purple/10",
} as const;

/**
 * Botón de llamado a la acción. `variant="gold"` se reserva SIEMPRE para las
 * dos conversiones principales del sitio (Reservar Mesa / Cotizar Evento),
 * de modo que el usuario aprenda a asociar el dorado con "acción principal".
 *
 * Incluye un "sheen": un barrido diagonal de luz que cruza el botón al hacer
 * hover (clase `btn-sheen` en globals.css), para que el feedback se sienta
 * como una superficie pulida y no solo un cambio de color plano.
 *
 * Cuando el link apunta a WhatsApp (wa.me), dispara un evento de Meta Pixel
 * antes de navegar — es la única acción de conversión real que existe hoy en
 * el sitio (no hay carrito/checkout). El sitio tiene DOS audiencias/campañas
 * distintas conviviendo en una sola página (Fiesta Retro sábados vs. Arriendo
 * de local para eventos privados/corporativos), así que en vez de un único
 * evento genérico se usa `pixelEvent` para diferenciarlas:
 * "Contact" (default) = Reservar Mesa, "Lead" = Cotizar Evento/Arriendo.
 * Esto permite ver en el Administrador de eventos, y optimizar cada campaña
 * de Ads, según a cuál de las dos audiencias está llegando el clic.
 */
export function CTAButton({
  href,
  children,
  variant = "gold",
  className,
  external = false,
  pixelEvent = "Contact",
}: CTAButtonProps) {
  const isWhatsApp = href.startsWith("https://wa.me/");

  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={
        isWhatsApp
          ? () => {
              window.fbq?.("track", pixelEvent);
            }
          : undefined
      }
      className={cn(
        "btn-sheen inline-flex items-center justify-center rounded-full px-7 py-3.5",
        "font-body text-sm font-semibold tracking-wide",
        "transition-colors duration-300",
        variantStyles[variant],
        className
      )}
    >
      <span>{children}</span>
    </Link>
  );
}

export interface NavLink {
  label: string;
  href: string;
}

export type CTAVariant = "gold" | "outline-green" | "outline-purple";

export interface CTAButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: CTAVariant;
  className?: string;
  /** true para links externos (ej. WhatsApp): abre en pestaña nueva */
  external?: boolean;
  /**
   * Evento de Meta Pixel que se dispara cuando `href` es un link de WhatsApp.
   * "Contact" = reserva de mesa para la Fiesta Retro (sábados 80/90/2000).
   * "Lead" = cotización de arriendo del local (eventos privados/corporativos).
   * Son dos audiencias y dos campañas distintas — separar el evento acá es
   * lo que permite ver en el Administrador de eventos cuál de las dos está
   * generando el clic, sin necesidad de tener dos sitios web.
   * Por defecto "Contact" (todos los botones "Reservar Mesa" existentes).
   */
  pixelEvent?: "Contact" | "Lead";
}

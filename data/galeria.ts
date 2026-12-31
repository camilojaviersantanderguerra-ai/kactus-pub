export interface GaleriaImage {
  /** Ruta relativa dentro de public/galeria/, ej. "/galeria/pista-01.jpg" */
  src: string;
  alt: string;
}

/**
 * Fotos reales de Kactus Pub. Cada línea corresponde a un archivo en
 * public/galeria/ — agregar una foto nueva es solo subir el archivo ahí
 * y agregar su línea acá, sin tocar ningún componente.
 */
export const galeriaImages: GaleriaImage[] = [
  { src: "/galeria/pista-llena-bola-disco.jpg", alt: "Pista de Kactus Pub llena bajo la bola disco un sábado" },
  { src: "/galeria/fachada-kactus.jpg", alt: "Fachada de Kactus Pub de noche, en Patricio Lynch 1340" },
  { src: "/galeria/pista-colores.jpg", alt: "Gente bailando en Kactus Pub con luces de colores" },
  { src: "/galeria/terraza-con-publico.jpg", alt: "Terraza de Kactus Pub con público y pantalla gigante" },
  { src: "/galeria/torta-cumpleanos-kactus.jpg", alt: "Torta mecánica de cumpleaños de Kactus Pub" },
  { src: "/galeria/pista-llena-luces.jpg", alt: "Pista y escenario de Kactus Pub durante la Fiesta Retro" },
  { src: "/galeria/salon-mesas-noche.jpg", alt: "Mesas del salón de Kactus Pub junto a la pista" },
  { src: "/galeria/barra-terraza.jpg", alt: "Barra de la terraza de Kactus Pub con el letrero luminoso" },
  { src: "/galeria/consola-sonido.jpg", alt: "Consola de sonido profesional de Kactus Pub" },
  { src: "/eventos/pista-baile-vacia.jpg", alt: "Salón de Kactus Pub listo para recibir al público" },
  { src: "/eventos/terraza-noche.jpg", alt: "Terraza de Kactus Pub con mesas montadas" },
  { src: "/galeria/iquique-noche.jpg", alt: "Costanera de Iquique de noche" },
];

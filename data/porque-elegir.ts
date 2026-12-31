export type BeneficioIcon =
  | "sonido"
  | "escenario"
  | "bar"
  | "pista"
  | "terraza"
  | "acustica"
  | "ubicacion"
  | "trayectoria";

export interface Beneficio {
  label: string;
  detalle: string;
  icon: BeneficioIcon;
}

export const beneficios: Beneficio[] = [
  { label: "Más de 25 años", detalle: "Un nombre conocido por generaciones en la noche iquiqueña.", icon: "trayectoria" },
  { label: "Salón de 300 m²", detalle: "Con pista de baile, bola disco y mesas a los costados.", icon: "pista" },
  { label: "Terraza de 200 m²", detalle: "Con barra propia y pantalla, para conversar y tomar aire.", icon: "terraza" },
  { label: "Escenario de 21 m²", detalle: "Para el DJ, shows, animación o el discurso de tu evento.", icon: "escenario" },
  { label: "Sonido profesional", detalle: "Consola digital e iluminación para llenar la pista.", icon: "sonido" },
  { label: "Certificación acústica", detalle: "Un local preparado para la música.", icon: "acustica" },
  { label: "Bar equipado", detalle: "Happy hour toda la noche, todos los sábados.", icon: "bar" },
  { label: "En pleno Iquique", detalle: "Patricio Lynch 1340, fácil de llegar.", icon: "ubicacion" },
];

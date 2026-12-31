export interface Testimonio {
  nombre: string;
  texto: string;
  fuente: "Google" | "Facebook";
  /** Estrellas que puso la persona (solo Google) */
  estrellas?: number;
}

/**
 * Opiniones reales y textuales: primero las de Google, después las de Facebook.
 */
export const testimonios: Testimonio[] = [
  {
    nombre: "pAu González",
    texto: "El lugar es genial, espacioso y muy buena música de los 70, 80 y '90s. Tragos ricos, servicios higiénicos acordes. Va gente mayor eso sí, yo diría que de 45 para arriba. Pero muy buena onda en todo el lugar. La pasamos genial!",
    fuente: "Google",
    estrellas: 5,
  },
  {
    nombre: "Gabriela Sanchez Olivares",
    texto: "Excelente local para pasar una linda noche en pareja ó con amigos, lugar tranquilo. 100 % recomendable",
    fuente: "Google",
    estrellas: 5,
  },
  {
    nombre: "Marcela Aries",
    texto: "Buena disco buen ambiente, como siempre lo paso bien en esa disco muy buena música.",
    fuente: "Google",
    estrellas: 5,
  },
  {
    nombre: "Luis Ernesto Soto Ramirez",
    texto: "Un lugar inigualable para ir a conversar y bailar",
    fuente: "Google",
    estrellas: 5,
  },
  {
    nombre: "Juan Carlos Martí Gamarra",
    texto: "Excelente, grato ambiente, respeto y buena musica.",
    fuente: "Google",
    estrellas: 5,
  },
  {
    nombre: "Jaime Ramirez Ledezma",
    texto: "Se nos perdió un celular en el recinto y se pidió por micrófono la devolución... se agradece la buena disposición del dueño y la persona que lo encontro. Buena música, buena atención y lo más importante seguridad.",
    fuente: "Google",
    estrellas: 5,
  },
  {
    nombre: "Paola Gonzalez",
    texto: "Mi lugar favorito para pasar un bn rato 🌟🌟🌟",
    fuente: "Google",
    estrellas: 5,
  },
  {
    nombre: "Yenifer Carola Rojas Pizarro",
    texto:
      "Yo diría más de 20... yo me casé en Kactus, del Morro, hace 21 años y ya existía. Un abrazote a Enrique y su equipo, unos bellos.",
    fuente: "Facebook",
  },
  {
    nombre: "Cristian Reyes Novoa",
    texto:
      "Tengo grandes recuerdos del Kactus Pub cuando estaba en calle Gorostiaga. Fueron mis últimos tiempos de carrete estando soltero.",
    fuente: "Facebook",
  },
  {
    nombre: "Cynthia Gonzalez",
    texto: "Estuvo buenísimo, bailé hasta los reclamos jajaja.",
    fuente: "Facebook",
  },
  {
    nombre: "Patty Castro",
    texto: "Yo lo conocí cuando tocaban música de los 70.",
    fuente: "Facebook",
  },
  {
    nombre: "Catherina Opazo",
    texto: "Lo mejor de lo mejor... siempre 10 de 10.",
    fuente: "Facebook",
  },
  {
    nombre: "Zulmita Pulgarin",
    texto: "La mejor. Me encanta ir ahí. Genial.",
    fuente: "Facebook",
  },
  {
    nombre: "Nathalia Olguin",
    texto: "Buenísimo, mi lugar favorito!",
    fuente: "Facebook",
  },
  {
    nombre: "Cynthia Brito Ramirez",
    texto: "Lo mejor de Iquique.",
    fuente: "Facebook",
  },
  {
    nombre: "Yasna Gonzalez",
    texto: "Es bakan Kactus.",
    fuente: "Facebook",
  },
  {
    nombre: "Patty Gallegos Lagos",
    texto: "Lo mejor.",
    fuente: "Facebook",
  },
  {
    nombre: "Alexis Hidalgo",
    texto: "La mejor.",
    fuente: "Facebook",
  },
  {
    nombre: "Margarita Guzman Marzant",
    texto: "Lo mejor de lo mejor.",
    fuente: "Facebook",
  },
];

export interface EmpresaInfo {
  nombre: string;
  tagline: string;
  ciudad: string;
  /** Texto de la sección "Nosotros". Un párrafo por elemento del array. */
  historia: string[];
  /** Calificación real de Google Business Profile — actualizar a mano cuando cambie (última revisión: 31-12-2026) */
  googleRating: {
    valor: number;
    reseñas: number;
  };
}

export const empresa: EmpresaInfo = {
  nombre: "Kactus Pub",
  tagline: "La casa de la mejor música de los 80's, 90's y 2000's",
  ciudad: "Patricio Lynch 1340, Iquique",
  historia: [
    "Con más de 25 años de trayectoria en el rubro, Kactus Pub nació para quienes disfrutan los grandes clásicos de los 80's, 90's y 2000's: un salón bailable con DJ en vivo cada sábado.",
    "Aquí se viene a bailar, a cantar y a encontrarse con gente de la misma generación. Tenemos un salón de 300 m² con pista y escenario, una terraza de 200 m² y certificación acústica.",
    "Y de domingo a viernes, el mismo espacio se arrienda para cumpleaños, aniversarios y eventos de empresa.",
  ],
  googleRating: {
    valor: 4.4,
    reseñas: 70,
  },
};

const GOOGLE_PLACE_ID = "ChIJfy7tSlYRUpERWIXfDDEvvyg";
/** Página de Google para leer las opiniones de Kactus */
export const verResenasHref = `https://search.google.com/local/reviews?placeid=${GOOGLE_PLACE_ID}`;
/** Página de Google para escribir una opinión de Kactus */
export const escribirResenaHref = `https://search.google.com/local/writereview?placeid=${GOOGLE_PLACE_ID}`;

export interface FiestaRetroFaq {
  pregunta: string;
  respuesta: string;
}

/**
 * Contenido de la sección "Fiesta Retro Iquique" — pensado para SEO local.
 * Complementa (no repite) la sección Eventos: acá va el texto explicativo
 * más largo que Google puede indexar, mientras Eventos se mantiene visual
 * y orientada a conversión.
 */
export const fiestaRetro = {
  queEs:
    "La Fiesta Retro de Kactus Pub es el punto de encuentro de Iquique para quienes disfrutan la música de los 80's, 90's y 2000's. A diferencia de un evento ocasional, es una cita fija: todos los sábados del año, sin excepción, con DJ en vivo y una pista de baile pensada para bailar de principio a fin.",
  porQuePermanente:
    "Con más de 25 años de trayectoria en el rubro y esta segunda etapa como Kactus desde hace 2 años, no somos una fiesta temática de una sola vez — somos el salón bailable retro permanente de Iquique. Eso significa que, sea la fecha que sea, todos los sábados hay Fiesta Retro en Kactus Pub.",
  edades:
    "Nuestro ambiente está pensado para quienes vivieron —o aman— los 80's, 90's y 2000's en primera persona: un público mayoritariamente adulto, que busca una noche con buena música y buen ambiente, sin el bullicio de una disco pensada para veinteañeros.",
  faq: [
    {
      pregunta: "¿Todos los sábados hay Fiesta Retro en Kactus Pub?",
      respuesta:
        "Sí. La Fiesta Retro es un evento fijo, todos los sábados del año, con música de los 80's, 90's y 2000's.",
    },
    {
      pregunta: "¿Qué música se escucha en la Fiesta Retro?",
      respuesta:
        "DJ en vivo tocando clásicos de synth pop y rock de los 80's, grunge y dance de los 90's, y pop y reggaetón old school de los 2000's.",
    },
    {
      pregunta: "¿Necesito reservar para la Fiesta Retro?",
      respuesta:
        "No es obligatorio, pero se recomienda reservar tu mesa por WhatsApp con anticipación, especialmente en fechas con más movimiento.",
    },
    {
      pregunta: "¿La Fiesta Retro es solo baile, o también hay otras actividades?",
      respuesta:
        "Además de la pista de baile, contamos con Happy Hour toda la noche, zona de fumadores, y el clásico consomé Kactus para cerrar la noche.",
    },
  ] as FiestaRetroFaq[],
};

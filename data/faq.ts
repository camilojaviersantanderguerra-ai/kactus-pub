export interface FaqItem {
  pregunta: string;
  respuesta: string;
}

/**
 * Preguntas frecuentes: las que más hacen los clientes. También alimentan los
 * datos estructurados para Google. Editar aquí no requiere tocar componentes.
 */
export const faqItems: FaqItem[] = [
  {
    pregunta: "¿Dónde están y a qué hora abren?",
    respuesta:
      "En Patricio Lynch 1340, Iquique. Abrimos los sábados desde las 22:30 hasta las 04:30.",
  },
  {
    pregunta: "¿Cuánto vale la entrada?",
    respuesta:
      "Los sábados de enero y febrero de 2027, desde el sábado 9 de enero: $5.000 sin cover hasta las 00:00 y $12.000 con cover después. Las fiestas especiales tienen su propio valor.",
  },
  {
    pregunta: "¿Qué significa \"con cover\"?",
    respuesta: "Que tu entrada incluye un trago a elección.",
  },
  {
    pregunta: "¿Qué música tocan?",
    respuesta:
      "Los clásicos de los 80's, 90's y 2000's, con DJ en vivo: pop y rock ochentero, dance de los 90's y los hits de los 2000's.",
  },
  {
    pregunta: "¿Cómo reservo una mesa?",
    respuesta:
      "Por WhatsApp al +56 9 2024 5353. Cuéntanos a nombre de quién y cuántas personas son. Reservar no es obligatorio, pero es lo mejor si vienen en grupo.",
  },
  {
    pregunta: "¿Se puede celebrar un cumpleaños?",
    respuesta:
      "Sí. El cumpleañero entra gratis y lo cantamos con nuestra torta mecánica. Si nos avisas con anticipación cuántos son, te dejamos una mesa más grande y un sector decorado.",
  },
  {
    pregunta: "¿Qué edad tiene la gente que va?",
    respuesta:
      "Es un público adulto, principalmente de 35 años hacia arriba, que viene a bailar la música con la que creció.",
  },
  {
    pregunta: "¿Abren los viernes?",
    respuesta:
      "No siempre. Algunos viernes hay eventos especiales: escríbenos por WhatsApp y te confirmamos.",
  },
  {
    pregunta: "¿Hay estacionamiento?",
    respuesta: "No contamos con estacionamiento propio en el local.",
  },
  {
    pregunta: "¿Se arrienda el local para eventos?",
    respuesta:
      "Sí, de domingo a viernes, para eventos privados y de empresa. La terraza parte en $200.000 y el salón en $400.000.",
  },
];

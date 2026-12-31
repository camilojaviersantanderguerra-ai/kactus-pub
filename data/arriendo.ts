/**
 * Arriendo del local (eventos PRIVADOS, domingo a viernes). Valores base
 * oficiales: si cambian, se editan solo aquí.
 */
export const usosArriendo: string[] = [
  "Fiestas de empresa",
  "Cumpleaños",
  "Aniversarios",
  "Matrimonios",
  "Licenciaturas y graduaciones",
  "Reencuentros de generación",
  "Lanzamientos",
  "Conferencias y capacitaciones",
];

export interface Espacio {
  nombre: string;
  medida: string;
  desde: string;
  resumen: string;
  detalles: string[];
  foto: string;
  alt: string;
}

export const espacios: Espacio[] = [
  {
    nombre: "Salón interior",
    medida: "300 m²",
    desde: "$400.000",
    resumen: "El salón completo con su pista de baile.",
    detalles: ["Pista de baile y mesas", "Escenario de 21 m²", "Luces y bola disco", "Certificación acústica"],
    foto: "/eventos/pista-baile-vacia.jpg",
    alt: "Salón interior de Kactus Pub con la pista iluminada y mesas montadas",
  },
  {
    nombre: "Terraza",
    medida: "200 m²",
    desde: "$200.000",
    resumen: "El espacio exterior, ideal para grupos más íntimos.",
    detalles: ["El valor es solo por el espacio", "Pasto sintético e iluminación", "Ambiente al aire libre"],
    foto: "/eventos/terraza-noche.jpg",
    alt: "Terraza de Kactus Pub de noche con mesas montadas",
  },
];

export const extrasArriendo =
  "DJ, personal, barra y descorche se cotizan aparte, según lo que necesites.";

export const pasosArriendo = [
  { titulo: "Cuéntanos tu idea", texto: "Completa el formulario con tu fecha, tipo de evento y teléfono." },
  { titulo: "Te llamamos", texto: "Nuestra encargada de eventos te llama para ver fechas y lo que necesitas." },
  { titulo: "Recibes tu propuesta", texto: "Armada para tu evento, con el horario coordinado contigo." },
];

export const faqArriendo = [
  {
    pregunta: "¿Qué días se arrienda?",
    respuesta: "De domingo a viernes. Los sábados no se arrienda, porque es nuestra Fiesta Retro.",
  },
  {
    pregunta: "¿Qué incluye el valor base?",
    respuesta:
      "La terraza parte en $200.000 (solo el espacio) y el salón interior con pista de baile en $400.000. DJ, personal, barra y descorche se cotizan aparte.",
  },
  {
    pregunta: "¿Puedo llevar mis propios tragos?",
    respuesta:
      "Sí. En ese caso se cobra descorche, que depende de la cantidad de personas. También podemos encargarnos nosotros de la barra.",
  },
  {
    pregunta: "¿Y si quiero vender entradas?",
    respuesta:
      "Los eventos con venta de entradas o abiertos al público se conversan directamente con el equipo de Kactus. Escríbenos y te contactamos.",
  },
  {
    pregunta: "¿A qué hora termina el evento?",
    respuesta: "El horario se coordina contigo cuando te llamamos.",
  },
];

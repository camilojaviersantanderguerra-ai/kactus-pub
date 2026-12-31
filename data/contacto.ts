/**
 * Información de contacto del local. Editar solo estos valores —
 * ningún componente debería tener un número, dirección o email hardcodeado.
 */
export interface ContactInfo {
  /** Número de WhatsApp en formato internacional, sin espacios (ej. 56912345678) */
  whatsappNumber: string;
  /** Mensaje precargado al abrir WhatsApp */
  whatsappMessage: string;
  email: string;
  address: string;
  /** Solo calle y número, para Schema.org */
  streetAddress: string;
  /** URL de Google Maps (embed o link directo) */
  mapsUrl: string;
  /** Mapa incrustado (no necesita clave) */
  mapsEmbedUrl: string;
  schedule: string;
  /** Horario en formato estructurado, para Schema.org (SEO) — no se muestra directo en ningún componente */
  scheduleSchema: {
    dayOfWeek: string;
    opens: string;
    closes: string;
  };
}

export const contacto: ContactInfo = {
  whatsappNumber: "56920245353",
  whatsappMessage: "Hola Kactus, quiero ir a bailar. Fecha y cuántas personas somos: ",
  email: "clubkactuslimitada@gmail.com",
  address: "Patricio Lynch 1340, Iquique",
  streetAddress: "Patricio Lynch 1340",
  mapsUrl: "https://maps.app.goo.gl/pBHSDLpwFAkco3aJ9?g_st=iwb",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Kactus+Pub,+Patricio+Lynch+1340,+Iquique,+Chile&z=16&output=embed",
  schedule: "Sábados — 22:30 a 04:30",
  scheduleSchema: {
    dayOfWeek: "Saturday",
    opens: "22:30",
    closes: "04:30",
  },
};

/** Link de WhatsApp ya armado con el mensaje precargado, listo para usar en un <a href> */
export const whatsappHref = `https://wa.me/${contacto.whatsappNumber}?text=${encodeURIComponent(
  contacto.whatsappMessage
)}`;

/** Mismo número, con un mensaje distinto para cotizaciones de arriendo/eventos privados */
export const whatsappHrefEventos = `https://wa.me/${contacto.whatsappNumber}?text=${encodeURIComponent(
  "Hola Kactus, quiero cotizar un arriendo (WEB-EMP). Mi nombre y teléfono: "
)}`;

/** Arma un link de WhatsApp al número oficial con cualquier mensaje */
export const whatsappCon = (mensaje: string) =>
  `https://wa.me/${contacto.whatsappNumber}?text=${encodeURIComponent(mensaje)}`;

export const whatsappHrefCumple = whatsappCon(
  "Hola Kactus, quiero celebrar un cumpleaños un sábado. Fecha y cuántas personas: "
);

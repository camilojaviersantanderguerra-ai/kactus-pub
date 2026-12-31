/**
 * CARTELERA Y VALORES — el archivo que se edita cuando cambian los precios,
 * hay una fiesta especial o un sábado no se abre. Nada más.
 *
 * - Una fiesta especial aparece sola antes de su fecha y desaparece sola al terminar.
 * - Los valores solo se muestran entre `desde` y `hasta`; pasada esa fecha la
 *   página dice "consulta por WhatsApp" en vez de mostrar un precio viejo.
 */
export interface FiestaEspecial {
  nombre: string;
  /** Apertura de puertas, con hora de Chile */
  abre: string;
  /** Hasta cuándo se muestra en la página */
  mostrarHasta: string;
  cuando: string;
  valor: string;
  valorDetalle: string;
  detalles: string[];
  mensajeWhatsapp: string;
}

export const fiestasEspeciales: FiestaEspecial[] = [
  {
    nombre: "Año Nuevo en Kactus",
    abre: "2027-01-01T01:00:00-03:00",
    mostrarHasta: "2027-01-01T05:00:00-03:00",
    cuando: "Noche del jueves 31 · puertas a la 01:00",
    valor: "$20.000",
    valorDetalle: "por persona, en puerta y con cover",
    detalles: ["DJ en vivo", "Cotillón", "Los clásicos de siempre", "Mesas disponibles solo en la terraza"],
    mensajeWhatsapp: "Hola Kactus, quiero información de Año Nuevo. Somos (cuántas personas): ",
  },
];

/** Sábados en que Kactus NO abre (año-mes-día) */
export const sabadosCerrados: string[] = ["2027-01-02"];

export const valoresSabado = {
  desde: "2026-12-31",
  hasta: "2027-02-28",
  titulo: "Sábado Retro",
  vigencia: "Todos los sábados de enero y febrero, desde el sábado 9 de enero",
  tramos: [
    {
      hora: "Hasta las 00:00",
      valor: "$5.000",
      detalle: "Entrada sin cover. Llega temprano y elige bien tu lugar.",
      destacado: true,
    },
    {
      hora: "Después de las 00:00",
      valor: "$12.000",
      detalle: "Entrada con cover: incluye un trago a elección.",
      destacado: false,
    },
  ],
};

/** Beneficios fijos de todos los sábados */
export const siempreIncluye: string[] = [
  "Happy hour toda la noche",
  "Consomé de cortesía al final de la noche",
  "El cumpleañero entra gratis",
];

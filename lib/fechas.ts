import { fiestasEspeciales, sabadosCerrados, type FiestaEspecial } from "@/data/cartelera";

const ZONA = "America/Santiago";
const HORA_APERTURA = "22:30:00";

/** Fecha AAAA-MM-DD en Chile, sin importar dónde esté el visitante */
export function fechaChile(d: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: ZONA,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(d);
}

/** Convierte una fecha y hora de Chile a un instante real (respeta horario de verano) */
function instanteChile(fecha: string, hora: string): Date {
  const comoUtc = new Date(`${fecha}T${hora}Z`);
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: ZONA,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(comoUtc);
  const p = (t: string) => Number(partes.find((x) => x.type === t)?.value);
  const local = Date.UTC(p("year"), p("month") - 1, p("day"), p("hour"), p("minute"), p("second"));
  return new Date(comoUtc.getTime() + (comoUtc.getTime() - local));
}

/** Próximo sábado en que Kactus abre (salta los sábados cerrados) */
export function proximoSabado(ahora: Date): { fecha: string; abre: Date } {
  for (let i = 0; i < 70; i++) {
    const fecha = fechaChile(new Date(ahora.getTime() + i * 86_400_000));
    const esSabado = new Date(`${fecha}T12:00:00Z`).getUTCDay() === 6;
    if (!esSabado || sabadosCerrados.includes(fecha)) continue;
    const abre = instanteChile(fecha, HORA_APERTURA);
    if (abre.getTime() > ahora.getTime()) return { fecha, abre };
  }
  return { fecha: fechaChile(ahora), abre: ahora };
}

/** true mientras el local está abierto un sábado retro (22:30 a 04:30) */
export function abiertoAhora(ahora: Date): boolean {
  const seisHorasAntes = new Date(ahora.getTime() - 6 * 3_600_000);
  const { abre } = proximoSabado(seisHorasAntes);
  const diff = ahora.getTime() - abre.getTime();
  return diff >= 0 && diff < 6 * 3_600_000;
}

/** Fiesta especial vigente, si la hay */
export function fiestaVigente(ahora: Date): FiestaEspecial | null {
  return (
    fiestasEspeciales.find((f) => new Date(f.mostrarHasta).getTime() > ahora.getTime()) ?? null
  );
}

/** "sábado 9 de enero" */
export function fechaLarga(fecha: string): string {
  return new Intl.DateTimeFormat("es-CL", {
    timeZone: "UTC",
    weekday: "long",
    day: "numeric",
    month: "long",
  })
    .format(new Date(`${fecha}T12:00:00Z`))
    .replace(",", "");
}

import Image from "next/image";
import { Check } from "lucide-react";
import type { Espacio } from "@/data/arriendo";

/** Tarjeta de un espacio arrendable: foto, medida, valor base y detalles. */
export function TarjetaEspacio({ espacio }: { espacio: Espacio }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-hairline bg-base-soft">
      <div className="relative aspect-[16/11] w-full">
        <Image
          src={espacio.foto}
          alt={espacio.alt}
          fill
          sizes="(min-width: 768px) 560px, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-5 p-7">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">{espacio.nombre}</h3>
          <span className="font-mono text-sm text-neon-green">{espacio.medida}</span>
        </div>
        <p className="font-body text-ink-muted">{espacio.resumen}</p>
        <ul className="grid gap-2.5 sm:grid-cols-2">
          {espacio.detalles.map((d) => (
            <li key={d} className="flex items-start gap-2 font-body text-sm text-ink">
              <Check size={16} className="mt-0.5 shrink-0 text-neon-green" />
              {d}
            </li>
          ))}
        </ul>
        <p className="mt-auto border-t border-hairline pt-5 font-body text-sm text-ink-muted">
          Desde <span className="font-display text-2xl font-bold text-gold">{espacio.desde}</span>
        </p>
      </div>
    </article>
  );
}

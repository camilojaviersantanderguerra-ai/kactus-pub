import { Star } from "lucide-react";

/** Cinco estrellas con relleno proporcional (4,4 se ve como 4 y casi media). */
export function Estrellas({ valor, size = 14 }: { valor: number; size?: number }) {
  return (
    <span
      role="img"
      aria-label={`${valor.toLocaleString("es-CL")} de 5 estrellas`}
      className="inline-flex gap-0.5"
    >
      {Array.from({ length: 5 }).map((_, i) => {
        const relleno = Math.min(Math.max(valor - i, 0), 1) * 100;
        return (
          <span key={i} className="relative inline-block" style={{ width: size, height: size }}>
            <Star size={size} className="absolute inset-0 fill-transparent text-ink-muted/50" />
            <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${relleno}%` }}>
              <Star size={size} className="max-w-none fill-gold text-gold" />
            </span>
          </span>
        );
      })}
    </span>
  );
}

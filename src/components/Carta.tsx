import { useEffect, useState } from "react";
import { enPesos, type Seccion } from "../lib/carta.ts";
import { useCarta } from "../lib/use-carta.ts";

/** Sección que se está leyendo, para marcarla en el índice. */
function useParteActual(partes: readonly Seccion[]) {
  const [actual, setActual] = useState(partes[0]?.id);
  const ids = partes.map((p) => p.id).join();
  useEffect(() => {
    const o = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActual(e.target.id)), { rootMargin: "-20% 0px -70% 0px" });
    ids.split(",").forEach((id) => { const el = document.getElementById(id); if (el) o.observe(el); });
    return () => o.disconnect();
  }, [ids]);
  return actual;
}

export function Carta() {
  const { partes, sinConexion, guardada } = useCarta();
  const actual = useParteActual(partes);
  const variasPartes = partes.length > 1;

  return (
    <section id="menu" aria-labelledby="titulo-carta" className="machimbre">
      <div className="contenedor pb-20 pt-14 lg:pb-32 lg:pt-28">
        <h2 id="titulo-carta" className="text-seccion">La carta</h2>

        {/* Desde tablet las dos secciones se ven lado a lado y el índice no hace falta. */}
        {variasPartes && (
          <nav aria-label="Partes de la carta" className="a-sangre sticky top-16 z-30 mt-5 bg-machimbre py-3 md:hidden">
            <ul className="grid grid-cols-2 gap-2">
              {partes.map((p) => (
                <li key={p.id} aria-current={actual === p.id ? "true" : undefined}>
                  <a
                    href={`#${p.id}`}
                    className={`flex min-h-[2.75rem] items-center justify-center rounded-chapa text-lg font-medium transition-colors duration-300 ease-suave ${actual === p.id ? "bg-pizarra text-white" : "bg-machimbre-linea"}`}
                  >
                    {p.titulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className={`mt-6 grid items-start gap-x-10 gap-y-14 md:mt-12 lg:gap-x-20 ${variasPartes ? "md:grid-cols-2" : ""}`}>
          {partes.map((p) => (
            <section key={p.id} id={p.id} data-parte aria-labelledby={`t-${p.id}`}>
              <h3 id={`t-${p.id}`} className="border-b-4 border-silla pb-2 text-grupo lg:text-[2.5rem]">{p.titulo}</h3>
              <ul className={variasPartes ? "" : "md:columns-2 md:gap-x-10 lg:gap-x-20"}>
                {p.items.map((item, i) => (
                  // El índice evita perder filas si la planilla repite un nombre.
                  <li key={`${i}-${item.nombre}`} className="flex break-inside-avoid items-baseline justify-between gap-6 border-b border-[#d3d3ca] py-3 leading-snug lg:text-xl lg:leading-snug">
                    <span className="min-w-0 text-pretty [overflow-wrap:anywhere]">{item.nombre}</span>
                    <span className={`max-w-[45%] text-right font-semibold tabular-nums ${typeof item.precio === "number" ? "shrink-0" : ""}`}>{enPesos(item.precio)}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        {sinConexion && <p role="status" className="mt-8 text-base text-pizarra-texto">Precios guardados el {guardada}. Confirmalos en el local.</p>}
      </div>
    </section>
  );
}

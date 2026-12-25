import { useMemo, type CSSProperties } from "react";
import { crecer, type Punto } from "../lib/enredadera.ts";
import { useEnVista } from "../lib/use-en-vista.ts";

/** Dibujos del mural. Se declaran una sola vez y se repiten con <use>. */
export function Pinceles() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        {[["#1B6B34", "#2FA550"], ["#1F7A3B", "#46B557"], ["#155A2B", "#2A9347"]].map(([a, b], i) => (
          <linearGradient key={a} id={`verde${i}`} x1="0" x2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
        ))}
        <radialGradient id="rojo" cx=".36" cy=".32" r=".8"><stop offset="0" stopColor="#FF7A6B" /><stop offset=".45" stopColor="#E0333F" /><stop offset="1" stopColor="#A31724" /></radialGradient>
        <radialGradient id="verdin" cx=".36" cy=".32" r=".8"><stop offset="0" stopColor="#C8F59B" /><stop offset="1" stopColor="#3E9A3B" /></radialGradient>
        {[0, 1, 2].map((v) => (
          <symbol key={v} id={`hoja${v}`} overflow="visible">
            <path d="M0 0C8-15 21-25 34-24C43-31 57-29 66-21C77-19 88-9 104 1C90 5 81 15 68 17C58 26 44 25 35 20C21 21 9 13 0 0Z" fill={`url(#verde${v})`} />
            <path d="M3 0C32-5 64-4 97 1M19-3C24-10 28-14 34-17M41-4C46-11 52-16 59-18M63-3C68-8 73-12 79-13M25 0C30 6 34 10 40 13M48-1C53 6 59 10 65 11M69-1C74 3 78 5 83 6" fill="none" stroke="#A5E88F" strokeWidth="2.4" strokeLinecap="round" />
          </symbol>
        ))}
        {[["rojo", "rojo", "verdin"], ["rojo", "rojo", "rojo"]].map((c, v) => (
          <symbol key={v} id={`frutos${v}`} overflow="visible">
            <circle cx="-9" cy="-5" r="11" fill={`url(#${c[0]})`} /><circle cx="10" cy="-7" r="10.5" fill={`url(#${c[1]})`} /><circle cx="1" cy="10" r="11.5" fill={`url(#${c[2]})`} />
          </symbol>
        ))}
        <symbol id="flor0" overflow="visible">
          {[0, 72, 144, 216, 288].map((g) => <path key={g} transform={`rotate(${g})`} d="M0 0C-8-8-7-19 0-28C7-19 8-8 0 0Z" fill="#fff" />)}
          <circle r="4" fill="#F2C94C" />
        </symbol>
      </defs>
    </svg>
  );
}

interface Props {
  readonly puntos: readonly Punto[];
  readonly semilla: number;
  readonly paso?: number;
  readonly tamano?: number;
  /** Segundos que espera antes de empezar a crecer. */
  readonly espera?: number;
}

/** Una rama, para usar dentro de un <svg>. */
export function Rama({ puntos, semilla, paso, tamano, espera = 0 }: Props) {
  const { tallo, piezas } = useMemo(() => crecer(puntos, semilla, paso, tamano), [puntos, semilla, paso, tamano]);
  return (
    <g style={{ "--espera": `${espera}s` } as CSSProperties}>
      <path className="tallo" d={tallo} pathLength={1} fill="none" stroke="#2C9A4A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      {piezas.map((p, i) => (
        <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.giro}) scale(${p.escala})`}>
          <use href={`#${p.tipo}${p.variante}`} className="brote" style={{ "--orden": p.orden } as CSSProperties} />
        </g>
      ))}
    </g>
  );
}

interface FranjaProps extends Props {
  readonly caja: string;
  readonly className?: string;
}

/** Rama suelta que crece cuando se la ve. */
export function RamaSuelta({ caja, className = "", ...rama }: FranjaProps) {
  const { ref, visto } = useEnVista<SVGSVGElement>();
  return (
    <svg ref={ref} viewBox={caja} className={`planta pointer-events-none overflow-visible ${visto ? "crece" : ""} ${className}`} aria-hidden="true" focusable="false">
      <Rama {...rama} />
    </svg>
  );
}

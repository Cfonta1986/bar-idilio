import type { CSSProperties } from "react";
import { ESQUINA } from "../data/fotos.ts";
import { WHATSAPP } from "../data/local.ts";
import type { Punto } from "../lib/enredadera.ts";
import { Rama } from "./Enredadera.tsx";
import { FotoAmpliable } from "./FotoAmpliable.tsx";
import { IconoTaza, IconoWhatsApp } from "./Iconos.tsx";

// La planta sale de la taza, sube por la izquierda y dobla sobre el marco, como en la fachada.
const SUBE: readonly Punto[] = [[92, 505], [72, 420], [104, 330], [66, 235], [92, 140], [70, 72], [150, 44], [270, 62], [390, 34], [510, 58], [630, 36], [724, 62]];
const BAJA: readonly Punto[] = [[724, 62], [752, 140], [722, 215], [748, 290]];
const retraso = (s: number) => ({ "--espera": `${s}s` }) as CSSProperties;

function Taza() {
  return (
    <g stroke="#17171B" strokeWidth="6" strokeLinejoin="round">
      <ellipse cx="92" cy="612" rx="112" ry="20" fill="#fff" />
      <path d="M30 530C-8 520-18 552 2 572C14 584 30 586 44 582" fill="none" stroke="#17171B" strokeWidth="24" strokeLinecap="round" />
      <path d="M30 530C-8 520-18 552 2 572C14 584 30 586 44 582" fill="none" stroke="#fff" strokeWidth="13" strokeLinecap="round" />
      <path d="M20 508C22 560 38 610 92 610C146 610 162 560 164 508Z" fill="#fff" />
      <path d="M128 598C146 582 154 552 156 524C140 560 128 580 104 604Z" fill="#C9CDD3" stroke="none" />
      <ellipse cx="92" cy="508" rx="72" ry="17" fill="#fff" />
      <ellipse cx="92" cy="510" rx="58" ry="10.500" fill="#8A4B22" strokeWidth="4" />
    </g>
  );
}

export function Portada() {
  return (
    <section id="inicio" className="overflow-hidden bg-pizarra text-white">
      <div className="contenedor grid items-center gap-x-10 gap-y-14 pb-16 pt-9 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[minmax(0,6fr)_minmax(0,7fr)] lg:pb-24 lg:pt-8">
        <div>
          <h1 className="entra text-portada lg:text-portada-ancha">
            Pan + café en Jujuy <span className="whitespace-nowrap">y Balcarce</span>
          </h1>
          <p className="entra mt-8 max-w-[31rem] text-pretty text-xl leading-snug" style={retraso(0.1)}>
            Bar Idilio sirve desayunos en Rosario desde 2011. Abre de lunes a viernes de 6:30 a 14 y los sábados de 7 a 13.
          </p>
          <div className="entra mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={retraso(0.2)}>
            <a href="#menu" className="boton-rojo"><IconoTaza /> Ver la carta</a>
            <a href={WHATSAPP} target="_blank" rel="noopener" className="boton-linea"><IconoWhatsApp /> Escribir por WhatsApp</a>
          </div>
        </div>

        <div className="relative aspect-[800/640]">
          <FotoAmpliable foto={ESQUINA} principal className="absolute left-[11%] top-[9%] h-[80%] w-[82%]" claseFoto="h-full w-full rounded-chapa object-cover" />
          <svg viewBox="0 0 800 640" className="planta crece pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true" focusable="false">
            <Rama puntos={SUBE} semilla={7} paso={33} espera={0.3} />
            <Rama puntos={BAJA} semilla={23} paso={34} espera={1.7} />
            <Taza />
          </svg>
        </div>
      </div>
    </section>
  );
}

import { LOCAL, WHATSAPP } from "../data/local.ts";
import { Marca } from "./Marca.tsx";

const enlace = "inline-flex min-h-[2.75rem] items-center underline decoration-white/40 underline-offset-4 transition-colors duration-300 ease-suave hover:decoration-white";

export function Pie() {
  return (
    <footer className="bg-pizarra pb-[calc(5rem+env(safe-area-inset-bottom))] text-white md:pb-0">
      <div className="contenedor flex flex-col gap-8 py-14 md:flex-row md:items-center md:justify-between">
        <Marca grande />
        <ul className="flex flex-wrap gap-x-7">
          <li><a className={enlace} href={LOCAL.facebook} target="_blank" rel="noopener">Facebook</a></li>
          <li><a className={enlace} href={WHATSAPP} target="_blank" rel="noopener">WhatsApp</a></li>
        </ul>
        <p className="text-base">Sitio hecho por <a className={enlace} href="https://www.cristianfontanini.com" target="_blank" rel="noopener">Cristian Fontanini</a></p>
      </div>
    </footer>
  );
}

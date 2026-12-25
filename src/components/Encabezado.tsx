import { useHoy } from "../lib/use-hoy.ts";
import { Marca } from "./Marca.tsx";

const ENLACES = [["#menu", "La carta"], ["#galeria", "El lugar"], ["#contacto", "Cómo llegar"]] as const;

export function Encabezado() {
  const hoy = useHoy();
  return (
    <header className="sticky top-0 z-40 bg-pizarra text-white">
      <div className="contenedor flex h-16 items-center justify-between gap-4 md:h-20">
        <a href="#inicio" aria-label="Bar Idilio, ir al inicio"><Marca /></a>
        <nav aria-label="Secciones" className="hidden gap-1 md:flex">
          {ENLACES.map(([href, texto]) => (
            <a key={href} href={href} className="rounded-chapa px-4 py-2.5 font-medium transition-colors duration-300 ease-suave hover:bg-pizarra-clara">{texto}</a>
          ))}
        </nav>
        <a href="#contacto" className="min-h-[2.75rem] content-center text-right text-base font-medium leading-tight underline-offset-4 hover:underline">
          {hoy?.texto ?? "Horarios"}
        </a>
      </div>
    </header>
  );
}

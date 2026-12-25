import { COMO_LLEGAR, HORARIOS, LOCAL, MAPA, WHATSAPP } from "../data/local.ts";
import { useHoy } from "../lib/use-hoy.ts";
import { IconoPin, IconoWhatsApp } from "./Iconos.tsx";

export function ComoLlegar() {
  const hoy = useHoy();
  return (
    <section id="contacto" aria-labelledby="titulo-llegar" className="bg-silla text-white">
      <div className="contenedor grid gap-12 py-16 lg:grid-cols-2 lg:gap-16 lg:py-28">
        <div>
          <h2 id="titulo-llegar" className="text-seccion">Cómo llegar</h2>
          <address className="mt-5 text-2xl not-italic leading-snug">
            {LOCAL.direccion}, {LOCAL.ciudad}
            <br />Esquina {LOCAL.esquina}
          </address>

          <h3 className="mt-10 text-grupo">Horarios</h3>
          <dl className="mt-3 max-w-[28rem] text-xl">
            {HORARIOS.map((t) => (
              <div key={t.etiqueta} className={`flex justify-between gap-6 border-t border-white/40 py-3 ${hoy?.turno === t ? "font-semibold" : ""}`}>
                <dt>{t.etiqueta}{hoy?.turno === t && <span className="ml-3 rounded-chapa bg-white px-2 py-0.5 text-base text-silla">Hoy</span>}</dt>
                <dd className="tabular-nums">{t.abre} a {t.cierra}</dd>
              </div>
            ))}
          </dl>
          <p className="max-w-[28rem] border-t border-white/40 pt-3">Si es feriado, consultanos antes de venir.</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={COMO_LLEGAR} target="_blank" rel="noopener" className="boton-blanco"><IconoPin /> Abrir en Google Maps</a>
            <a href={WHATSAPP} target="_blank" rel="noopener" className="boton-linea"><IconoWhatsApp /> {LOCAL.telefonoVisible}</a>
          </div>
        </div>
        <iframe src={MAPA} title="Mapa con la ubicación de Bar Idilio" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="h-[22rem] w-full rounded-chapa bg-silla-oscura lg:h-full" />
      </div>
    </section>
  );
}

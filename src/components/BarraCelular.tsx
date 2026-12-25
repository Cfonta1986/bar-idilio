import { useEffect, useState } from "react";
import { COMO_LLEGAR, WHATSAPP } from "../data/local.ts";
import { IconoPin, IconoTaza, IconoWhatsApp } from "./Iconos.tsx";

const item = "flex min-h-[3.5rem] flex-1 flex-col items-center justify-center gap-0.5 text-sm font-medium active:bg-pizarra-clara";

/** Accesos fijos en el celular. Aparece cuando los botones de la portada salen de pantalla. */
export function BarraCelular() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const botones = document.querySelector('#inicio a[href="#menu"]');
    if (!botones) return;
    const o = new IntersectionObserver(([e]) => setVisible(!e.isIntersecting));
    o.observe(botones);
    return () => o.disconnect();
  }, []);
  return (
    <nav
      aria-label="Accesos rápidos"
      className={`fixed inset-x-0 bottom-0 z-40 flex border-t border-white/15 bg-pizarra pb-[env(safe-area-inset-bottom)] text-white transition-[transform,visibility] duration-500 ease-suave md:hidden ${visible ? "" : "invisible translate-y-full"}`}
    >
      <a href="#menu" className={item}><IconoTaza /> Carta</a>
      <a href={COMO_LLEGAR} target="_blank" rel="noopener" className={item}><IconoPin /> Cómo llegar</a>
      <a href={WHATSAPP} target="_blank" rel="noopener" className={item}><IconoWhatsApp /> WhatsApp</a>
    </nav>
  );
}

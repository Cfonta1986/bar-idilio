import { createContext, useCallback, useContext, useEffect, useRef, useState, type TouchEvent } from "react";
import { FOTOS, rutaFoto, type Foto } from "../data/fotos.ts";

export const AbrirFoto = createContext<(foto: Foto) => void>(() => {});
export const useAbrirFoto = () => useContext(AbrirFoto);

/** Distancia mínima, en píxeles, para tomar un arrastre como cambio de foto. */
const ARRASTRE = 45;

export function useVisor() {
  const [indice, setIndice] = useState<number | null>(null);
  const dialogo = useRef<HTMLDialogElement>(null);
  const inicio = useRef<{ x: number; y: number } | null>(null);
  const abierto = indice !== null;

  const abrir = useCallback((foto: Foto) => setIndice(FOTOS.indexOf(foto)), []);
  // El navegador devuelve el foco a la foto que se tocó; Escape también pasa por acá.
  const cerrar = useCallback(() => dialogo.current?.close(), []);
  const alCerrar = useCallback(() => setIndice(null), []);
  const mover = useCallback((paso: number) => setIndice((i) => (i === null ? i : (i + paso + FOTOS.length) % FOTOS.length)), []);

  useEffect(() => {
    if (!abierto) return;
    dialogo.current?.showModal();
    // Fondo quieto, sin que la página salte cuando desaparece la barra de scroll.
    const raiz = document.documentElement;
    const barra = window.innerWidth - raiz.clientWidth;
    raiz.style.overflow = "hidden";
    if (barra) raiz.style.paddingRight = `${barra}px`;
    const teclas = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") mover(-1);
      if (e.key === "ArrowRight") mover(1);
    };
    window.addEventListener("keydown", teclas);
    return () => {
      raiz.style.overflow = "";
      raiz.style.paddingRight = "";
      window.removeEventListener("keydown", teclas);
    };
  }, [abierto, mover]);

  // Deja listas las fotos vecinas.
  useEffect(() => {
    if (indice === null) return;
    for (const paso of [1, -1]) {
      const vecina = FOTOS[(indice + paso + FOTOS.length) % FOTOS.length];
      new Image().src = rutaFoto((vecina.grande ?? vecina).archivo);
    }
  }, [indice]);

  const arrastre = {
    onTouchStart: (e: TouchEvent) => {
      // Con dos dedos o con la foto ampliada, el gesto es para mirar de cerca.
      const libre = e.touches.length === 1 && (window.visualViewport?.scale ?? 1) < 1.05;
      inicio.current = libre ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
    },
    onTouchEnd: (e: TouchEvent) => {
      if (!inicio.current) return;
      const dx = e.changedTouches[0].clientX - inicio.current.x;
      const dy = e.changedTouches[0].clientY - inicio.current.y;
      inicio.current = null;
      if (Math.abs(dx) > ARRASTRE && Math.abs(dx) > Math.abs(dy) * 1.5) mover(dx < 0 ? 1 : -1);
    },
  };

  return { indice, dialogo, abrir, cerrar, alCerrar, mover, arrastre };
}

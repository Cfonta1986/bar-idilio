import type { Hojas, Item } from "./hoja.js";

export interface Seccion {
  readonly id: string;
  readonly titulo: string;
  readonly items: readonly Item[];
}

const COMUNES =
  /(?<=\s)(Chico|Grande|Jarrita|Leche|Doble|Naranja|Facturas|Tostadas|Tostado|Entero|Huevos?|Revueltos?|Jugo|Y|O)(?=\s|$)/g;

/** Emprolija la redacción de la planilla sin cambiar lo que dice. */
export function prolijo(nombre: string): string {
  const texto = nombre
    .trim()
    .replace(/\s+/g, " ")
    .replace(/\bJ\. ?y ?Q\.?/i, "jamón y queso")
    .replace(/ c\/u$/i, ", cada una")
    .replace(/\bmas\b/gi, "más")
    .replace(/\binfusion\b/gi, "infusión")
    .replace(COMUNES, (p) => p.toLowerCase());
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

/** Una sección por pestaña, con sus productos completos y en el mismo orden. */
export function secciones({ menu, promos }: Hojas): Seccion[] {
  return [
    { id: "carta-menu", titulo: "Menú", items: menu },
    { id: "promociones", titulo: "Promociones", items: promos },
  ]
    .filter((s) => s.items.length)
    .map((s) => ({ ...s, items: s.items.map((i) => ({ ...i, nombre: prolijo(i.nombre) })) }));
}

export const enPesos = (precio: number | string) =>
  typeof precio === "number" ? `$ ${String(precio).replace(/\B(?=(\d{3})+$)/g, ".")}` : precio || "Consultar";

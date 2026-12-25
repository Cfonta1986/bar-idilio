export interface Item {
  nombre: string;
  /** Número, o el texto de la celda si no es un solo número ("Consultar", "3500 / 5500"). */
  precio: number | string;
}
export interface Hojas { menu: Item[]; promos: Item[] }
export function leerCSV(texto: string): string[][];
export function extraerItems(filas: string[][]): Item[];
export function traerCarta(ms?: number): Promise<Hojas>;

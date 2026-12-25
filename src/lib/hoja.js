// Lectura de la planilla de Google con la carta. La usan el build (Node) y el navegador.
const HOJA = "1wTR_tsoWs9PyoaO7IJ0wM3iEALFoF591AbMxzHYt9KE";
// Una pestaña de la planilla = una sección de la carta.
const PESTANAS = { menu: "0", promos: "1214247464" };
const TITULOS = ["cafeteria", "cafetería", "menu", "menú", "carta", "promos", "promociones"];
// /export y no /gviz: gviz junta filas en una celda cuando la columna mezcla formatos.
const url = (gid) => `https://docs.google.com/spreadsheets/d/${HOJA}/export?format=csv&gid=${gid}`;

export function leerCSV(texto) {
  const filas = [];
  let fila = [], celda = "", comillas = false;
  const t = texto.replace(/^\uFEFF/, "");
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (comillas) {
      if (c !== '"') celda += c;
      else if (t[i + 1] === '"') { celda += '"'; i++; }
      else comillas = false;
    } else if (c === '"') comillas = true;
    else if (c === ",") { fila.push(celda); celda = ""; }
    else if (c === "\n") { fila.push(celda); filas.push(fila); fila = []; celda = ""; }
    else if (c !== "\r") celda += c;
  }
  if (celda || fila.length) { fila.push(celda); filas.push(fila); }
  return filas;
}

const UN_NUMERO = /^(\d{1,3}(?:[.,]\d{3})+|\d+)(?:[.,]\d{1,2})?$/;

/** "7,500", "$ 7.500" y "7500,00" son 7500. Lo que no es un solo número queda como está escrito. */
function leerPrecio(celda) {
  const numero = celda.replace(/[$\s]/g, "").match(UN_NUMERO);
  return numero ? Number(numero[1].replace(/\D/g, "")) : celda;
}

/** Devuelve todas las filas con nombre, en el orden de la planilla. No descarta productos sin precio. */
export function extraerItems(filas) {
  return filas.flatMap((f, i) => {
    const [nombre = "", ...resto] = f.map((c) => c.trim());
    const encabezado = resto.some((c) => /^precios?$/i.test(c)) || (i === 0 && TITULOS.includes(nombre.toLowerCase()));
    if (!nombre || encabezado) return [];
    return [{ nombre, precio: leerPrecio(resto.find(Boolean) ?? "") }];
  });
}

export async function traerCarta(ms = 10000) {
  const pedir = async (gid) => {
    const r = await fetch(url(gid), { signal: AbortSignal.timeout(ms) });
    // Si la planilla deja de ser pública, Google responde 200 con una página de ingreso.
    if (!r.ok || !r.headers.get("content-type")?.includes("text/csv")) throw new Error(`Planilla: respuesta inesperada (HTTP ${r.status})`);
    return extraerItems(leerCSV(await r.text()));
  };
  const [menu, promos] = await Promise.all([pedir(PESTANAS.menu), pedir(PESTANAS.promos)]);
  // Sin promos es válido: el bar puede no tener ninguna vigente.
  if (!menu.length) throw new Error("Planilla: el menú llegó vacío");
  return { menu, promos };
}

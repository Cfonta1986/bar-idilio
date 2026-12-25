// Guarda en el build una copia de la carta: el HTML sale con los precios puestos
// y la página tiene qué mostrar si Google no responde.
import { existsSync, writeFileSync } from "node:fs";
import { traerCarta } from "../src/lib/hoja.js";

const destino = new URL("../src/data/carta.json", import.meta.url);
try {
  const hojas = await traerCarta(15000);
  const guardada = new Intl.DateTimeFormat("es-AR", { timeZone: "America/Argentina/Cordoba", dateStyle: "short" }).format(new Date());
  writeFileSync(destino, JSON.stringify({ guardada, ...hojas }, null, 2) + "\n");
  console.log(`▸ Carta: ${hojas.menu.length} en el menú y ${hojas.promos.length} en promociones (${guardada})`);
} catch (e) {
  if (!existsSync(destino)) throw e;
  console.warn(`⚠ No se pudo leer la planilla (${e.message}). Se usa la última copia guardada.`);
}

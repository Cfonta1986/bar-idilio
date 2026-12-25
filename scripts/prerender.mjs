// Deja el HTML completo en dist/index.html: se lee sin JavaScript y lo indexan los buscadores.
import { readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { html, ficha } from "../.ssr/entry-server.js";

const archivo = new URL("../dist/index.html", import.meta.url);
const fuentes = readdirSync(new URL("../dist/assets/", import.meta.url)).filter((f) => /^(londrina-solid-latin-900|jost-latin-wght).*\.woff2$/.test(f));
const cabeza = [
  ...fuentes.map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin>`),
  `<script type="application/ld+json">${JSON.stringify(ficha()).replaceAll("<", "\\u003c")}</script>`,
].join("\n    ");

const plantilla = readFileSync(archivo, "utf8");
for (const marca of ["<!--cabeza-->", "<!--app-->"]) if (!plantilla.includes(marca)) throw new Error(`Falta ${marca} en index.html`);
writeFileSync(archivo, plantilla.replace("<!--cabeza-->", () => cabeza).replace("<!--app-->", () => html()));
rmSync(new URL("../.ssr/", import.meta.url), { recursive: true });
console.log(`▸ HTML listo, con ${fuentes.length} fuentes precargadas`);

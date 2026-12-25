// Prepara las fotos de imagenes/ para la web. Las originales no se tocan.
import sharp from "sharp";
const de = (n) => new URL(`../imagenes/${n}`, import.meta.url).pathname.replace(/^\/([A-Z]:)/i, "$1").replaceAll("%20", " ");
const a = (n) => new URL(`../public/img/${n}`, import.meta.url).pathname.replace(/^\/([A-Z]:)/i, "$1").replaceAll("%20", " ");

// La esquina, sin las personas que pasaban por la vereda.
const esquina = { left: 590, top: 235, width: 760, height: 456 };
await sharp(de("frente nuevo.jpg")).extract(esquina).webp({ quality: 82 }).toFile(a("esquina.webp"));

for (const [origen, destino, recorte] of [
  ["frente lateral.jpg", "mural"],
  ["idilio cafe.jpg", "cafe"],
  ["idilio mesas.jpg", "salon"],
  ["idilio cafe y tostadas.jpg", "vereda", { left: 0, top: 130, width: 400, height: 600 }],
  ["perrito.JPG", "perrito"],
  ["idilio desayuno.jpg", "desayuno"],
  ["idilio decoracion.jpg", "pared"],
  ["idilio cafe y tostadas.jpg", "vereda-grande"],
  ["idilio vista.jpg", "ventana-grande"],
  ["idilio vista.jpg", "ventana", { left: 0, top: 195, width: 400, height: 300 }],
]) {
  let s = sharp(de(origen)).rotate();
  if (recorte) s = s.extract(recorte);
  const { width, height } = await s.resize({ width: 800, withoutEnlargement: true }).webp({ quality: 80 }).toFile(a(`${destino}.webp`));
  console.log(destino, width, height);
}

await sharp(de("frente lateral.jpg")).webp({ quality: 80 }).toFile(a("mural-grande.webp"));

// Imagen para compartir en WhatsApp y redes.
await sharp(de("frente nuevo.jpg")).extract({ left: 590, top: 262, width: 760, height: 399 }).resize(1200, 630).jpeg({ quality: 82, mozjpeg: true }).toFile(a("../og.jpg"));

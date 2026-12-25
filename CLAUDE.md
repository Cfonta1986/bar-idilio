# Bar Idilio

Página única para una cafetería de Rosario. Vite + React + TypeScript + Tailwind, sin backend. El build genera el HTML completo (`scripts/prerender.mjs`), así que el contenido se lee sin JavaScript.

## Dónde está cada cosa

- `src/data/local.ts`: dirección, horarios, teléfono, enlaces. El horario también figura en la descripción de `index.html` y en el texto de `Portada.tsx`.
- `src/lib/hoja.js`: lee la planilla de Google. Cada pestaña es una sección: `gid=0` es Menú y `gid=1214247464` es Promociones. Usar `/export`, no `/gviz`, que junta filas.
- `src/lib/carta.ts`: arma las dos secciones y emprolija la redacción de los nombres. **No clasificar productos por palabras clave**: la sección la decide la pestaña y el orden, la planilla. Un producto sin precio se muestra con "Consultar".
- `src/data/carta.json`: copia de la carta que guarda cada build. Se muestra si Google no responde.
- `src/lib/enredadera.ts` y `Enredadera.tsx`: la planta del mural, calculada a partir de una curva.
- `src/data/fotos.ts`: fotos y textos alternativos. Toda foto se muestra con `FotoAmpliable`, que la abre en `Visor` (`use-visor.ts`).
- `scripts/imagenes.mjs` (`npm run imagenes`): prepara `public/img/` desde `imagenes/`.

## Diseño

Sale del local: pared negra y cafeto del mural, rojo de las sillas, verde agua del salón, tablas blancas de la pared. Los colores están en `tailwind.config.js`. Títulos en Londrina Solid, texto en Jost.

- **Fotos:** se usan las originales de `imagenes/`. Las de `imagenes2/` están retocadas con IA y deforman carteles; además pesan unos 2 MB cada una.
- **Márgenes laterales:** usar siempre `.contenedor` (y `.a-sangre` para lo que cruza la pantalla). El valor es `--margen`, en `index.css`.
- **Tamaño de las fotos:** casi todas miden 400 px de ancho. No agrandarlas.
- **Horario:** la página no dice "abierto" porque no conoce feriados.
- **QR impreso:** apunta a `https://bar-idilio.vercel.app/`. Esa dirección no puede cambiar.
- **WhatsApp:** el enlace lleva `549` adelante.
- **No inventar** precios, platos, cifras de clientes ni superlativos.

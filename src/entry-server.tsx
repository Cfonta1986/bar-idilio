import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { App } from "./App.tsx";
import { HORARIOS, LOCAL, SITIO } from "./data/local.ts";

const DIAS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export const html = () => renderToString(<StrictMode><App /></StrictMode>);

/** Ficha del negocio para buscadores, armada con los mismos datos que muestra la página. */
export const ficha = () => ({
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  "@id": `${SITIO}#bar`,
  name: LOCAL.nombre,
  url: SITIO,
  image: `${SITIO}og.jpg`,
  foundingDate: String(LOCAL.desde),
  telephone: LOCAL.telefono,
  address: { "@type": "PostalAddress", streetAddress: LOCAL.direccion, addressLocality: LOCAL.ciudad, addressRegion: "Santa Fe", addressCountry: "AR" },
  geo: { "@type": "GeoCoordinates", latitude: LOCAL.lat, longitude: LOCAL.lng },
  openingHoursSpecification: HORARIOS.map((t) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: t.dias.map((d) => DIAS[d]), opens: t.abre.padStart(5, "0"), closes: t.cierra })),
  hasMenu: `${SITIO}#menu`,
  sameAs: [LOCAL.facebook],
});

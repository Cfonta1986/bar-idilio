import { useEffect, useMemo, useState } from "react";
import copia from "../data/carta.json";
import { secciones } from "./carta.ts";
import { traerCarta, type Hojas } from "./hoja.js";

/** Arranca con la copia del build y la reemplaza por la planilla en cuanto responde. */
export function useCarta() {
  const [hojas, setHojas] = useState<Hojas>(copia);
  const [sinConexion, setSinConexion] = useState(false);
  useEffect(() => {
    let vigente = true;
    traerCarta().then((h) => vigente && setHojas(h), () => vigente && setSinConexion(true));
    return () => { vigente = false; };
  }, []);
  return { partes: useMemo(() => secciones(hojas), [hojas]), sinConexion, guardada: copia.guardada };
}

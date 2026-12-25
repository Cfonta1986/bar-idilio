import { useEffect, useState } from "react";
import { estadoHoy, type EstadoHoy } from "./horario.ts";

/** Horario de hoy. En el HTML del build es null: ahí no se sabe qué día es para quien visita. */
export function useHoy(): EstadoHoy | null {
  const [hoy, setHoy] = useState<EstadoHoy | null>(null);
  useEffect(() => {
    const leer = () => setHoy(estadoHoy(new Date()));
    leer();
    const id = setInterval(leer, 60_000);
    return () => clearInterval(id);
  }, []);
  return hoy;
}

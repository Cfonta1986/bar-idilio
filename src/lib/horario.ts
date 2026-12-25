import { HORARIOS, type Turno } from "../data/local.ts";

const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const minutos = (hora: string) => {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
};
const corta = (hora: string) => hora.replace(":00", "");
const turnoDe = (dia: number) => HORARIOS.find((t) => t.dias.includes(dia));

export interface EstadoHoy {
  readonly turno: Turno | undefined;
  readonly texto: string;
}

/**
 * Horario habitual de hoy, en hora de Rosario. No dice "abierto": la página no
 * sabe de feriados ni de cierres imprevistos.
 */
export function estadoHoy(ahora: Date): EstadoHoy {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Argentina/Cordoba", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23",
  }).formatToParts(ahora);
  const valor = (tipo: string) => partes.find((p) => p.type === tipo)?.value ?? "";
  const dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(valor("weekday"));
  const actual = Number(valor("hour")) * 60 + Number(valor("minute"));

  const hoy = turnoDe(dia);
  if (hoy && actual < minutos(hoy.abre)) return { turno: hoy, texto: `Hoy abre a las ${corta(hoy.abre)}` };
  if (hoy && actual < minutos(hoy.cierra)) return { turno: hoy, texto: `Hoy hasta las ${corta(hoy.cierra)}` };

  for (let i = 1; i <= 7; i++) {
    const proximo = (dia + i) % 7;
    const turno = turnoDe(proximo);
    if (turno) return { turno: undefined, texto: `Abre ${i === 1 ? "mañana" : `el ${DIAS[proximo]}`} a las ${corta(turno.abre)}` };
  }
  return { turno: undefined, texto: "" };
}

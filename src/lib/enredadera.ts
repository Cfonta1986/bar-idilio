/** Arma un cafeto pintado a lo largo de una curva. Es puro cálculo: el dibujo está en Enredadera.tsx. */
export type Punto = readonly [number, number];
export interface Pieza {
  readonly tipo: "hoja" | "frutos" | "flor";
  readonly x: number; readonly y: number; readonly giro: number; readonly escala: number;
  /** Posición sobre el tallo, de 0 a 1: marca cuándo brota. */
  readonly orden: number;
  readonly variante: number;
}

const azar = (semilla: number) => () => {
  semilla = (semilla * 16807) % 2147483647;
  return semilla / 2147483647;
};
const r1 = (n: number) => Math.round(n * 10) / 10;

function curva(p: readonly Punto[], pasos = 24): Punto[] {
  const salida: Punto[] = [];
  for (let i = 0; i < p.length - 1; i++) {
    const [a, b, c, d] = [p[i - 1] ?? p[i], p[i], p[i + 1], p[i + 2] ?? p[i + 1]];
    for (let k = 0; k < pasos; k++) {
      const t = k / pasos;
      const eje = (j: 0 | 1) =>
        0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3);
      salida.push([eje(0), eje(1)]);
    }
  }
  salida.push(p[p.length - 1]);
  return salida;
}

export function crecer(puntos: readonly Punto[], semilla: number, paso = 34, tamano = 1) {
  const rnd = azar(semilla);
  const linea = curva(puntos);
  const largos = linea.map((q, i) => (i ? Math.hypot(q[0] - linea[i - 1][0], q[1] - linea[i - 1][1]) : 0));
  const total = largos.reduce((s, l) => s + l, 0);
  const piezas: Pieza[] = [];
  let recorrido = 0, proxima = paso * 0.6, n = 0;

  for (let i = 1; i < linea.length; i++) {
    recorrido += largos[i];
    if (recorrido < proxima) continue;
    proxima += paso * (0.8 + rnd() * 0.4);
    const [x, y] = linea[i];
    const rumbo = (Math.atan2(y - linea[i - 1][1], x - linea[i - 1][0]) * 180) / Math.PI;
    const lado = n % 2 ? 1 : -1;
    const orden = r1((recorrido / total) * 100) / 100;
    piezas.push({ tipo: "hoja", x: r1(x), y: r1(y), giro: r1(rumbo + lado * (38 + rnd() * 34)), escala: r1((0.62 + rnd() * 0.45) * tamano * 10) / 10, orden, variante: n % 3 });
    if (n % 3 === 1) piezas.push({ tipo: "frutos", x: r1(x - lado * 4), y: r1(y + lado * 7), giro: r1(rnd() * 360), escala: r1((0.8 + rnd() * 0.35) * tamano * 10) / 10, orden, variante: n % 2 });
    if (n % 7 === 4) piezas.push({ tipo: "flor", x: r1(x + lado * 20 * tamano), y: r1(y - lado * 22 * tamano), giro: r1(rnd() * 72), escala: r1((0.8 + rnd() * 0.3) * tamano * 10) / 10, orden, variante: 0 });
    n++;
  }
  const capa = { hoja: 0, frutos: 1, flor: 2 };
  piezas.sort((a, b) => capa[a.tipo] - capa[b.tipo]);
  return { tallo: "M" + linea.filter((_, i) => i % 3 === 0 || i === linea.length - 1).map((q) => `${r1(q[0])} ${r1(q[1])}`).join("L"), piezas };
}

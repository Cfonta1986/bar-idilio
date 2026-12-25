import { BarraCelular } from "./components/BarraCelular.tsx";
import { Carta } from "./components/Carta.tsx";
import { ComoLlegar } from "./components/ComoLlegar.tsx";
import { Encabezado } from "./components/Encabezado.tsx";
import { Pinceles } from "./components/Enredadera.tsx";
import { Lugar } from "./components/Lugar.tsx";
import { Pie } from "./components/Pie.tsx";
import { Portada } from "./components/Portada.tsx";
import { Visor } from "./components/Visor.tsx";
import { AbrirFoto, useVisor } from "./lib/use-visor.ts";

export function App() {
  const { abrir, ...visor } = useVisor();
  return (
    <AbrirFoto.Provider value={abrir}>
      <Pinceles />
      <a href="#menu" className="sr-only z-50 rounded-chapa bg-white p-4 text-pizarra focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Ir a la carta</a>
      <Encabezado />
      <main>
        <Portada />
        <Carta />
        <Lugar />
        <ComoLlegar />
      </main>
      <Pie />
      <BarraCelular />
      <Visor {...visor} />
    </AbrirFoto.Provider>
  );
}

import { COLUMNAS, type Foto } from "../data/fotos.ts";
import { RamaSuelta } from "./Enredadera.tsx";
import { FotoAmpliable } from "./FotoAmpliable.tsx";

const Columna = ({ fotos }: { readonly fotos: readonly Foto[] }) => (
  <div className="flex flex-col gap-4 md:gap-8">
    {fotos.map((foto) => <FotoAmpliable key={foto.archivo} foto={foto} className="w-full" claseFoto="marco" />)}
  </div>
);

export function Lugar() {
  return (
    <section id="galeria" aria-labelledby="titulo-lugar" className="relative overflow-hidden bg-agua text-white">
      <RamaSuelta
        caja="0 0 420 220" semilla={41} paso={32}
        puntos={[[430, 20], [350, 46], [270, 28], [190, 66], [120, 48], [50, 92]]}
        className="absolute right-0 top-0 w-[15rem] md:w-[24rem]"
      />
      <div className="contenedor pb-20 pt-32 lg:pb-32 lg:pt-28">
        <h2 id="titulo-lugar" className="max-w-[12ch] text-seccion">Adentro y en la vereda</h2>
        <p className="mt-5 max-w-[34rem] text-xl leading-snug">
          Vienen estudiantes, gente que trabaja y quienes quieren un buen café. Hay mesas en el salón y afuera, sobre la esquina.
        </p>
        <div className="mt-12 grid grid-cols-2 gap-4 md:gap-8 lg:mt-16">
          {[COLUMNAS.slice(0, 2), COLUMNAS.slice(2)].map((par, i) => (
            <div key={i} className="grid content-start gap-4 md:gap-8 lg:grid-cols-2">
              {par.map((fotos) => <Columna key={fotos[0].archivo} fotos={fotos} />)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

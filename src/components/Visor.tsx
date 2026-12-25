import type { CSSProperties, MouseEvent } from "react";
import { FOTOS, rutaFoto } from "../data/fotos.ts";
import type { useVisor } from "../lib/use-visor.ts";
import { IconoCerrar, IconoFlecha } from "./Iconos.tsx";

type Props = Omit<ReturnType<typeof useVisor>, "abrir">;
const flecha = "flex h-14 w-14 items-center justify-center rounded-chapa bg-pizarra-clara transition-colors duration-300 ease-suave hover:bg-pizarra-texto active:bg-pizarra-texto";

/** Foto a pantalla completa. Los controles van abajo, al alcance del pulgar. */
export function Visor({ indice, dialogo, cerrar, alCerrar, mover, arrastre }: Props) {
  const foto = indice === null ? null : FOTOS[indice];
  const vista = foto && (foto.grande ?? foto);
  const tocarFuera = (e: MouseEvent) => {
    if (!(e.target as Element).closest("img, button")) cerrar();
  };

  return (
    <dialog ref={dialogo} onClose={alCerrar} onClick={tocarFuera} {...arrastre} aria-label="Foto ampliada" className="visor">
      {foto && vista && (
        <div className="flex h-full flex-col">
          <p aria-live="polite" className="shrink-0 pt-4 text-center text-base tabular-nums">
            {indice! + 1} de {FOTOS.length}
          </p>
          <div className="flex min-h-0 flex-1 items-center justify-center p-4 md:p-6">
            <img
              key={vista.archivo} src={rutaFoto(vista.archivo)} width={vista.ancho} height={vista.alto} alt={foto.alt}
              className="visor-foto" style={{ "--ancho": vista.ancho, "--alto": vista.alto } as CSSProperties}
            />
          </div>
          <div className="flex shrink-0 items-center justify-center gap-3 px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
            <button type="button" onClick={() => mover(-1)} aria-label="Foto anterior" className={flecha}><IconoFlecha /></button>
            <button type="button" onClick={cerrar} autoFocus className="boton-blanco h-14 min-w-[10rem]"><IconoCerrar /> Cerrar</button>
            <button type="button" onClick={() => mover(1)} aria-label="Foto siguiente" className={flecha}><IconoFlecha className="rotate-180" /></button>
          </div>
        </div>
      )}
    </dialog>
  );
}

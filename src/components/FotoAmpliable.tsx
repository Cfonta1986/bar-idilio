import { rutaFoto, type Foto } from "../data/fotos.ts";
import { useAbrirFoto } from "../lib/use-visor.ts";

interface Props {
  readonly foto: Foto;
  /** Va en la primera pantalla: se carga antes que el resto. */
  readonly principal?: boolean;
  readonly className?: string;
  readonly claseFoto?: string;
}

export function FotoAmpliable({ foto, principal = false, className = "", claseFoto = "" }: Props) {
  const abrir = useAbrirFoto();
  return (
    <button type="button" onClick={() => abrir(foto)} aria-haspopup="dialog" className={`block cursor-zoom-in ${className}`}>
      <span className="sr-only">Ampliar foto: </span>
      <img
        src={rutaFoto(foto.archivo)} width={foto.ancho} height={foto.alto} alt={foto.alt} className={claseFoto}
        {...(principal ? { fetchpriority: "high" } : { loading: "lazy", decoding: "async" })}
      />
    </button>
  );
}

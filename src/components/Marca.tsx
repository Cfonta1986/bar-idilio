/** El cartel de la pared: IDILIO entre llaves onduladas, pan + café. */
export function Marca({ grande = false }: { readonly grande?: boolean }) {
  const llave = (
    <svg viewBox="0 0 14 60" className={grande ? "h-16 w-auto" : "h-10 w-auto"} fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" aria-hidden="true">
      <path d="M12 2C4 7 10 14 7 20C5 25 2 27 2 30C2 33 5 35 7 40C10 46 4 53 12 58" />
    </svg>
  );
  return (
    <span className="inline-flex items-center gap-2">
      {llave}
      <span className="flex flex-col items-center leading-none">
        <span className={`font-bold tracking-[0.16em] -mr-[0.16em] ${grande ? "text-4xl" : "text-[1.35rem]"}`}>IDILIO</span>
        <span className={`mt-1 font-semibold uppercase tracking-[0.2em] -mr-[0.2em] ${grande ? "text-sm" : "text-[0.62rem]"}`}>pan + café</span>
      </span>
      <span className="-scale-x-100">{llave}</span>
    </span>
  );
}

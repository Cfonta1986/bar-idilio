import { useEffect, useRef, useState } from "react";

/** Avisa la primera vez que el elemento entra en pantalla. */
export function useEnVista<T extends Element>(margen = "0px 0px -12% 0px") {
  const ref = useRef<T>(null);
  const [visto, setVisto] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const o = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      setVisto(true);
      o.disconnect();
    }, { rootMargin: margen });
    o.observe(ref.current);
    return () => o.disconnect();
  }, [margen]);
  return { ref, visto };
}

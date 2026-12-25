export interface Foto {
  readonly archivo: string;
  readonly ancho: number;
  readonly alto: number;
  readonly alt: string;
  /** Versión sin recortar o de más tamaño, para verla ampliada. */
  readonly grande?: { readonly archivo: string; readonly ancho: number; readonly alto: number };
}

export const ESQUINA: Foto = { archivo: "esquina", ancho: 760, alto: 456, alt: "Fachada de Bar Idilio: mural de cafeto sobre pared negra, mesas y sillas rojas en la vereda" };

/** Cuatro columnas de alto parejo. En el celular se apilan de a dos. */
export const COLUMNAS: readonly (readonly Foto[])[] = [
  [
    { archivo: "salon", ancho: 400, alto: 300, alt: "Salón de Idilio con sillones capitoné verdes, mesas negras y cuadritos en la pared blanca" },
    { archivo: "cafe", ancho: 400, alto: 533, alt: "Café con leche espumoso con jugo de naranja, agua y medialunas" },
  ],
  [
    { archivo: "perrito", ancho: 407, alto: 545, alt: "Un perro blanco sentado a la mesa frente a un pocillo de café" },
    { archivo: "pared", ancho: 400, alto: 300, alt: "Cartel Idilio pan + café en la pared, debajo de un reloj" },
  ],
  [
    { archivo: "vereda", ancho: 400, alto: 600, alt: "Café y tostadas en una mesa de la vereda, con una silla roja de Idilio", grande: { archivo: "vereda-grande", ancho: 400, alto: 911 } },
    { archivo: "mural", ancho: 800, alto: 450, alt: "Mural de la fachada: una taza de la que crece una planta de café con frutos rojos", grande: { archivo: "mural-grande", ancho: 1234, alto: 694 } },
  ],
  [
    { archivo: "ventana", ancho: 400, alto: 300, alt: "Vista desde adentro del bar hacia la calle, con las sillas rojas en la vereda", grande: { archivo: "ventana-grande", ancho: 400, alto: 711 } },
    { archivo: "desayuno", ancho: 400, alto: 533, alt: "Tostada con queso crema, mermelada y café" },
  ],
];

/** Todas las fotos, en el orden en que se recorren ampliadas. */
export const FOTOS: readonly Foto[] = [ESQUINA, ...COLUMNAS.flat()];
export const rutaFoto = (archivo: string) => `/img/${archivo}.webp`;

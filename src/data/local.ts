/** Datos del bar. Todo sale del sitio anterior y de la carta impresa. */
export const SITIO = "https://bar-idilio.vercel.app/";

export const LOCAL = {
  nombre: "Bar Idilio",
  direccion: "Jujuy 2097",
  esquina: "Jujuy y Balcarce",
  ciudad: "Rosario",
  desde: 2011,
  lat: -32.9359096,
  lng: -60.6498104,
  telefonoVisible: "341 621-3859",
  telefono: "+5493416213859",
  facebook: "https://web.facebook.com/profile.php?id=100088508236631",
} as const;

/** Lleva 549 adelante: sin código de país, WhatsApp no encuentra el número. */
export const WHATSAPP = `https://wa.me/5493416213859?text=${encodeURIComponent("Hola, quería hacer una consulta.")}`;
export const COMO_LLEGAR = `https://www.google.com/maps/dir/?api=1&destination=${LOCAL.lat},${LOCAL.lng}`;
export const MAPA =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3347.091858964019!2d-60.65199968481167!3d-32.9359095792096!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95b7ab3820aea52f%3A0xa2c32ac9d0e9abe5!2sIdilio!5e0!3m2!1ses!2sar!4v1717777777777!5m2!1ses!2sar";

export interface Turno {
  readonly dias: readonly number[]; // 0 = domingo
  readonly etiqueta: string;
  readonly abre: string;
  readonly cierra: string;
}

export const HORARIOS: readonly Turno[] = [
  { dias: [1, 2, 3, 4, 5], etiqueta: "Lunes a viernes", abre: "6:30", cierra: "14:00" },
  { dias: [6], etiqueta: "Sábados", abre: "7:00", cierra: "13:00" },
];

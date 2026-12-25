/** Paleta tomada de fotos del local: mural, sillas, tapizado y machimbre. */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    screens: { sm: "640px", md: "768px", lg: "1024px", xl: "1280px" },
    extend: {
      colors: {
        pizarra: { DEFAULT: "#26262B", clara: "#36363D", texto: "#5A5A63" },
        silla: { DEFAULT: "#C8202F", oscura: "#A31724" },
        hoja: { DEFAULT: "#2C9A4A", oscura: "#1B6B34", brote: "#A5E88F" },
        agua: { DEFAULT: "#24605A", oscura: "#184742" },
        machimbre: { DEFAULT: "#F5F5F1", linea: "#E7E7E0" },
      },
      fontFamily: {
        mural: ['"Londrina Solid"', "Impact", "sans-serif"],
        sans: ['"Jost Variable"', "Futura", "system-ui", "sans-serif"],
      },
      fontSize: {
        portada: ["clamp(3.5rem, 20vw, 7.75rem)", { lineHeight: "0.88" }],
        "portada-ancha": ["clamp(5rem, 8.6vw, 7.75rem)", { lineHeight: "0.88" }],
        seccion: ["clamp(2.9rem, 11vw, 5.5rem)", { lineHeight: "0.92" }],
        grupo: ["2rem", { lineHeight: "1" }],
      },
      borderRadius: { chapa: "6px" },
      transitionTimingFunction: { brote: "cubic-bezier(0.34, 1.56, 0.64, 1)", suave: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
};

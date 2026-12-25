import type { SVGProps } from "react";

const base = { viewBox: "0 0 24 24", width: 22, height: 22, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: false } as const;
type P = SVGProps<SVGSVGElement>;

export const IconoTaza = (p: P) => <svg {...base} {...p}><path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9ZM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5v3M12.500 2.500v3" /></svg>;
export const IconoCerrar = (p: P) => <svg {...base} {...p}><path d="M5 5l14 14M19 5L5 19" /></svg>;
export const IconoFlecha = (p: P) => <svg {...base} {...p}><path d="M15 5l-7 7 7 7" /></svg>;
export const IconoPin = (p: P) => <svg {...base} {...p}><path d="M12 21.500s7-6.200 7-11.500a7 7 0 1 0-14 0c0 5.300 7 11.500 7 11.500Z" /><circle cx="12" cy="10" r="2.500" /></svg>;
export const IconoWhatsApp = (p: P) => (
  <svg {...base} fill="currentColor" stroke="none" {...p}><path d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2Zm0 18.200a8.200 8.200 0 0 1-4.200-1.200l-.300-.200-3 .800.800-2.900-.200-.300A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.200-.100-1.500-.700-1.700-.800-.200-.100-.400-.100-.600.100l-.800 1c-.100.200-.300.200-.500.100a6.700 6.700 0 0 1-3.300-2.900c-.300-.400.200-.400.700-1.300.100-.200 0-.300 0-.400l-.800-1.900c-.200-.500-.400-.400-.600-.400h-.500a1 1 0 0 0-.700.300 3 3 0 0 0-.900 2.200c0 1.300.900 2.500 1.100 2.700.100.200 1.900 2.900 4.500 4 1.700.700 2.300.800 3.100.600.500-.100 1.500-.600 1.700-1.200.200-.600.200-1.100.200-1.200-.100-.200-.300-.300-.500-.400Z" /></svg>
);

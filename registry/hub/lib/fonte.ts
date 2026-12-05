import { Archivo } from "next/font/google";

// Fonte única do Hub. O eixo wdth permite a versão condensada dos valores (utilitário `valor`).
// Use no <html>: className={fonteHub.variable}
export const fonteHub = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

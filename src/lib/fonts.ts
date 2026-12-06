import { Alexandria, Archivo, IBM_Plex_Sans_Arabic } from "next/font/google";

export const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});
export const alexandria = Alexandria({
  variable: "--font-alexandria",
  subsets: ["arabic"],
});
export const plex = IBM_Plex_Sans_Arabic({
  variable: "--font-plex",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600"],
});

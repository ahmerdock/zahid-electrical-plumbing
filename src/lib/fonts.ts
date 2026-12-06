import { Alexandria, Archivo, IBM_Plex_Sans_Arabic } from "next/font/google";

/*
 * Not preloaded: both languages share this layout, so preloading would push every font
 * (about 270 kB) ahead of the hero photo on every page. Text shows at once in a
 * size-matched fallback and swaps when the font arrives.
 */
export const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  preload: false,
});
export const alexandria = Alexandria({
  variable: "--font-alexandria",
  subsets: ["arabic"],
  preload: false,
});
export const plex = IBM_Plex_Sans_Arabic({
  variable: "--font-plex",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600"],
  preload: false,
});

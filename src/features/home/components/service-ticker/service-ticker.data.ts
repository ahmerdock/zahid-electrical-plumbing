import type { Localized } from "@/interfaces";
import type { IServiceTickerCopy } from "./service-ticker.interface";

export const SERVICE_TICKER_COPY: Localized<IServiceTickerCopy> = {
  en: {
    items: [
      "Short circuit repair",
      "Leak repair",
      "DB repair",
      "Water heaters",
      "House wiring",
      "Taps and bathrooms",
      "Lighting",
    ],
  },
  ar: {
    items: [
      "إصلاح التماس",
      "إصلاح التسربات",
      "إصلاح الطبلون",
      "السخانات",
      "تمديدات المنازل",
      "الخلاطات والحمامات",
      "الإنارة",
    ],
  },
};

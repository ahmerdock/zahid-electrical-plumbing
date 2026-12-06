import type { Localized } from "@/interfaces";
import type { INotFoundCopy } from "./not-found.interface";

export const NOT_FOUND_COPY: Localized<INotFoundCopy> = {
  en: {
    title: "This page is not on any circuit",
    back: "Go to the home page",
  },
  ar: {
    title: "هذه الصفحة غير موصولة بأي دائرة",
    back: "العودة إلى الرئيسية",
  },
};

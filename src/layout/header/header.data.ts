import type { Localized } from "@/interfaces";
import type { IHeaderCopy } from "./header.interface";

export const HEADER_COPY: Localized<IHeaderCopy> = {
  en: {
    links: [
      {
        id: "about",
        label: "About",
      },
      {
        id: "services",
        label: "Services",
      },
      {
        id: "wiring",
        label: "House wiring",
      },
      {
        id: "repair",
        label: "Repairs",
      },
      {
        id: "contact",
        label: "Contact",
      },
    ],
    menu: "Menu",
    close: "Close",
    otherLanguage: "العربية",
  },
  ar: {
    links: [
      {
        id: "about",
        label: "من نحن",
      },
      {
        id: "services",
        label: "خدماتنا",
      },
      {
        id: "wiring",
        label: "تمديدات المنازل",
      },
      {
        id: "repair",
        label: "إصلاح الأعطال",
      },
      {
        id: "contact",
        label: "تواصل معنا",
      },
    ],
    menu: "القائمة",
    close: "إغلاق",
    otherLanguage: "English",
  },
};

import type { Localized } from "@/interfaces";
import type { IAdviceBannerCopy } from "./advice-banner.interface";

export const ADVICE_BANNER_COPY: Localized<IAdviceBannerCopy> = {
  en: {
    title: "Send a photo of the problem",
    body: "A picture of the socket, the board or the leak usually says more than a description.",
  },
  ar: {
    title: "أرسل صورة للمشكلة",
    body: "صورة الفيش أو الطبلون أو التسرب توضح أكثر من الوصف في الغالب.",
  },
};

import type { Localized } from "@/interfaces";
import type { IFaultPanelCopy } from "./fault-panel.interface";

export const FAULT_PANEL_COPY: Localized<IFaultPanelCopy> = {
  en: {
    title: "What needs fixing?",
    hint: "Switch on everything that applies.",
    circuits: [
      "The breaker keeps tripping",
      "There is a short circuit",
      "The DB (distribution board) needs repair",
      "Part of the house has no power",
      "A socket, switch or light is not working",
      "I need new house wiring",
      "Water is leaking",
      "A drain or toilet is blocked",
      "The water heater is not working",
    ],
    send: "Send on WhatsApp",
    messageIntro: "Hello Zahid Electrical & Plumbing, I need help with:",
    none: "Nothing selected yet. You can still send a message.",
    selected: "Selected",
  },
  ar: {
    title: "ما الذي يحتاج إلى إصلاح؟",
    hint: "شغّل كل ما ينطبق على حالتك.",
    circuits: [
      "القاطع يفصل باستمرار",
      "يوجد التماس كهربائي",
      "لوحة التوزيع تحتاج إلى إصلاح",
      "الكهرباء مقطوعة عن جزء من المنزل",
      "فيش أو مفتاح أو إنارة لا تعمل",
      "أحتاج إلى تمديدات كهرباء جديدة",
      "يوجد تسرب ماء",
      "المجرى أو المرحاض مسدود",
      "سخان الماء لا يعمل",
    ],
    send: "أرسل على واتساب",
    messageIntro: "السلام عليكم، أحتاج إلى مساعدة في:",
    none: "لم تختر شيئاً بعد. يمكنك إرسال رسالة على أي حال.",
    selected: "المحدد",
  },
};

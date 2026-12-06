import type { Localized } from "@/interfaces";
import type { IContactCopy } from "./contact.interface";

export const CONTACT_COPY: Localized<IContactCopy> = {
  en: {
    title: "Get in touch",
    lead: "Message, call or email, or find us in Al Rimal, Riyadh.",
    whatsapp: "WhatsApp",
    phone: "Phone",
    email: "Email",
    address: "Address",
    addressLines: ["RURD3003, 3003, Al Rimal", "Riyadh 13263", "Saudi Arabia"],
    directions: "Open in Google Maps",
  },
  ar: {
    title: "تواصل معنا",
    lead: "راسلنا أو اتصل بنا أو أرسل بريداً، أو زرنا في حي الرمال بالرياض.",
    whatsapp: "واتساب",
    phone: "الجوال",
    email: "البريد",
    address: "العنوان",
    addressLines: [
      "العنوان المختصر: RURD3003",
      "3003، حي الرمال",
      "الرياض 13263",
      "المملكة العربية السعودية",
    ],
    directions: "افتح في خرائط جوجل",
  },
};

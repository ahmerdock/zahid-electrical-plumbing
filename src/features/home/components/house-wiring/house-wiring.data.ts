import type { Localized } from "@/interfaces";
import type { IHouseWiringCopy } from "./house-wiring.interface";

export const HOUSE_WIRING_COPY: Localized<IHouseWiringCopy> = {
  en: {
    title: "House wiring that is planned before it is pulled",
    lead: "Air conditioners, water heaters and kitchens draw heavy current. The circuits need to be sized for them from the start.",
    steps: [
      {
        title: "Visit and plan",
        body: "Rooms, appliances and where you want each point are noted down.",
      },
      {
        title: "Conduit and boxes",
        body: "Routes are marked, then conduit and back boxes are fitted.",
      },
      {
        title: "Pulling cable",
        body: "Cable size is matched to the load on each circuit.",
      },
      {
        title: "Distribution board and earthing",
        body: "Each circuit gets its own protection and a label you can read.",
      },
      {
        title: "Testing",
        body: "Every point is checked before the job is handed over.",
      },
    ],
    cta: "Ask about house wiring",
    message: "Hello Zahid Electrical & Plumbing, I need house wiring. Details:",
  },
  ar: {
    title: "تمديدات منزلية تُخطط قبل سحب الأسلاك",
    lead: "المكيفات والسخانات والمطابخ تسحب تياراً عالياً، لذلك يجب تحديد مقاس الدوائر لها من البداية.",
    steps: [
      {
        title: "الزيارة والتخطيط",
        body: "نسجل الغرف والأجهزة ومكان كل نقطة تريدها.",
      },
      {
        title: "المواسير والعلب",
        body: "نحدد المسارات ثم نركب المواسير والعلب.",
      },
      {
        title: "سحب الأسلاك",
        body: "مقاس السلك حسب الحمل على كل دائرة.",
      },
      {
        title: "لوحة التوزيع والتأريض",
        body: "لكل دائرة حمايتها واسم واضح على اللوحة.",
      },
      {
        title: "الاختبار",
        body: "نفحص كل نقطة قبل تسليم العمل.",
      },
    ],
    cta: "اسأل عن التمديدات",
    message: "السلام عليكم، أحتاج إلى تمديدات كهرباء. التفاصيل:",
  },
};

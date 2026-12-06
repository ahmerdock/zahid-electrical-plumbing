import type { Localized } from "@/interfaces";
import type { IRepairCopy } from "./repair.interface";

export const REPAIR_COPY: Localized<IRepairCopy> = {
  en: {
    title: "Electrical and plumbing repair",
    lead: "If something smells burnt, sparks, keeps tripping or leaks, stop using it and get it checked.",
    safetyTitle: "Do this first",
    safety: [
      "Switch off the main breaker if you can reach it safely and your hands are dry.",
      "Do not keep resetting a breaker that trips again.",
      "For a leak, close the main water valve. If water is near sockets or the board, switch off the power only if you can reach it with dry hands and without standing in water.",
      "For a fire, leave the house and call Civil Defense on 998.",
    ],
    signsTitle: "Signs and what they can mean",
    signs: [
      {
        title: "Burning smell from a socket or the DB",
        body: "A loose or overheating connection.",
      },
      {
        title: "Breaker trips as soon as you reset it",
        body: "A short circuit or damaged insulation.",
      },
      {
        title: "Breaker trips when the AC or heater starts",
        body: "An overloaded circuit or a failing appliance.",
      },
      {
        title: "Lights flicker or dim",
        body: "A loose neutral or terminal, or a supply problem.",
      },
      {
        title: "Small shock from a tap or appliance",
        body: "Current leakage or missing earthing. Treat it as urgent.",
      },
      {
        title: "Damp patch or stain on a wall or ceiling",
        body: "Often a leaking pipe or a failed seal behind or above it.",
      },
      {
        title: "Water bill goes up for no clear reason",
        body: "A possible hidden leak.",
      },
      {
        title: "A sink or floor drain empties slowly",
        body: "A partial blockage.",
      },
    ],
  },
  ar: {
    title: "إصلاح أعطال الكهرباء والسباكة",
    lead: "إذا شممت رائحة احتراق أو رأيت شرراً أو تكرر فصل القاطع أو وجدت تسرباً، أوقف الاستخدام واطلب الفحص.",
    safetyTitle: "ابدأ بهذا",
    safety: [
      "افصل القاطع الرئيسي إذا أمكنك الوصول إليه بأمان ويداك جافتان.",
      "لا تكرر تشغيل قاطع يعود للفصل.",
      "عند التسرب أغلق محبس الماء الرئيسي. وإذا وصل الماء قرب الأفياش أو الطبلون فافصل الكهرباء فقط إذا أمكنك ذلك بيدين جافتين ودون الوقوف على الماء.",
      "في حالة الحريق اخرج من المنزل واتصل بالدفاع المدني على 998.",
    ],
    signsTitle: "العلامات وما قد تعنيه",
    signs: [
      {
        title: "رائحة احتراق من الفيش أو الطبلون",
        body: "توصيلة مرتخية أو ترتفع حرارتها.",
      },
      {
        title: "القاطع يفصل فور تشغيله",
        body: "التماس أو تلف في عزل السلك.",
      },
      {
        title: "القاطع يفصل عند تشغيل المكيف أو السخان",
        body: "حمل زائد على الدائرة أو جهاز معطل.",
      },
      {
        title: "الإنارة ترمش أو تضعف",
        body: "سلك محايد أو طرف مرتخٍ، أو مشكلة في المصدر.",
      },
      {
        title: "لسعة خفيفة من الصنبور أو الجهاز",
        body: "تسريب تيار أو غياب التأريض. تعامل معها كحالة عاجلة.",
      },
      {
        title: "رطوبة أو بقعة على الجدار أو السقف",
        body: "غالباً ماسورة تسرب أو عزل تالف خلفها أو فوقها.",
      },
      {
        title: "ارتفاع فاتورة الماء دون سبب واضح",
        body: "قد يوجد تسرب مخفي.",
      },
      {
        title: "تصريف المغسلة أو الأرضية بطيء",
        body: "انسداد جزئي.",
      },
    ],
  },
};

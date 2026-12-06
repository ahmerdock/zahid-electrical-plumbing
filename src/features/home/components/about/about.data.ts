import type { Localized } from "@/interfaces";
import type { IAboutCopy } from "./about.interface";

export const ABOUT_COPY: Localized<IAboutCopy> = {
  en: {
    title: "More than 20 years in electrical and plumbing work",
    lead: "Zahid Electrical & Plumbing is the work of Zahid Iqbal: house wiring, electrical repair and plumbing for homes and shops.",
    approach: [
      {
        title: "Find the cause first",
        body: "A tripping breaker or a damp patch is telling you something. It is checked before any part is changed.",
      },
      {
        title: "Explain before starting",
        body: "You hear what is wrong and what it takes to fix it, in plain words, before the work begins.",
      },
      {
        title: "Test before leaving",
        body: "The repair is switched on, or run with water, and checked while someone is there to see it.",
      },
    ],
    imageAlt: "Zahid Iqbal testing a distribution board with a multimeter",
    insetAlt: "Coils of yellow, blue and black electrical wire",
  },
  ar: {
    title: "أكثر من 20 عاماً في أعمال الكهرباء والسباكة",
    lead: "زاهد للكهرباء والسباكة هي أعمال زاهد إقبال: تمديدات المنازل وإصلاح الكهرباء وأعمال السباكة للمنازل والمحلات.",
    approach: [
      {
        title: "معرفة السبب أولاً",
        body: "القاطع الذي يفصل أو الرطوبة في الجدار يدلان على مشكلة. نفحصها قبل تغيير أي قطعة.",
      },
      {
        title: "الشرح قبل البدء",
        body: "نوضح لك العطل وما يلزم لإصلاحه بكلام بسيط قبل بدء العمل.",
      },
      {
        title: "الاختبار قبل المغادرة",
        body: "بعد الإصلاح نشغّل الكهرباء أو الماء ونتأكد بحضورك.",
      },
    ],
    imageAlt: "زاهد إقبال يفحص لوحة التوزيع بجهاز قياس",
    insetAlt: "لفات أسلاك كهربائية باللون الأصفر والأزرق والأسود",
  },
};

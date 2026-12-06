import type { Localized } from "@/interfaces";
import type { IHeroCopy } from "./hero.interface";

export const HERO_COPY: Localized<IHeroCopy> = {
  en: {
    title: "Electrical and plumbing work, done properly",
    lead: "Zahid Iqbal has more than 20 years of experience in house wiring, electrical repair and plumbing for homes and shops in Riyadh.",
    seeServices: "See services",
    years: "20+",
    yearsLabel: "years of experience",
    imageAlt:
      "Zahid Iqbal, arms crossed, beside an open distribution board in a home",
  },
  ar: {
    title: "أعمال الكهرباء والسباكة بإتقان",
    lead: "خبرة زاهد إقبال تزيد على 20 عاماً في تمديدات المنازل وإصلاح الكهرباء وأعمال السباكة للمنازل والمحلات في الرياض.",
    seeServices: "شاهد الخدمات",
    years: "+20",
    yearsLabel: "عاماً من الخبرة",
    imageAlt: "زاهد إقبال بجانب لوحة توزيع مفتوحة داخل منزل",
  },
};

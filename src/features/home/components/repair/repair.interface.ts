import type { IAccordionItem } from "@/components/accordion/accordion.interface";

export interface IRepairCopy {
  title: string;
  lead: string;
  safetyTitle: string;
  safety: string[];
  signsTitle: string;
  signs: IAccordionItem[];
}

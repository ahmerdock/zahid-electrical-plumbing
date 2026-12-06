import type { ReactNode } from "react";
import type { ILocaleProps } from "@/interfaces";

export interface IContactActions extends ILocaleProps {
  /** Replaces the default WhatsApp button text. */
  label?: string;
  /** Replaces the default pre-filled message. */
  message?: string;
  /** Extra buttons shown after the others. */
  children?: ReactNode;
}

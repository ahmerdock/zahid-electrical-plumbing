import { WHATSAPP_NUMBER } from "@/constants";

/** Link that opens WhatsApp with the message already typed. */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
